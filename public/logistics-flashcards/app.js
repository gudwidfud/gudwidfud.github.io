(() => {
  const STORAGE_KEY = "ls_flashcards_progress_v1";
  const PRACTICE_KEY = "ls_practice_solved_v1";
  const THEME_KEY = "ls_flashcards_theme_v1";

  const { chapters, exams, crossRefMatrix, formulas, diagrams, cards, practiceProblems } = window.LS_DATA;

  const state = {
    activeTab: "study",
    chapter: "all",
    priority: "all",
    type: "all",
    exam: "all",
    status: "all",
    search: "",
    contextNote: "",
    deck: [],
    currentIndex: 0,
    isFlipped: false,
    progress: loadProgress(),
    practiceSolved: loadPracticeSolved(),
    activePracticeId: practiceProblems[0].id,
    activePracticeInstance: null,
    activePracticePresetIdx: 0,
    browseAllExpanded: false
  };

  function loadPracticeSolved() {
    try {
      const raw = localStorage.getItem(PRACTICE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function savePracticeSolved() {
    try {
      localStorage.setItem(PRACTICE_KEY, JSON.stringify(state.practiceSolved));
    } catch {}
    updatePracticeScorePill();
    renderPracticeSidebar();
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {}
    updateGlobalMastery();
    renderChapterStrip();
  }

  function getCardProg(id) {
    return state.progress[id] || {
      status: "new", // new | learning | review | mastered
      reps: 0,
      intervalHrs: 0,
      dueAt: 0,
      bookmarked: false
    };
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.getElementById("themeToggleBtn").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // ==================== FILTERING & DECK BUILDING ====================
  const recentExamIds = new Set(exams.filter(e => e.recent).map(e => e.id));

  function cardMatchesFilters(card) {
    if (state.chapter !== "all" && card.chapter !== Number(state.chapter)) return false;

    if (state.priority === "high" && card.priority !== "high") return false;
    if (state.priority === "tested" && (!card.exams || card.exams.length === 0)) return false;
    if (state.priority === "recent" && !(card.exams || []).some(e => recentExamIds.has(e))) return false;
    if (state.priority === "core" && card.priority !== "core") return false;

    if (state.type !== "all" && card.type !== state.type) return false;
    if (state.exam !== "all" && !(card.exams || []).includes(state.exam)) return false;

    const p = getCardProg(card.id);
    if (state.status === "unmastered" && p.status === "mastered") return false;
    if (state.status === "due" && p.status !== "new" && p.dueAt > Date.now()) return false;
    if (state.status === "bookmarked" && !p.bookmarked) return false;
    if (state.status === "mastered" && p.status !== "mastered") return false;

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      const hay = `${card.question} ${card.answerHtml} ${card.slides} ${card.examDetail || ""} ${(card.exams || []).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function rebuildDeck(preserveCurrentId = false) {
    const prevId = preserveCurrentId && state.deck[state.currentIndex] ? state.deck[state.currentIndex].id : null;
    state.deck = cards.filter(cardMatchesFilters);
    if (prevId) {
      const idx = state.deck.findIndex(c => c.id === prevId);
      state.currentIndex = idx >= 0 ? idx : 0;
    } else {
      state.currentIndex = 0;
    }
    state.isFlipped = false;
    renderCurrentCard();
    updateContextBanner();
  }

  function shuffleDeck() {
    for (let i = state.deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.deck[i], state.deck[j]] = [state.deck[j], state.deck[i]];
    }
    state.currentIndex = 0;
    state.isFlipped = false;
    renderCurrentCard();
  }

  // ==================== RENDERING: HEADER & CHAPTER STRIP ====================
  function updateGlobalMastery() {
    const mastered = cards.filter(c => getCardProg(c.id).status === "mastered").length;
    document.getElementById("globalMasteryText").textContent = `${mastered} / ${cards.length} Mastered`;
  }

  function renderChapterStrip() {
    const strip = document.getElementById("chapterStrip");
    const allMastered = cards.filter(c => getCardProg(c.id).status === "mastered").length;
    let html = `
      <button class="chapter-pill ${state.chapter === "all" ? "active" : ""}" data-ch="all">
        <div class="chapter-pill-top"><span>ALL CHAPTERS</span><span>${allMastered}/${cards.length}</span></div>
        <div class="chapter-pill-name">Complete Course Deck</div>
        <div class="chapter-mini-bar"><div class="chapter-mini-fill" style="width:${Math.round((allMastered / cards.length) * 100)}%"></div></div>
      </button>
    `;

    for (const ch of chapters) {
      const chCards = cards.filter(c => c.chapter === ch.id);
      const chMastered = chCards.filter(c => getCardProg(c.id).status === "mastered").length;
      const pct = chCards.length ? Math.round((chMastered / chCards.length) * 100) : 0;
      html += `
        <button class="chapter-pill ${String(state.chapter) === String(ch.id) ? "active" : ""}" data-ch="${ch.id}">
          <div class="chapter-pill-top"><span>${ch.short}</span><span>${chMastered}/${chCards.length}</span></div>
          <div class="chapter-pill-name" title="${ch.title}">${ch.title}</div>
          <div class="chapter-mini-bar"><div class="chapter-mini-fill" style="width:${pct}%"></div></div>
        </button>
      `;
    }
    strip.innerHTML = html;

    strip.querySelectorAll(".chapter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.chapter = btn.dataset.ch;
        state.contextNote = "";
        renderChapterStrip();
        rebuildDeck();
      });
    });
  }

  function updateContextBanner() {
    const banner = document.getElementById("contextBanner");
    const text = document.getElementById("contextBannerText");
    if (state.contextNote) {
      text.textContent = state.contextNote;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  // ==================== RENDERING: ACTIVE FLASHCARD ====================
  function makeBadgesHtml(card) {
    const ch = chapters.find(x => x.id === card.chapter);
    const prog = getCardProg(card.id);
    const prioMap = {
      high: `<span class="badge badge-high">🔥 Must-Know</span>`,
      tested: `<span class="badge badge-tested">⚡ Exam-Tested</span>`,
      core: `<span class="badge badge-core">📘 Core Lecture</span>`
    };
    const typeMap = {
      concept: "Concept",
      formula: "Formula / Calc",
      table: "Table",
      diagram: "Diagram / Sketch"
    };
    let out = `<span class="badge badge-ch">${ch.short}: ${ch.title}</span>`;
    out += prioMap[card.priority] || "";
    out += `<span class="badge badge-type">${typeMap[card.type] || card.type}</span>`;
    if (prog.status === "mastered") out += `<span class="badge badge-mastered">✓ Mastered</span>`;
    return out;
  }

  function renderCurrentCard() {
    const viewport = document.getElementById("cardViewport");
    const controls = document.getElementById("studyControls");
    const empty = document.getElementById("emptyState");
    const counter = document.getElementById("deckCounter");
    const fill = document.getElementById("deckProgressFill");
    const miniStats = document.getElementById("deckMiniStats");

    if (state.deck.length === 0) {
      viewport.classList.add("hidden");
      controls.classList.add("hidden");
      empty.classList.remove("hidden");
      counter.textContent = "0 cards";
      fill.style.width = "0%";
      miniStats.textContent = "";
      return;
    }

    viewport.classList.remove("hidden");
    controls.classList.remove("hidden");
    empty.classList.add("hidden");

    if (state.currentIndex >= state.deck.length) state.currentIndex = 0;
    const card = state.deck[state.currentIndex];
    const prog = getCardProg(card.id);

    // Status row
    counter.textContent = `Card ${state.currentIndex + 1} of ${state.deck.length}`;
    fill.style.width = `${Math.round(((state.currentIndex + 1) / state.deck.length) * 100)}%`;
    const masteredInDeck = state.deck.filter(c => getCardProg(c.id).status === "mastered").length;
    miniStats.innerHTML = `<span>✓ ${masteredInDeck}/${state.deck.length} mastered</span>`;

    // Badges
    const badges = makeBadgesHtml(card);
    document.getElementById("frontBadges").innerHTML = badges;
    document.getElementById("backBadges").innerHTML = badges;

    // Bookmark
    const bBtn = document.getElementById("bookmarkBtn");
    bBtn.textContent = prog.bookmarked ? "★" : "☆";
    bBtn.classList.toggle("active", !!prog.bookmarked);

    // Front
    document.getElementById("frontSource").textContent = card.slides;
    document.getElementById("frontQuestion").textContent = card.question;

    const tagsEl = document.getElementById("frontExamTags");
    if (card.exams && card.exams.length > 0) {
      tagsEl.innerHTML = card.exams.map(eid => {
        const ex = exams.find(e => e.id === eid);
        return `<span class="exam-tag">📝 ${ex ? ex.label : eid}</span>`;
      }).join("");
    } else {
      tagsEl.innerHTML = `<span class="exam-tag">📘 Core lecture concept</span>`;
    }

    // Back
    document.getElementById("backMiniQuestion").textContent = card.question;
    const diagEl = document.getElementById("backDiagram");
    if (card.diagramKey && diagrams[card.diagramKey]) {
      diagEl.innerHTML = diagrams[card.diagramKey];
      diagEl.classList.remove("hidden");
    } else {
      diagEl.innerHTML = "";
      diagEl.classList.add("hidden");
    }

    document.getElementById("backAnswer").innerHTML = card.answerHtml;

    const tipEl = document.getElementById("backTip");
    if (card.tip) {
      tipEl.innerHTML = `<strong>Exam Tip:</strong> ${card.tip}`;
      tipEl.classList.remove("hidden");
    } else {
      tipEl.classList.add("hidden");
    }

    document.getElementById("backCrossRef").innerHTML = `
      <span><strong>Slides:</strong> ${card.slides}</span>
      <span><strong>Exams:</strong> ${card.examDetail || "Core Lecture"}</span>
    `;

    // Scroll answer to top & set flip state
    const scrollBox = document.querySelector(".card-answer-scroll");
    if (scrollBox) scrollBox.scrollTop = 0;

    setFlipped(state.isFlipped);
  }

  function setFlipped(flipped) {
    state.isFlipped = flipped;
    const fc = document.getElementById("flashcard");
    fc.classList.toggle("flipped", flipped);
    document.getElementById("flipBtn").textContent = flipped ? "Show Question" : "Show Answer";
    document.getElementById("ratingControls").classList.toggle("hidden", !flipped);
  }

  function stepCard(delta) {
    if (!state.deck.length) return;
    state.currentIndex = (state.currentIndex + delta + state.deck.length) % state.deck.length;
    state.isFlipped = false;
    renderCurrentCard();
  }

  function toggleBookmark() {
    if (!state.deck.length) return;
    const card = state.deck[state.currentIndex];
    const prog = getCardProg(card.id);
    prog.bookmarked = !prog.bookmarked;
    state.progress[card.id] = prog;
    saveProgress();
    renderCurrentCard();
  }

  function rateCard(rating) {
    if (!state.deck.length) return;
    const card = state.deck[state.currentIndex];
    const prog = getCardProg(card.id);
    const now = Date.now();
    const HOUR = 3600 * 1000;

    if (rating === 1) {
      prog.status = "learning";
      prog.reps = 0;
      prog.intervalHrs = 0;
      prog.dueAt = now;
      // Re-queue 3 cards later in this session if deck > 2
      if (state.deck.length > 2) {
        const [moved] = state.deck.splice(state.currentIndex, 1);
        const insertAt = Math.min(state.currentIndex + 3, state.deck.length);
        state.deck.splice(insertAt, 0, moved);
        state.progress[card.id] = prog;
        saveProgress();
        state.isFlipped = false;
        renderCurrentCard();
        return;
      }
    } else if (rating === 2) {
      prog.status = "learning";
      prog.reps += 1;
      prog.intervalHrs = 12;
      prog.dueAt = now + 12 * HOUR;
    } else if (rating === 3) {
      prog.reps += 1;
      prog.intervalHrs = prog.reps >= 2 ? 96 : 48;
      prog.status = prog.reps >= 2 ? "mastered" : "review";
      prog.dueAt = now + prog.intervalHrs * HOUR;
    } else if (rating === 4) {
      prog.reps += 1;
      prog.intervalHrs = 168;
      prog.status = "mastered";
      prog.dueAt = now + 168 * HOUR;
    }

    state.progress[card.id] = prog;
    saveProgress();

    // Move to next card
    if (state.status === "unmastered" && prog.status === "mastered") {
      state.deck.splice(state.currentIndex, 1);
      if (state.currentIndex >= state.deck.length) state.currentIndex = 0;
      state.isFlipped = false;
      renderCurrentCard();
    } else {
      stepCard(1);
    }
  }

  // ==================== VIEW 2: BROWSE ALL ====================
  function renderBrowse() {
    const q = document.getElementById("browseSearch").value.trim().toLowerCase();
    const chFilter = document.getElementById("browseChapter").value;
    const filtered = cards.filter(c => {
      if (chFilter !== "all" && c.chapter !== Number(chFilter)) return false;
      if (!q) return true;
      const hay = `${c.question} ${c.answerHtml} ${c.slides} ${c.examDetail || ""} ${(c.exams || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    document.getElementById("browseCount").textContent = `Showing ${filtered.length} of ${cards.length} flashcards`;
    const list = document.getElementById("browseList");
    list.innerHTML = filtered.map(c => `
      <div class="browse-item ${state.browseAllExpanded ? "open" : ""}" data-id="${c.id}">
        <button class="browse-item-head" type="button">
          <div>
            <div class="card-badges">${makeBadgesHtml(c)}</div>
            <div class="browse-q-text">${c.question}</div>
          </div>
          <span style="font-size:12px;color:var(--text-muted);white-space:nowrap;">${c.slides.split("·")[0]} ▾</span>
        </button>
        <div class="browse-item-body">
          ${c.diagramKey && diagrams[c.diagramKey] ? `<div class="card-diagram">${diagrams[c.diagramKey]}</div>` : ""}
          <div class="card-answer">${c.answerHtml}</div>
          ${c.tip ? `<div class="card-tip"><strong>Exam Tip:</strong> ${c.tip}</div>` : ""}
          <div class="card-crossref">
            <span><strong>Slides:</strong> ${c.slides} · <strong>Exams:</strong> ${c.examDetail || "Core Lecture"}</span>
            <button class="btn-link jump-card-btn" data-id="${c.id}">Open in Flashcards →</button>
          </div>
        </div>
      </div>
    `).join("");

    list.querySelectorAll(".browse-item-head").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });

    list.querySelectorAll(".jump-card-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        resetAllFilters();
        const idx = state.deck.findIndex(c => c.id === btn.dataset.id);
        if (idx >= 0) state.currentIndex = idx;
        switchTab("study");
        renderCurrentCard();
      });
    });
  }

  // ==================== VIEW 3: EXAM CROSS-REFERENCE MATRIX ====================
  function renderMatrix() {
    const table = document.getElementById("matrixTable");
    // Show exams chronologically left→right (oldest to newest) so recent trend pops on right!
    const chronoExams = [...exams].reverse();

    let thead = `<thead><tr><th>Course Topic (Click to Study)</th><th>Pts</th>`;
    for (const ex of chronoExams) {
      thead += `<th title="${ex.date} (${ex.lang})">${ex.label.replace("20", "'")}</th>`;
    }
    thead += `</tr></thead>`;

    let tbody = "<tbody>";
    for (const row of crossRefMatrix) {
      tbody += `<tr>`;
      tbody += `<td>
        <button class="matrix-topic-btn" data-query="${row.filterQuery}" data-topic="${row.topic}">${row.topic}</button>
        <span class="matrix-slides">${row.slides}</span>
      </td>`;
      tbody += `<td style="white-space:nowrap;font-weight:700;">${row.avgPoints}</td>`;
      for (const ex of chronoExams) {
        const pts = row.appearances[ex.id];
        if (pts) {
          const cls = pts >= 20 ? "heat-high" : pts >= 10 ? "heat-med" : "heat-low";
          tbody += `<td><span class="heat-pill ${cls}">${pts}</span></td>`;
        } else {
          tbody += `<td style="color:var(--border);">·</td>`;
        }
      }
      tbody += `</tr>`;
    }
    tbody += "</tbody>";
    table.innerHTML = thead + tbody;

    table.querySelectorAll(".matrix-topic-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        resetAllFilters(false);
        state.search = btn.dataset.query;
        document.getElementById("studySearch").value = state.search;
        state.contextNote = `Topic Filter: "${btn.dataset.topic}"`;
        rebuildDeck();
        switchTab("study");
      });
    });

    // Past exam practice cards
    const grid = document.getElementById("examCardsGrid");
    grid.innerHTML = exams.map(ex => {
      const count = cards.filter(c => (c.exams || []).includes(ex.id)).length;
      return `
        <div class="exam-card">
          <div>
            <div class="exam-card-head">
              <h4>${ex.label}</h4>
              <span class="badge ${ex.recent ? "badge-high" : "badge-type"}">${ex.lang} ${ex.hasSolution ? "· Sol ✓" : "· Q only"}</span>
            </div>
            <div style="font-size:11.5px;color:var(--text-muted);margin:3px 0 8px;">Exam date: ${ex.date} · ${count} mapped flashcards</div>
            <ul class="exam-card-topics">
              ${ex.topics.map(t => `<li>${t}</li>`).join("")}
            </ul>
          </div>
          <button class="btn-secondary practice-exam-btn" data-exam="${ex.id}" data-label="${ex.label}">
            Practice ${ex.label} (${count} cards) →
          </button>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".practice-exam-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        resetAllFilters(false);
        state.exam = btn.dataset.exam;
        document.getElementById("filterExam").value = state.exam;
        state.contextNote = `Past Exam Practice: ${btn.dataset.label}`;
        rebuildDeck();
        switchTab("study");
      });
    });
  }

  // ==================== VIEW 4: FORMULAS & CALCULATORS ====================
  function renderFormulas() {
    const renderItem = f => `
      <div class="formula-item">
        <h4>${f.name} <span class="badge badge-ch" style="float:right;">Ch. ${f.chapter}</span></h4>
        <pre>${f.formula}</pre>
        <p>${f.notes}</p>
      </div>
    `;
    document.getElementById("providedFormulasList").innerHTML = formulas.provided.map(renderItem).join("");
    document.getElementById("memorizeFormulasList").innerHTML = formulas.memorize.map(renderItem).join("");
    updateCalculators();
  }

  function updateCalculators() {
    // 1. AS/RM w=1
    const nx = parseFloat(document.getElementById("c_nx").value) || 0;
    const lb = parseFloat(document.getElementById("c_lb").value) || 0;
    const nz = parseFloat(document.getElementById("c_nz").value) || 0;
    const hb = parseFloat(document.getElementById("c_hb").value) || 0;
    const vx = parseFloat(document.getElementById("c_vx").value) || 1;
    const ax = parseFloat(document.getElementById("c_ax").value) || 1;
    const az = parseFloat(document.getElementById("c_az").value) || 1;
    const ty = parseFloat(document.getElementById("c_ty").value) || 0;

    const L = nx * lb;
    const H = nz * hb;
    const vz = L > 0 ? vx * (H / L) : 0;
    const accelTerm = 0.5 * (vx / ax + vz / az);
    const Etl = accelTerm + (2 / 3) * (L / vx);
    const Etpp = accelTerm + (14 / 30) * (L / vx);
    const Ees = 2 * ty + 2 * Etl;
    const Eds = 4 * ty + 2 * Etl + Etpp;
    const Qes = Ees > 0 ? 3600 / Ees : 0;
    const Qds = Eds > 0 ? (2 * 3600) / Eds : 0;
    const gain = Qes > 0 ? ((Qds - Qes) / Qes) * 100 : 0;

    document.getElementById("calcAsrmOut").innerHTML = `
      L = <strong>${L.toFixed(2)} m</strong>, H = <strong>${H.toFixed(2)} m</strong>, v_z = <strong>${vz.toFixed(2)} m/s</strong><br>
      E(t_l) = ${Etl.toFixed(3)} s · E(t_PP') = ${Etpp.toFixed(3)} s<br>
      Single: E_ES = ${Ees.toFixed(2)} s → <strong>Θ_ES = ${Qes.toFixed(2)} LU/h</strong><br>
      Dual:   E_DS = ${Eds.toFixed(2)} s → <strong>Θ_DS = ${Qds.toFixed(2)} LU/h</strong><br>
      Relative Gain (Dual vs Single): <strong>+${gain.toFixed(1)}%</strong>
    `;

    // 2. Turntable
    const vrMin = parseFloat(document.getElementById("t_vr").value) || 1;
    const vrSec = vrMin / 60;
    const es = (parseFloat(document.getElementById("t_es").value) || 1) / 1000;
    const sin = (parseFloat(document.getElementById("t_sin").value) || 0) / 1000;
    const sout = (parseFloat(document.getElementById("t_sout").value) || 0) / 1000;
    const rot = parseFloat(document.getElementById("t_rot").value) || 0;

    const mu1 = (vrMin / es) * 60;
    const tin = sin / vrSec;
    const tout = sout / vrSec;
    const tges = tin + rot + tout + rot;
    const mu2 = tges > 0 ? 3600 / tges : 0;

    document.getElementById("calcTurnOut").innerHTML = `
      v_R = ${vrSec.toFixed(3)} m/s<br>
      Straight (cont.): <strong>μ₁ = ${mu1.toFixed(2)} LU/h</strong><br>
      Turn: t_in = ${tin.toFixed(2)} s, t_out = ${tout.toFixed(2)} s, t_ges = ${tges.toFixed(2)} s<br>
      Turning (discont.): <strong>μ₂ = ${mu2.toFixed(2)} LU/h</strong>
    `;

    // 3. Start-Stop
    const sDist = parseFloat(document.getElementById("s_dist").value) || 0;
    const sVmax = parseFloat(document.getElementById("s_vmax").value) || 1;
    const sAcc = parseFloat(document.getElementById("s_acc").value) || 1;
    const sCrit = (sVmax * sVmax) / sAcc;
    const reachesMax = sDist >= sCrit;
    const tTravel = reachesMax ? (sDist / sVmax + sVmax / sAcc) : (2 * Math.sqrt(sDist / sAcc));

    document.getElementById("calcStopOut").innerHTML = `
      Threshold s_crit = v_max² / a = <strong>${sCrit.toFixed(2)} m</strong><br>
      Profile: <strong>${reachesMax ? "Trapezoidal (reaches v_max)" : "Triangular (does NOT reach v_max)"}</strong><br>
      Travel Duration: <strong>T_travel = ${tTravel.toFixed(3)} s</strong>
    `;
  }

  // ==================== NAVIGATION & MODALS ====================
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".nav-btn").forEach(b => {
      const active = b.dataset.tab === tabName;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".view").forEach(v => {
      v.classList.toggle("active", v.id === `view-${tabName}`);
    });
    if (tabName === "browse") renderBrowse();
    if (tabName === "practice" && !state.activePracticeInstance) {
      selectPracticeProblem(state.activePracticeId, 0);
    }
  }

  // ==================== VIEW 1B: PRACTICE CALCULATIONS ====================
  function updatePracticeScorePill() {
    const solvedCount = practiceProblems.filter(p => state.practiceSolved[p.id]).length;
    document.getElementById("practiceScorePill").textContent = `${solvedCount} / ${practiceProblems.length} Problem Types Solved`;
  }

  function renderPracticeSidebar() {
    const sb = document.getElementById("practiceSidebar");
    sb.innerHTML = practiceProblems.map(prob => {
      const solved = !!state.practiceSolved[prob.id];
      const active = prob.id === state.activePracticeId;
      return `
        <button class="practice-nav-item ${active ? "active" : ""}" data-prob="${prob.id}" type="button">
          <div class="practice-nav-top">
            <span>Ch. ${prob.chapter} · ${prob.points}</span>
            <span>${solved ? `<span class="solved-check">✓ Solved</span>` : (prob.priority === "high" ? "🔥 High-Yield" : "⚡ Exam")}</span>
          </div>
          <div class="practice-nav-title">${prob.title}</div>
        </button>
      `;
    }).join("");

    sb.querySelectorAll(".practice-nav-item").forEach(btn => {
      btn.addEventListener("click", () => selectPracticeProblem(btn.dataset.prob, 0));
    });
  }

  function renderExamSheetDrawer() {
    const box = document.getElementById("drawerFormulas");
    box.innerHTML = formulas.provided.map(f => `
      <div class="drawer-formula-chip">
        <strong>${f.name}</strong>
        <code>${f.formula}</code>
      </div>
    `).join("");
  }

  function selectPracticeProblem(probId, presetIdx = 0, useRandom = false) {
    const prob = practiceProblems.find(p => p.id === probId) || practiceProblems[0];
    state.activePracticeId = prob.id;
    state.activePracticePresetIdx = useRandom ? -1 : presetIdx;

    const params = useRandom ? prob.generateRandom() : prob.presets[presetIdx].params;
    const built = prob.build(params);
    state.activePracticeInstance = { prob, params, built, isRandom: useRandom };

    renderPracticeSidebar();

    // Header & badges
    const prioBadge = prob.priority === "high"
      ? `<span class="badge badge-high">🔥 High-Yield (${prob.points})</span>`
      : `<span class="badge badge-tested">⚡ Exam-Tested (${prob.points})</span>`;
    const modeBadge = useRandom
      ? `<span class="badge badge-core">🎲 Randomized Numbers</span>`
      : `<span class="badge badge-type">📝 Official Past Exam</span>`;
    document.getElementById("practiceBadges").innerHTML = `<span class="badge badge-ch">Ch. ${prob.chapter}</span>${prioBadge}${modeBadge}`;
    document.getElementById("practiceTitle").textContent = prob.title;
    document.getElementById("practiceExamRef").textContent = `Past exams: ${prob.examRef}`;

    // Preset dropdown
    const sel = document.getElementById("practicePresetSelect");
    sel.innerHTML = prob.presets.map((pr, idx) => `<option value="${idx}">${pr.label}</option>`).join("")
      + (useRandom ? `<option value="random" selected>🎲 Randomized Practice Set</option>` : "");
    if (!useRandom) sel.value = String(presetIdx);

    // Prompt & given parameters table
    document.getElementById("practicePrompt").textContent = built.prompt;
    document.getElementById("practiceGivenTable").innerHTML = `
      <thead><tr><th>Given Parameter</th><th>Value</th></tr></thead>
      <tbody>
        ${built.givenTable.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("")}
      </tbody>
    `;

    // Interactive steps
    const stepsEl = document.getElementById("practiceSteps");
    stepsEl.innerHTML = built.steps.map((st, idx) => `
      <div class="step-row" data-step="${idx}">
        <div class="step-main">
          <label class="step-label" for="stepInput_${idx}">
            <span class="step-num">${idx + 1}</span>${st.label}
          </label>
          <div class="step-input-wrap">
            <input type="text" inputmode="decimal" class="step-input" id="stepInput_${idx}" placeholder="0.00" autocomplete="off" />
            <span class="step-unit">[${st.unit}]</span>
            <button type="button" class="step-hint-btn" data-hint-idx="${idx}" title="Show formula hint">💡 Hint</button>
          </div>
        </div>
        <div class="step-hint-box hidden" id="stepHint_${idx}">Formula hint: ${st.hint}</div>
        <div class="step-feedback hidden" id="stepFeedback_${idx}"></div>
      </div>
    `).join("");

    stepsEl.querySelectorAll(".step-hint-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById(`stepHint_${btn.dataset.hintIdx}`).classList.toggle("hidden");
      });
    });

    stepsEl.querySelectorAll(".step-input").forEach(inp => {
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          checkPracticeAnswers();
        }
      });
    });

    // Reset feedback & solution
    const banner = document.getElementById("practiceResultBanner");
    banner.classList.add("hidden");
    banner.classList.remove("perfect", "partial");
    document.getElementById("practiceSolution").classList.add("hidden");
    document.getElementById("toggleSolutionBtn").textContent = "👁 Show Worked Solution";
    document.getElementById("practiceSolutionBody").innerHTML = built.solutionHtml;
  }

  function formatExpected(val) {
    if (Number.isInteger(val)) return String(val);
    if (Math.abs(val) < 1) return val.toFixed(3);
    return val.toFixed(2);
  }

  function checkPracticeAnswers() {
    if (!state.activePracticeInstance) return;
    const { prob, built } = state.activePracticeInstance;
    let correctCount = 0;
    let answeredCount = 0;

    built.steps.forEach((st, idx) => {
      const row = document.querySelector(`.step-row[data-step="${idx}"]`);
      const inp = document.getElementById(`stepInput_${idx}`);
      const fb = document.getElementById(`stepFeedback_${idx}`);
      const raw = inp.value.trim().replace(",", ".").replace("%", "");

      row.classList.remove("is-correct", "is-wrong");
      fb.classList.remove("hidden", "ok", "bad");

      if (!raw) {
        fb.textContent = "Enter a number to check this step.";
        fb.classList.add("bad");
        row.classList.add("is-wrong");
        return;
      }

      const val = parseFloat(raw);
      if (Number.isNaN(val)) {
        fb.textContent = "Please enter a valid number (e.g. 152.11 or 152,11).";
        fb.classList.add("bad");
        row.classList.add("is-wrong");
        return;
      }

      answeredCount++;
      const exp = st.expected;
      const isExactInt = ["slots", "tiers", "cartons"].includes(st.unit);
      const tol = isExactInt ? 0.01 : Math.max(0.05, Math.abs(exp) * 0.015);
      const isOk = Math.abs(val - exp) <= tol;

      if (isOk) {
        correctCount++;
        row.classList.add("is-correct");
        fb.classList.add("ok");
        fb.textContent = `✓ Correct! (Exact: ${formatExpected(exp)} ${st.unit})`;
      } else {
        row.classList.add("is-wrong");
        fb.classList.add("bad");
        fb.textContent = `✗ Not quite — expected ${formatExpected(exp)} ${st.unit} (use 💡 Hint or Show Worked Solution to inspect steps)`;
      }
    });

    const banner = document.getElementById("practiceResultBanner");
    banner.classList.remove("hidden", "perfect", "partial");
    if (correctCount === built.steps.length) {
      banner.classList.add("perfect");
      banner.textContent = `🎉 Perfect! ${correctCount} / ${built.steps.length} steps correct. Try "New Random Numbers" to lock it in!`;
      state.practiceSolved[prob.id] = true;
      savePracticeSolved();
    } else {
      banner.classList.add("partial");
      banner.textContent = `Scored ${correctCount} / ${built.steps.length} steps correct (${answeredCount} answered). Review hints or reveal the step-by-step solution below.`;
    }
  }

  function resetAllFilters(shouldRebuild = true) {
    state.chapter = "all";
    state.priority = "all";
    state.type = "all";
    state.exam = "all";
    state.status = "all";
    state.search = "";
    state.contextNote = "";
    document.getElementById("filterPriority").value = "all";
    document.getElementById("filterType").value = "all";
    document.getElementById("filterExam").value = "all";
    document.getElementById("filterStatus").value = "all";
    document.getElementById("studySearch").value = "";
    renderChapterStrip();
    if (shouldRebuild) rebuildDeck();
  }

  function openSettingsModal() {
    const counts = { new: 0, learning: 0, review: 0, mastered: 0, bookmarked: 0 };
    for (const c of cards) {
      const p = getCardProg(c.id);
      counts[p.status] = (counts[p.status] || 0) + 1;
      if (p.bookmarked) counts.bookmarked++;
    }
    document.getElementById("modalStats").innerHTML = `
      <div class="stat-tile"><strong>${counts.mastered}</strong><span>Mastered</span></div>
      <div class="stat-tile"><strong>${counts.review + counts.learning}</strong><span>In Progress</span></div>
      <div class="stat-tile"><strong>${counts.new}</strong><span>Unseen</span></div>
      <div class="stat-tile"><strong>${counts.bookmarked}</strong><span>Bookmarked ★</span></div>
    `;
    document.getElementById("settingsModal").classList.remove("hidden");
  }

  // ==================== INIT & EVENT LISTENERS ====================
  function initDropdowns() {
    const examSel = document.getElementById("filterExam");
    for (const ex of exams) {
      const opt = document.createElement("option");
      opt.value = ex.id;
      opt.textContent = `${ex.label} (${ex.lang})`;
      examSel.appendChild(opt);
    }

    const browseCh = document.getElementById("browseChapter");
    for (const ch of chapters) {
      const opt = document.createElement("option");
      opt.value = ch.id;
      opt.textContent = `${ch.short}: ${ch.title}`;
      browseCh.appendChild(opt);
    }
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Theme
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    // Filters
    document.getElementById("filterPriority").addEventListener("change", e => { state.priority = e.target.value; state.contextNote = ""; rebuildDeck(); });
    document.getElementById("filterType").addEventListener("change", e => { state.type = e.target.value; state.contextNote = ""; rebuildDeck(); });
    document.getElementById("filterExam").addEventListener("change", e => { state.exam = e.target.value; state.contextNote = ""; rebuildDeck(); });
    document.getElementById("filterStatus").addEventListener("change", e => { state.status = e.target.value; rebuildDeck(); });
    document.getElementById("studySearch").addEventListener("input", e => { state.search = e.target.value; rebuildDeck(); });
    document.getElementById("shuffleBtn").addEventListener("click", shuffleDeck);
    document.getElementById("clearContextBtn").addEventListener("click", () => resetAllFilters());
    document.getElementById("emptyResetBtn").addEventListener("click", () => resetAllFilters());

    // Card flip & nav
    document.getElementById("flashcard").addEventListener("click", e => {
      if (e.target.closest("button") || e.target.closest(".card-answer-scroll")) return;
      setFlipped(!state.isFlipped);
    });
    document.getElementById("flipBtn").addEventListener("click", () => setFlipped(!state.isFlipped));
    document.getElementById("flipBackBtn").addEventListener("click", () => setFlipped(false));
    document.getElementById("prevBtn").addEventListener("click", () => stepCard(-1));
    document.getElementById("nextBtn").addEventListener("click", () => stepCard(1));
    document.getElementById("bookmarkBtn").addEventListener("click", e => { e.stopPropagation(); toggleBookmark(); });

    document.querySelectorAll(".rate-btn").forEach(btn => {
      btn.addEventListener("click", () => rateCard(Number(btn.dataset.rating)));
    });

    // Browse controls
    document.getElementById("browseSearch").addEventListener("input", renderBrowse);
    document.getElementById("browseChapter").addEventListener("change", renderBrowse);
    document.getElementById("expandAllBtn").addEventListener("click", e => {
      state.browseAllExpanded = !state.browseAllExpanded;
      e.target.textContent = state.browseAllExpanded ? "Collapse All" : "Expand All";
      renderBrowse();
    });

    // Practice Calculations Lab
    document.getElementById("practicePresetSelect").addEventListener("change", e => {
      if (e.target.value === "random") return;
      selectPracticeProblem(state.activePracticeId, Number(e.target.value), false);
    });
    document.getElementById("practiceRandomBtn").addEventListener("click", () => {
      selectPracticeProblem(state.activePracticeId, 0, true);
    });
    document.getElementById("toggleExamSheetBtn").addEventListener("click", () => {
      document.getElementById("examSheetDrawer").classList.toggle("hidden");
    });
    document.getElementById("closeExamSheetBtn").addEventListener("click", () => {
      document.getElementById("examSheetDrawer").classList.add("hidden");
    });
    document.getElementById("checkPracticeBtn").addEventListener("click", checkPracticeAnswers);
    document.getElementById("toggleSolutionBtn").addEventListener("click", e => {
      const box = document.getElementById("practiceSolution");
      const nowHidden = box.classList.toggle("hidden");
      e.target.textContent = nowHidden ? "👁 Show Worked Solution" : "🙈 Hide Worked Solution";
    });
    document.getElementById("clearPracticeBtn").addEventListener("click", () => {
      document.querySelectorAll(".step-input").forEach(i => { i.value = ""; });
      document.querySelectorAll(".step-row").forEach(r => r.classList.remove("is-correct", "is-wrong"));
      document.querySelectorAll(".step-feedback").forEach(f => f.classList.add("hidden"));
      document.getElementById("practiceResultBanner").classList.add("hidden");
    });

    // Calculators
    document.querySelectorAll(".calc-inputs input").forEach(inp => {
      inp.addEventListener("input", updateCalculators);
    });

    // Settings Modal
    document.getElementById("settingsBtn").addEventListener("click", openSettingsModal);
    document.getElementById("closeModalBtn").addEventListener("click", () => document.getElementById("settingsModal").classList.add("hidden"));
    document.getElementById("settingsModal").addEventListener("click", e => {
      if (e.target.id === "settingsModal") e.target.classList.add("hidden");
    });

    document.getElementById("exportProgressBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "logistics-systems-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("importProgressInput").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state.progress = JSON.parse(reader.result);
          saveProgress();
          rebuildDeck(true);
          openSettingsModal();
        } catch {
          alert("Invalid progress JSON file.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("Reset all mastery scores, bookmarks, and solved calculation progress? This cannot be undone.")) {
        state.progress = {};
        state.practiceSolved = {};
        saveProgress();
        savePracticeSolved();
        rebuildDeck();
        openSettingsModal();
      }
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", e => {
      if (state.activeTab !== "study") return;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (!document.getElementById("settingsModal").classList.contains("hidden")) return;

      if (e.code === "Space") {
        e.preventDefault();
        setFlipped(!state.isFlipped);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepCard(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepCard(-1);
      } else if (e.key.toLowerCase() === "b") {
        toggleBookmark();
      } else if (e.key.toLowerCase() === "s") {
        shuffleDeck();
      } else if (state.isFlipped && ["1", "2", "3", "4"].includes(e.key)) {
        rateCard(Number(e.key));
      }
    });
  }

  // Boot
  initTheme();
  initDropdowns();
  bindEvents();
  updateGlobalMastery();
  updatePracticeScorePill();
  renderExamSheetDrawer();
  renderPracticeSidebar();
  renderChapterStrip();
  renderMatrix();
  renderFormulas();
  rebuildDeck();
})();
