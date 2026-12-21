(function () {
  const DATA_URL = './data/recaps.json';
  let state = {
    data: null,
    activeTab: 'today',
    selectedGuideSubject: 'all',
    guideQuery: '',
    historySubject: 'all',
    historyQuery: '',
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTimestamp(iso) {
    if (!iso) return 'Not run yet';
    try {
      const d = new Date(iso);
      return new Intl.DateTimeFormat('en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Europe/Berlin',
      }).format(d) + ' CET';
    } catch {
      return iso;
    }
  }

  function initTheme() {
    const saved = localStorage.getItem('daily-recap-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'dark');
    applyTheme(theme);

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.getElementById('themeToggleBtn').textContent = '☀️';
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.getElementById('themeToggleBtn').textContent = '🌙';
    }
    localStorage.setItem('daily-recap-theme', theme);
  }

  function initTabs() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        state.activeTab = tab;
        document.querySelectorAll('.nav-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.tab === tab);
          b.setAttribute('aria-selected', String(b.dataset.tab === tab));
        });
        document.querySelectorAll('.view').forEach((v) => {
          v.classList.toggle('active', v.id === `view-${tab}`);
        });
      });
    });
  }

  function renderStats() {
    const { meta, subjects, history } = state.data;
    const totalSections = subjects.reduce((sum, s) => sum + (s.condensedGuide?.length || 0), 0);
    const totalResources = subjects.reduce((sum, s) => sum + (s.trackedResources?.length || 0), 0);

    document.getElementById('lastUpdatedText').textContent = meta.lastUpdated
      ? `Updated ${formatTimestamp(meta.lastUpdated)}`
      : 'Awaiting baseline';
    document.getElementById('statusDot').classList.toggle('ready', Boolean(meta.baselineCompleted));
    if (meta.schedule) {
      document.getElementById('footerSchedule').textContent = `Schedule: ${meta.schedule}`;
    }

    document.getElementById('statsStrip').innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Tracked Subjects</div>
        <div class="stat-value">${subjects.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Condensed Topics</div>
        <div class="stat-value">${totalSections}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tracked ILIAS Items</div>
        <div class="stat-value">${totalResources}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Recorded Days</div>
        <div class="stat-value">${history.length}</div>
      </div>
    `;
  }

  function renderRunEntry(run) {
    const updates = run.subjectsUpdated || [];
    const typeBadge = run.type === 'baseline'
      ? '<span class="badge badge-accent">Initial Baseline</span>'
      : updates.length > 0
        ? `<span class="badge badge-emerald">${updates.length} Subject${updates.length === 1 ? '' : 's'} Updated</span>`
        : '<span class="badge badge-amber">No New Course Updates</span>';

    const subjectCards = updates.length === 0
      ? `<div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">All quiet across your courses</h3>
              <p class="card-meta">No new or modified learning resources were detected on ${escapeHtml(run.date)}.</p>
            </div>
            <span class="badge badge-amber">0 Updates</span>
          </div>
        </div>`
      : updates.map((su) => `
          <article class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">${escapeHtml(su.subjectName)}</h3>
                <p class="card-meta">${escapeHtml(su.whatIsNew)}</p>
              </div>
              <span class="badge badge-emerald">Updated</span>
            </div>
            ${su.newItems && su.newItems.length ? `
              <div class="item-list">
                ${su.newItems.map((item) => `
                  <div class="new-item">
                    <div class="new-item-head">
                      <span class="new-item-title">${escapeHtml(item.title)}</span>
                      ${item.type ? `<span class="type-tag">${escapeHtml(item.type)}</span>` : ''}
                    </div>
                    <p>${escapeHtml(item.takeaway)}</p>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </article>
        `).join('');

    return `
      <div class="card" style="border-left: 4px solid var(--emerald);">
        <div class="card-header" style="margin-bottom: 4px;">
          <div>
            <h2 class="card-title">${escapeHtml(run.date)} — ${escapeHtml(run.headline || 'Daily Course Check')}</h2>
            <p class="card-meta">Run time: ${escapeHtml(formatTimestamp(run.timestamp))}${typeof run.unchangedCount === 'number' ? ` · ${run.unchangedCount} unchanged subject${run.unchangedCount === 1 ? '' : 's'} omitted` : ''}</p>
          </div>
          ${typeBadge}
        </div>
      </div>
      ${subjectCards}
    `;
  }

  function renderToday() {
    const container = document.getElementById('todayContent');
    const history = state.data.history || [];
    if (!history.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>Ready for your first HHN ILIAS baseline run</h2>
          <p>
            Once the daily 6:00 PM automation completes its first pass over your ILIAS Dashboard courses,
            condensed study guides for every subject and daily change recaps will appear here automatically.
          </p>
        </div>
      `;
      return;
    }
    container.innerHTML = renderRunEntry(history[0]);
  }

  function renderGuideControls() {
    const subjects = state.data.subjects || [];
    const pills = document.getElementById('guideSubjectPills');
    pills.innerHTML = [
      `<button class="pill-btn ${state.selectedGuideSubject === 'all' ? 'active' : ''}" data-subject="all">All Subjects (${subjects.length})</button>`,
      ...subjects.map((s) => `
        <button class="pill-btn ${state.selectedGuideSubject === s.id ? 'active' : ''}" data-subject="${escapeHtml(s.id)}">
          ${escapeHtml(s.name)}
        </button>
      `),
    ].join('');

    pills.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedGuideSubject = btn.dataset.subject;
        renderGuideControls();
        renderGuides();
      });
    });
  }

  function renderGuides() {
    const container = document.getElementById('guidesContent');
    const subjects = state.data.subjects || [];
    const q = state.guideQuery.trim().toLowerCase();

    if (!subjects.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>No condensed study guides yet</h2>
          <p>Run the automation once to condense all learning resources from your ILIAS Dashboard courses into easy-to-study guides.</p>
        </div>
      `;
      return;
    }

    const filtered = subjects.filter((s) => {
      if (state.selectedGuideSubject !== 'all' && s.id !== state.selectedGuideSubject) return false;
      if (!q) return true;
      const hay = JSON.stringify(s).toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>No matching topics found</h2>
          <p>Try clearing your search or switching subject filters.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map((subj) => {
      const sections = (subj.condensedGuide || []).filter((sec) => {
        if (!q) return true;
        return JSON.stringify(sec).toLowerCase().includes(q) || subj.name.toLowerCase().includes(q);
      });

      return `
        <article class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">${escapeHtml(subj.name)}</h2>
              <p class="card-meta">
                ${subj.code ? `${escapeHtml(subj.code)} · ` : ''}
                ${(subj.trackedResources || []).length} tracked items · Last updated ${escapeHtml(formatTimestamp(subj.lastUpdated))}
              </p>
            </div>
            ${subj.iliasUrl ? `<a class="course-link" href="${escapeHtml(subj.iliasUrl)}" target="_blank" rel="noreferrer">Open in ILIAS ↗</a>` : ''}
          </div>
          ${subj.overview ? `<p style="margin: 0 0 12px;">${escapeHtml(subj.overview)}</p>` : ''}
          ${sections.length ? sections.map((sec, idx) => `
            <details class="guide-section" ${idx === 0 || q ? 'open' : ''}>
              <summary>${escapeHtml(sec.section)}</summary>
              <div class="guide-body">
                ${sec.summary ? `<p class="guide-summary">${escapeHtml(sec.summary)}</p>` : ''}
                ${sec.keyPoints && sec.keyPoints.length ? `
                  <div class="guide-subhead">Key Concepts &amp; Takeaways</div>
                  <ul class="bullet-list">
                    ${sec.keyPoints.map((kp) => `<li>${escapeHtml(kp)}</li>`).join('')}
                  </ul>
                ` : ''}
                ${sec.studyTips && sec.studyTips.length ? `
                  <div class="tip-box">
                    <strong>Study Focus:</strong>
                    <ul class="bullet-list" style="margin-top: 6px;">
                      ${sec.studyTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
                ${sec.sources && sec.sources.length ? `
                  <div class="source-chips">
                    ${sec.sources.map((src) => `<span class="source-chip">📄 ${escapeHtml(src)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            </details>
          `).join('') : '<p class="card-meta">No condensed sections recorded yet for this subject.</p>'}
        </article>
      `;
    }).join('');
  }

  function populateHistoryFilter() {
    const select = document.getElementById('historySubjectFilter');
    const subjects = state.data.subjects || [];
    select.innerHTML = '<option value="all">All Subjects</option>' +
      subjects.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join('');
  }

  function renderHistory() {
    const container = document.getElementById('historyContent');
    const history = state.data.history || [];
    const q = state.historyQuery.trim().toLowerCase();

    if (!history.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>No history entries yet</h2>
          <p>Every daily 6:00 PM run will append an entry here so you can review what changed on any day of the semester.</p>
        </div>
      `;
      return;
    }

    const filteredRuns = history
      .map((run) => {
        const matchedSubjects = (run.subjectsUpdated || []).filter((su) => {
          if (state.historySubject !== 'all' && su.subjectId !== state.historySubject) return false;
          if (!q) return true;
          return JSON.stringify(su).toLowerCase().includes(q) || (run.date || '').includes(q);
        });
        const runMatches = !q || (run.date || '').includes(q) || (run.headline || '').toLowerCase().includes(q);
        if (state.historySubject !== 'all' && matchedSubjects.length === 0) return null;
        if (q && matchedSubjects.length === 0 && !runMatches) return null;
        return { ...run, subjectsUpdated: matchedSubjects };
      })
      .filter(Boolean);

    if (!filteredRuns.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h2>No matching history records</h2>
          <p>Try a different subject filter or search keyword.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filteredRuns.map((run) => renderRunEntry(run)).join('');
  }

  async function loadData() {
    try {
      const res = await fetch(DATA_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
    } catch (err) {
      document.getElementById('todayContent').innerHTML = `
        <div class="empty-state">
          <h2>Could not load recap data</h2>
          <p>${escapeHtml(err.message)}</p>
        </div>
      `;
      return;
    }

    renderStats();
    renderToday();
    renderGuideControls();
    renderGuides();
    populateHistoryFilter();
    renderHistory();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initTabs();

    document.getElementById('guideSearch').addEventListener('input', (e) => {
      state.guideQuery = e.target.value;
      renderGuides();
    });

    document.getElementById('historySubjectFilter').addEventListener('change', (e) => {
      state.historySubject = e.target.value;
      renderHistory();
    });

    document.getElementById('historySearch').addEventListener('input', (e) => {
      state.historyQuery = e.target.value;
      renderHistory();
    });

    loadData();
  });
})();
