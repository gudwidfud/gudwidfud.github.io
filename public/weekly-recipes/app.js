(() => {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'wlt_theme_v1',
    servings: 'wlt_servings_v1',
    priceOverrides: 'wlt_price_overrides_v1',
    checkedPrefix: 'wlt_checked_',
    excludedPrefix: 'wlt_excluded_',
    pantryAddedPrefix: 'wlt_pantry_added_',
  };

  const state = {
    planData: null,
    priceCatalog: null,
    activeWeekId: null,
    activeView: 'menu',
    servings: 2,
    priceOverrides: {},
    checkedItems: new Set(),
    excludedDays: new Set(),
    addedPantryItems: new Set(),
    modalDayIndex: null,
    modalDoneIngs: new Set(),
    modalDoneSteps: new Set(),
    priceSearch: '',
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

  function formatEur(val) {
    return `€${Number(val || 0).toFixed(2)}`;
  }

  function formatAmount(amount, unit) {
    if (unit === 'g') {
      if (amount >= 1000) {
        const kg = round2(amount / 1000);
        return `${Number.isInteger(kg) ? kg : kg.toFixed(1)} kg`;
      }
      return `${Math.round(amount)} g`;
    }
    if (unit === 'ml') {
      if (amount >= 1000) {
        const l = round2(amount / 1000);
        return `${Number.isInteger(l) ? l : l.toFixed(1)} L`;
      }
      return `${Math.round(amount)} ml`;
    }
    // pcs
    const clean = round2(amount);
    const fracMap = { 0.25: '¼', 0.5: '½', 0.75: '¾', 1.5: '1½', 2.5: '2½' };
    if (fracMap[clean]) return `${fracMap[clean]} pc`;
    return `${clean} ${clean === 1 ? 'pc' : 'pcs'}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTodayBerlinIso() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Berlin',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  }

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  /* ---------- Storage Helpers ---------- */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore quota errors
    }
  }

  function loadWeekLocalState(weekId) {
    state.checkedItems = new Set(loadJson(STORAGE_KEYS.checkedPrefix + weekId, []));
    state.excludedDays = new Set(loadJson(STORAGE_KEYS.excludedPrefix + weekId, []));
    state.addedPantryItems = new Set(loadJson(STORAGE_KEYS.pantryAddedPrefix + weekId, []));
  }

  function persistWeekLocalState() {
    if (!state.activeWeekId) return;
    saveJson(STORAGE_KEYS.checkedPrefix + state.activeWeekId, Array.from(state.checkedItems));
    saveJson(STORAGE_KEYS.excludedPrefix + state.activeWeekId, Array.from(state.excludedDays));
    saveJson(STORAGE_KEYS.pantryAddedPrefix + state.activeWeekId, Array.from(state.addedPantryItems));
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const initial = saved || 'light';
    applyTheme(initial);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    $('#themeIcon').textContent = theme === 'dark' ? '☀' : '☾';
  }

  /* ---------- Data Helpers ---------- */
  function getActiveWeek() {
    if (!state.planData) return null;
    if (!state.activeWeekId || state.planData.currentWeek.weekId === state.activeWeekId) {
      return state.planData.currentWeek;
    }
    return (
      (state.planData.archive || []).find((w) => w.weekId === state.activeWeekId) ||
      state.planData.currentWeek
    );
  }

  function getItemPrice(itemId, fallbackPackPrice) {
    if (Object.prototype.hasOwnProperty.call(state.priceOverrides, itemId)) {
      return Number(state.priceOverrides[itemId]);
    }
    const catItem = state.priceCatalog?.items?.[itemId];
    return catItem ? catItem.packPrice : fallbackPackPrice;
  }

  function isPriceCustom(itemId) {
    return Object.prototype.hasOwnProperty.call(state.priceOverrides, itemId);
  }

  /**
   * Dynamically recompute the full Lidl shopping list & metrics based on:
   *  - current servings multiplier
   *  - active vs excluded days
   *  - added pantry staples
   *  - custom local Lidl price overrides
   */
  function computeLivePlan(week) {
    const baseServings = week.baseServings || 2;
    const scale = state.servings / baseServings;
    const aisleMap = new Map((state.priceCatalog?.aisles || []).map((a) => [a.id, a]));

    const activeDays = week.days.filter((d) => !state.excludedDays.has(d.dayKey));
    const agg = new Map();

    let totalProportionalAll = 0;
    const dayScaledCosts = new Map();

    for (const day of week.days) {
      const excluded = state.excludedDays.has(day.dayKey);
      let dayPropCost = 0;

      for (const ing of day.ingredients) {
        const cat = state.priceCatalog?.items?.[ing.itemId];
        const packSize = cat ? cat.packSize : 100;
        const packUnit = cat ? cat.packUnit : ing.unit;
        const packPrice = getItemPrice(ing.itemId, ing.estCost);
        const scaledAmt = round2(ing.amount * scale);
        const propCost = round2((scaledAmt / packSize) * packPrice);
        dayPropCost += propCost;

        if (!excluded) {
          totalProportionalAll += propCost;
          if (!agg.has(ing.itemId)) {
            const aisleInfo = aisleMap.get(cat?.aisle || ing.aisle) || {
              id: ing.aisle,
              label: ing.aisle,
              deLabel: ing.aisle,
              order: 99,
            };
            agg.set(ing.itemId, {
              itemId: ing.itemId,
              name: cat?.name || ing.name,
              lidlProduct: cat?.lidlProduct || ing.lidlProduct,
              aisle: aisleInfo.id,
              aisleLabel: aisleInfo.label,
              aisleDeLabel: aisleInfo.deLabel,
              aisleOrder: aisleInfo.order,
              packSize,
              packUnit,
              packLabel: cat?.packLabel || `${packSize} ${packUnit}`,
              packPrice,
              pantryStaple: Boolean(cat ? cat.pantryStaple : ing.pantryStaple),
              totalAmount: 0,
              daysUsed: [],
            });
          }
          const entry = agg.get(ing.itemId);
          entry.totalAmount = round2(entry.totalAmount + scaledAmt);
          if (!entry.daysUsed.includes(day.dayKey)) {
            entry.daysUsed.push(day.dayKey);
          }
        }
      }
      dayScaledCosts.set(day.dayKey, {
        totalCost: round2(dayPropCost),
        perServing: round2(dayPropCost / state.servings),
      });
    }

    const allItems = Array.from(agg.values())
      .map((item) => {
        const packsNeeded = Math.max(1, Math.ceil(item.totalAmount / item.packSize));
        const packTotalCost = round2(packsNeeded * item.packPrice);
        const proportionalCost = round2((item.totalAmount / item.packSize) * item.packPrice);
        return {
          ...item,
          packsNeeded,
          packTotalCost,
          proportionalCost,
          customPrice: isPriceCustom(item.itemId),
        };
      })
      .sort((a, b) => a.aisleOrder - b.aisleOrder || a.name.localeCompare(b.name));

    const freshItems = allItems.filter((i) => !i.pantryStaple);
    const pantryItems = allItems.filter((i) => i.pantryStaple);
    const includedPantry = pantryItems.filter((i) => state.addedPantryItems.has(i.itemId));
    const activeShopItems = [...freshItems, ...includedPantry];

    const freshCheckout = round2(freshItems.reduce((s, i) => s + i.packTotalCost, 0));
    const pantryCheckout = round2(includedPantry.reduce((s, i) => s + i.packTotalCost, 0));
    const totalCheckout = round2(freshCheckout + pantryCheckout);
    const inTrolleyCost = round2(
      activeShopItems
        .filter((i) => state.checkedItems.has(i.itemId))
        .reduce((s, i) => s + i.packTotalCost, 0)
    );
    const checkedCount = activeShopItems.filter((i) => state.checkedItems.has(i.itemId)).length;
    const totalServingsPlanned = activeDays.length * state.servings;
    const avgCookMin = activeDays.length
      ? Math.round(activeDays.reduce((s, d) => s + d.totalMin, 0) / activeDays.length)
      : 0;
    const sharedCount = freshItems.filter((i) => i.daysUsed.length >= 2).length;

    return {
      scale,
      activeDays,
      dayScaledCosts,
      freshItems,
      pantryItems,
      includedPantry,
      activeShopItems,
      freshCheckout,
      pantryCheckout,
      totalCheckout,
      inTrolleyCost,
      remainingCost: round2(totalCheckout - inTrolleyCost),
      checkedCount,
      totalActiveShopCount: activeShopItems.length,
      totalProportionalAll: round2(totalProportionalAll),
      costPerServing: totalServingsPlanned ? round2(totalProportionalAll / totalServingsPlanned) : 0,
      checkoutPerServing: totalServingsPlanned ? round2(totalCheckout / totalServingsPlanned) : 0,
      avgCookMin,
      sharedCount,
    };
  }

  /* ---------- Rendering ---------- */
  function renderAll() {
    const week = getActiveWeek();
    if (!week) return;
    const live = computeLivePlan(week);

    renderHeaderAndMetrics(week, live);
    renderMenuView(week, live);
    renderShoppingView(week, live);
    renderArchiveView();
    if (state.modalDayIndex !== null) {
      renderRecipeModal(week, live, state.modalDayIndex);
    }
  }

  function renderHeaderAndMetrics(week, live) {
    const isArchived = week.weekId !== state.planData.currentWeek.weekId;
    const banner = $('#archiveBanner');
    if (isArchived) {
      banner.classList.remove('hidden');
      $('#archiveBannerLabel').textContent = `${week.weekId} · ${week.weekLabel}`;
    } else {
      banner.classList.add('hidden');
    }

    $('#weekIdLabel').textContent = week.weekId;
    $('#storeLabel').textContent = `${week.store || 'Lidl Deutschland'} · ${week.currency || 'EUR'}`;
    $('#weekHeading').textContent = week.weekLabel;
    $('#weekSubtitle').textContent =
      `7 balanced everyday dinners for ${state.servings} ${state.servings === 1 ? 'person' : 'people'} — mapped to real Lidl Germany shelf packs & aisle order.`;
    $('#shoppingBadge').textContent = live.totalActiveShopCount;

    const updatedDate = state.planData.meta?.lastUpdated
      ? new Date(state.planData.meta.lastUpdated).toLocaleString('en-GB', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'Europe/Berlin',
        })
      : '—';
    $('#footerUpdated').textContent = `Last generated: ${updatedDate} CET`;

    // Servings buttons
    $$('#servingsSegmented .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.servings) === state.servings);
    });

    $('#metricsStrip').innerHTML = `
      <div class="metric-card">
        <div class="metric-label">Lidl Checkout Est.</div>
        <div class="metric-value accent">${formatEur(live.totalCheckout)}</div>
        <div class="metric-sub">${live.totalActiveShopCount} packs · ${formatEur(live.checkoutPerServing)}/serving</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Recipe Ingredient Cost</div>
        <div class="metric-value herb">${formatEur(live.costPerServing)}</div>
        <div class="metric-sub">per serving (${formatEur(live.totalProportionalAll)} used total)</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Planned Dinners</div>
        <div class="metric-value">${live.activeDays.length} / 7</div>
        <div class="metric-sub">${live.activeDays.length * state.servings} total portions · ${live.sharedCount} shared items</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Avg. Total Time</div>
        <div class="metric-value">${live.avgCookMin} min</div>
        <div class="metric-sub">prep + cook across active days</div>
      </div>
    `;
  }

  function renderMenuView(week, live) {
    const todayIso = getTodayBerlinIso();

    // Day Jump Bar
    $('#dayJumpBar').innerHTML = week.days
      .map((day, idx) => {
        const isToday = day.date === todayIso;
        const excluded = state.excludedDays.has(day.dayKey);
        return `
          <button
            type="button"
            class="day-pill ${isToday ? 'is-today' : ''} ${excluded ? 'is-excluded' : ''}"
            data-jump-day="${idx}"
            title="${escapeHtml(day.dayLabel)}: ${escapeHtml(day.title)}"
          >
            ${escapeHtml(day.dayKey)}
          </button>
        `;
      })
      .join('');

    // Recipe Cards
    $('#recipeGrid').innerHTML = week.days
      .map((day, idx) => {
        const isToday = day.date === todayIso;
        const excluded = state.excludedDays.has(day.dayKey);
        const costs = live.dayScaledCosts.get(day.dayKey) || { perServing: day.costPerServing };
        const freshIngNames = day.ingredients
          .filter((i) => !i.pantryStaple)
          .slice(0, 6)
          .map((i) => i.name);
        const extraCount = day.ingredients.filter((i) => !i.pantryStaple).length - freshIngNames.length;
        const shortDate = new Date(day.date + 'T00:00:00Z').toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          timeZone: 'UTC',
        });

        return `
          <article class="recipe-card ${isToday ? 'is-today' : ''} ${excluded ? 'is-excluded' : ''}" id="day-card-${idx}">
            <div class="recipe-card-head">
              <div class="day-stamp">
                <span class="day-label">${escapeHtml(day.dayLabel)} · ${escapeHtml(shortDate)}</span>
                ${isToday ? '<span class="today-badge">Today</span>' : ''}
                <span class="theme-tag">${escapeHtml(day.theme)}</span>
                ${day.source === 'themealdb' ? '<span class="discovery-tag">Live Discovery</span>' : ''}
              </div>
              <label class="day-toggle" title="Include this dinner in your Lidl shopping list">
                <input type="checkbox" data-toggle-day="${escapeHtml(day.dayKey)}" ${excluded ? '' : 'checked'} />
                <span>${excluded ? 'Skipped' : 'In shop'}</span>
              </label>
            </div>

            <h2 class="recipe-title" data-open-recipe="${idx}">${escapeHtml(day.title)}</h2>
            <p class="recipe-summary">${escapeHtml(day.summary)}</p>

            <div class="recipe-meta-row">
              <span class="meta-chip">Time <strong>${day.totalMin}m</strong></span>
              <span class="meta-chip">Est. <strong>${formatEur(costs.perServing)}</strong>/srv</span>
              <span class="meta-chip"><strong>${day.caloriesPerServing}</strong> kcal</span>
              <span class="meta-chip"><strong>${day.proteinG}g</strong> protein</span>
            </div>

            <div class="recipe-ingredients-preview">
              <strong>Lidl buys:</strong> ${escapeHtml(freshIngNames.join(', '))}${extraCount > 0 ? ` +${extraCount} more` : ''}
            </div>

            <div class="recipe-card-foot">
              <span class="cuisine-label">${escapeHtml(day.cuisine)}</span>
              <button type="button" class="btn btn-sm btn-primary" data-open-recipe="${idx}">
                View Recipe →
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderShoppingView(week, live) {
    const pct = live.totalActiveShopCount
      ? Math.round((live.checkedCount / live.totalActiveShopCount) * 100)
      : 0;
    $('#trolleyProgressLabel').textContent = `${live.checkedCount} of ${live.totalActiveShopCount} in trolley`;
    $('#trolleyProgressPct').textContent = `${pct}%`;
    $('#trolleyProgressFill').style.width = `${pct}%`;

    // Group active fresh items (+ any manually added pantry items) by Lidl aisle
    const aislesOrder = state.priceCatalog?.aisles || [];
    const byAisle = new Map();
    for (const item of live.activeShopItems) {
      if (!byAisle.has(item.aisle)) byAisle.set(item.aisle, []);
      byAisle.get(item.aisle).push(item);
    }

    if (live.activeShopItems.length === 0) {
      $('#aisleListContainer').innerHTML = `
        <div class="panel">
          <p class="panel-sub">All 7 days are currently toggled off. Enable at least one dinner in the Weekly Menu tab to generate your Lidl list.</p>
        </div>
      `;
    } else {
      const sortedAisleIds = Array.from(byAisle.keys()).sort((a, b) => {
        const oa = aislesOrder.find((x) => x.id === a)?.order ?? 99;
        const ob = aislesOrder.find((x) => x.id === b)?.order ?? 99;
        return oa - ob;
      });

      $('#aisleListContainer').innerHTML = sortedAisleIds
        .map((aisleId) => {
          const items = byAisle.get(aisleId);
          const info = aislesOrder.find((x) => x.id === aisleId) || {
            deLabel: aisleId,
            label: aisleId,
          };
          const aisleSub = round2(items.reduce((s, i) => s + i.packTotalCost, 0));

          const rows = items
            .map((item) => {
              const checked = state.checkedItems.has(item.itemId);
              const neededText = formatAmount(item.totalAmount, item.packUnit);
              const packBadge = `${item.packsNeeded} × ${item.packLabel}`;
              return `
                <div class="shop-row ${checked ? 'is-checked' : ''}">
                  <input
                    type="checkbox"
                    class="shop-checkbox"
                    data-check-item="${escapeHtml(item.itemId)}"
                    ${checked ? 'checked' : ''}
                    aria-label="Mark ${escapeHtml(item.name)} as in trolley"
                  />
                  <div class="shop-item-info">
                    <div class="shop-item-top">
                      <span class="shop-item-name">${escapeHtml(item.name)}</span>
                      <span class="pack-pill">${escapeHtml(packBadge)}</span>
                    </div>
                    <div class="shop-item-sub">
                      <span>${escapeHtml(item.lidlProduct)}</span>
                      <span>· Needs ${escapeHtml(neededText)}</span>
                      <span class="days-used">[${escapeHtml(item.daysUsed.join(', '))}]</span>
                    </div>
                  </div>
                  <div class="shop-price-col">
                    <button
                      type="button"
                      class="price-edit-btn ${item.customPrice ? 'is-custom' : ''}"
                      data-edit-price="${escapeHtml(item.itemId)}"
                      title="Click to override Lidl pack price (${formatEur(item.packPrice)} / pack)"
                    >
                      ${formatEur(item.packTotalCost)}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('');

          return `
            <div class="aisle-group">
              <div class="aisle-head">
                <div class="aisle-title-wrap">
                  <span class="aisle-de">${escapeHtml(info.deLabel)}</span>
                  <span class="aisle-en">${escapeHtml(info.label)} · ${items.length}</span>
                </div>
                <span class="aisle-subtotal">${formatEur(aisleSub)}</span>
              </div>
              <div>${rows}</div>
            </div>
          `;
        })
        .join('');
    }

    // Pantry Staples Section
    const addedCount = live.includedPantry.length;
    $('#pantrySummaryMeta').textContent =
      `${live.pantryItems.length} staples used this week · ${addedCount} added to trolley`;

    $('#pantryListContainer').innerHTML = live.pantryItems
      .map((item) => {
        const added = state.addedPantryItems.has(item.itemId);
        return `
          <div class="shop-row">
            <button
              type="button"
              class="pantry-add-btn ${added ? 'is-added' : ''}"
              data-toggle-pantry="${escapeHtml(item.itemId)}"
            >
              ${added ? '✓ On List' : '+ Add Pack'}
            </button>
            <div class="shop-item-info">
              <div class="shop-item-top">
                <span class="shop-item-name">${escapeHtml(item.name)}</span>
                <span class="pack-pill">${escapeHtml(item.packLabel)}</span>
              </div>
              <div class="shop-item-sub">
                <span>${escapeHtml(item.lidlProduct)}</span>
                <span>· Uses ${escapeHtml(formatAmount(item.totalAmount, item.packUnit))}</span>
                <span class="days-used">[${escapeHtml(item.daysUsed.join(', '))}]</span>
              </div>
            </div>
            <div class="shop-price-col">
              <button
                type="button"
                class="price-edit-btn ${item.customPrice ? 'is-custom' : ''}"
                data-edit-price="${escapeHtml(item.itemId)}"
                title="Override Lidl pack price"
              >
                ${formatEur(item.packPrice)}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    // Sticky Receipt Summary
    const aisleBreakdown = (state.priceCatalog?.aisles || [])
      .map((a) => {
        const list = live.activeShopItems.filter((i) => i.aisle === a.id);
        if (!list.length) return '';
        const sum = round2(list.reduce((s, i) => s + i.packTotalCost, 0));
        return `
          <div class="receipt-line">
            <span>${escapeHtml(a.deLabel)} (${list.length})</span>
            <span class="val">${formatEur(sum)}</span>
          </div>
        `;
      })
      .join('');

    const skippedDays = week.days.filter((d) => state.excludedDays.has(d.dayKey));

    $('#receiptSummary').innerHTML = `
      ${aisleBreakdown || '<div class="receipt-line"><span>No active items</span><span class="val">€0.00</span></div>'}
      <hr class="receipt-divider" />
      <div class="receipt-line">
        <span>In Trolley (${live.checkedCount})</span>
        <span class="val">${formatEur(live.inTrolleyCost)}</span>
      </div>
      <div class="receipt-line">
        <span>Still to Pick Up</span>
        <span class="val">${formatEur(live.remainingCost)}</span>
      </div>
      <hr class="receipt-divider" />
      <div class="receipt-total">
        <span class="receipt-total-label">Est. Checkout</span>
        <span class="receipt-total-val">${formatEur(live.totalCheckout)}</span>
      </div>
      <div class="receipt-sub-metrics">
        <span>Actual recipe ingredients used: <strong class="mono">${formatEur(live.totalProportionalAll)}</strong> (${formatEur(live.costPerServing)}/srv)</span>
        <span>Servings: <strong class="mono">${state.servings}×</strong> across <strong class="mono">${live.activeDays.length}</strong> dinners${skippedDays.length ? ` (skipping ${skippedDays.map((d) => d.dayKey).join(', ')})` : ''}</span>
      </div>
    `;
  }

  function renderArchiveView() {
    const meta = state.planData.meta || {};
    const allWeeks = [state.planData.currentWeek, ...(state.planData.archive || [])];
    const usedCount = (meta.usedRecipeIds || []).length;
    const catSize = meta.catalogSize || 56;
    $('#archiveStatsText').textContent =
      `${allWeeks.length} published ${allWeeks.length === 1 ? 'week' : 'weeks'} · Rotation: ${usedCount}/${catSize} curated recipes served · ${meta.schedule || 'Sundays 08:00 CET'}`;

    $('#archiveList').innerHTML = allWeeks
      .map((w, idx) => {
        const isSelected = w.weekId === state.activeWeekId;
        const mealsPreview = (w.days || []).map((d) => `${d.dayKey}: ${d.title}`).join(' · ');
        return `
          <button type="button" class="archive-item ${isSelected ? 'active' : ''}" data-select-week="${escapeHtml(w.weekId)}">
            <div class="archive-item-top">
              <span class="archive-week-id">${escapeHtml(w.weekId)}${idx === 0 ? ' · CURRENT' : ''}</span>
              <span class="archive-price">${formatEur(w.stats?.estimatedCheckoutTotal)}</span>
            </div>
            <div class="archive-week-label">${escapeHtml(w.weekLabel)}</div>
            <div class="archive-meals-preview">${escapeHtml(mealsPreview)}</div>
          </button>
        `;
      })
      .join('');

    // Price Guide Table
    const q = state.priceSearch.trim().toLowerCase();
    const items = Object.entries(state.priceCatalog?.items || {})
      .map(([id, item]) => ({ id, ...item }))
      .filter((item) => {
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.lidlProduct.toLowerCase().includes(q) ||
          item.aisle.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));

    $('#priceGuideBody').innerHTML = items
      .map((item) => {
        const price = getItemPrice(item.id, item.packPrice);
        const custom = isPriceCustom(item.id);
        return `
          <tr>
            <td><strong>${escapeHtml(item.name)}</strong></td>
            <td class="prod-sub">${escapeHtml(item.lidlProduct)}</td>
            <td class="mono">${escapeHtml(item.packLabel)}</td>
            <td class="num">
              <button
                type="button"
                class="price-edit-btn ${custom ? 'is-custom' : ''}"
                data-edit-price="${escapeHtml(item.id)}"
                title="Default: ${formatEur(item.packPrice)} — click to override"
              >
                ${formatEur(price)}
              </button>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function renderRecipeModal(week, live, dayIdx) {
    const day = week.days[dayIdx];
    if (!day) return;
    const scale = live.scale;
    const costs = live.dayScaledCosts.get(day.dayKey) || { totalCost: day.estimatedRecipeCost, perServing: day.costPerServing };

    $('#modalDayPill').textContent = `${day.dayLabel} · ${day.theme}`;
    $('#modalCuisine').textContent = day.cuisine;
    $('#modalDiscoveryBadge').classList.toggle('hidden', day.source !== 'themealdb');

    const ingItemsHtml = day.ingredients
      .map((ing, i) => {
        const scaledAmt = round2(ing.amount * scale);
        const key = `${day.id}:${i}`;
        const done = state.modalDoneIngs.has(key);
        const cat = state.priceCatalog?.items?.[ing.itemId];
        const packPrice = getItemPrice(ing.itemId, ing.estCost);
        const estCost = cat ? round2((scaledAmt / cat.packSize) * packPrice) : round2(ing.estCost * scale);
        return `
          <li>
            <label class="ing-check-item ${done ? 'done' : ''}">
              <input type="checkbox" data-modal-ing="${escapeHtml(key)}" ${done ? 'checked' : ''} />
              <span>
                <span class="ing-qty">${escapeHtml(formatAmount(scaledAmt, ing.unit))}</span>
                ${escapeHtml(ing.name)}
                <span class="ing-note">
                  ${ing.note ? `${escapeHtml(ing.note)} · ` : ''}${escapeHtml(ing.lidlProduct)} (~${formatEur(estCost)})
                </span>
              </span>
            </label>
          </li>
        `;
      })
      .join('');

    const stepsHtml = day.steps
      .map((step, i) => {
        const key = `${day.id}:step:${i}`;
        const done = state.modalDoneSteps.has(key);
        return `
          <li class="step-row ${done ? 'done' : ''}" data-modal-step="${escapeHtml(key)}">
            <span class="step-num">${i + 1}</span>
            <span class="step-text">${escapeHtml(step)}</span>
          </li>
        `;
      })
      .join('');

    $('#modalContent').innerHTML = `
      <h2 class="modal-title" id="modalRecipeTitle">${escapeHtml(day.title)}</h2>
      <p class="modal-summary">${escapeHtml(day.summary)}</p>

      <div class="modal-stats">
        <span><strong>${state.servings}</strong> ${state.servings === 1 ? 'serving' : 'servings'}</span>
        <span>Prep <strong>${day.prepMin}m</strong> · Cook <strong>${day.cookMin}m</strong></span>
        <span>Est. <strong class="mono">${formatEur(costs.totalCost)}</strong> total (<strong class="mono">${formatEur(costs.perServing)}</strong>/srv)</span>
        <span><strong>${day.caloriesPerServing}</strong> kcal · <strong>${day.proteinG}g</strong> protein</span>
        <span>Difficulty: <strong>${escapeHtml(day.difficulty)}</strong></span>
      </div>

      <div class="modal-body-grid">
        <div>
          <h3 class="section-kicker">Ingredients (Scaled for ${state.servings})</h3>
          <ul class="ing-checklist">${ingItemsHtml}</ul>
        </div>
        <div>
          <h3 class="section-kicker">Method (Tap a step as you cook)</h3>
          <ol class="steps-list">${stepsHtml}</ol>
          ${
            day.tip
              ? `<div class="tip-box"><strong>Lidl &amp; Kitchen Tip:</strong> ${escapeHtml(day.tip)}</div>`
              : ''
          }
          ${
            day.sourceUrl
              ? `<p style="margin-top:12px;font-size:12.5px;"><a href="${escapeHtml(day.sourceUrl)}" target="_blank" rel="noreferrer" style="color:var(--brand);">View original recipe source ↗</a></p>`
              : ''
          }
        </div>
      </div>
    `;
  }

  /* ---------- Actions ---------- */
  function openRecipeModal(dayIdx) {
    state.modalDayIndex = dayIdx;
    const week = getActiveWeek();
    const live = computeLivePlan(week);
    renderRecipeModal(week, live, dayIdx);
    $('#recipeModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeRecipeModal() {
    state.modalDayIndex = null;
    $('#recipeModal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function switchView(viewId) {
    state.activeView = viewId;
    $$('.tab-btn').forEach((btn) => {
      const isMatch = btn.dataset.view === viewId;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    $$('.view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewId}`);
    });
  }

  function editItemPrice(itemId) {
    const cat = state.priceCatalog?.items?.[itemId];
    if (!cat) return;
    const current = getItemPrice(itemId, cat.packPrice);
    const input = window.prompt(
      `Custom Lidl DE price (€) for "${cat.name}" (${cat.packLabel})\nDefault: €${cat.packPrice.toFixed(2)}\nLeave blank to reset to default:`,
      current.toFixed(2)
    );
    if (input === null) return;
    const trimmed = input.trim().replace(',', '.');
    if (trimmed === '') {
      delete state.priceOverrides[itemId];
      saveJson(STORAGE_KEYS.priceOverrides, state.priceOverrides);
      renderAll();
      showToast(`Reset "${cat.name}" to €${cat.packPrice.toFixed(2)}`);
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed) || parsed <= 0 || parsed > 200) {
      showToast('Please enter a valid price between €0.01 and €200');
      return;
    }
    state.priceOverrides[itemId] = round2(parsed);
    saveJson(STORAGE_KEYS.priceOverrides, state.priceOverrides);
    renderAll();
    showToast(`Updated "${cat.name}" to ${formatEur(parsed)}`);
  }

  async function copyShoppingList() {
    const week = getActiveWeek();
    if (!week) return;
    const live = computeLivePlan(week);
    const aisles = state.priceCatalog?.aisles || [];

    const lines = [
      `LIDL SHOPPING LIST — ${week.weekLabel} (${state.servings} servings)`,
      `Est. Checkout: ${formatEur(live.totalCheckout)} (${live.totalActiveShopCount} items)`,
      '',
    ];

    for (const aisle of aisles) {
      const items = live.activeShopItems.filter((i) => i.aisle === aisle.id);
      if (!items.length) continue;
      lines.push(`=== ${aisle.deLabel} (${aisle.label}) ===`);
      for (const item of items) {
        const mark = state.checkedItems.has(item.itemId) ? '[x]' : '[ ]';
        lines.push(
          `${mark} ${item.name} — ${item.packsNeeded} × ${item.packLabel} (~${formatEur(item.packTotalCost)}) [${item.daysUsed.join(',')}]`
        );
      }
      lines.push('');
    }

    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      showToast('Copied Lidl shopping list to clipboard');
    } catch {
      showToast('Clipboard blocked — use Print instead');
    }
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // Tabs
    $$('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Theme
    $('#themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    // Servings selector
    $('#servingsSegmented').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.servings = Number(btn.dataset.servings);
      localStorage.setItem(STORAGE_KEYS.servings, String(state.servings));
      renderAll();
    });

    // Return to current week from archive banner
    $('#returnCurrentWeekBtn').addEventListener('click', () => {
      state.activeWeekId = state.planData.currentWeek.weekId;
      loadWeekLocalState(state.activeWeekId);
      renderAll();
    });

    // Day Jump Bar
    $('#dayJumpBar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump-day]');
      if (!btn) return;
      const idx = Number(btn.dataset.jumpDay);
      const card = $(`#day-card-${idx}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Recipe Grid delegation
    $('#recipeGrid').addEventListener('click', (e) => {
      const openTarget = e.target.closest('[data-open-recipe]');
      if (openTarget) {
        openRecipeModal(Number(openTarget.dataset.openRecipe));
      }
    });

    $('#recipeGrid').addEventListener('change', (e) => {
      const toggle = e.target.closest('[data-toggle-day]');
      if (!toggle) return;
      const dayKey = toggle.dataset.toggleDay;
      if (toggle.checked) state.excludedDays.delete(dayKey);
      else state.excludedDays.add(dayKey);
      persistWeekLocalState();
      renderAll();
    });

    // Shopping List delegation
    $('#aisleListContainer').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-check-item]');
      if (!cb) return;
      const id = cb.dataset.checkItem;
      if (cb.checked) state.checkedItems.add(id);
      else state.checkedItems.delete(id);
      persistWeekLocalState();
      renderAll();
    });

    $('#aisleListContainer').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-edit-price]');
      if (btn) editItemPrice(btn.dataset.editPrice);
    });

    $('#pantryListContainer').addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-toggle-pantry]');
      if (addBtn) {
        const id = addBtn.dataset.togglePantry;
        if (state.addedPantryItems.has(id)) {
          state.addedPantryItems.delete(id);
          state.checkedItems.delete(id);
        } else {
          state.addedPantryItems.add(id);
        }
        persistWeekLocalState();
        renderAll();
        return;
      }
      const priceBtn = e.target.closest('[data-edit-price]');
      if (priceBtn) editItemPrice(priceBtn.dataset.editPrice);
    });

    $('#copyListBtn').addEventListener('click', copyShoppingList);
    $('#printListBtn').addEventListener('click', () => window.print());
    $('#clearChecksBtn').addEventListener('click', () => {
      state.checkedItems.clear();
      persistWeekLocalState();
      renderAll();
      showToast('Cleared all shopping checkmarks');
    });

    // Archive & Price Guide delegation
    $('#archiveList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-week]');
      if (!btn) return;
      state.activeWeekId = btn.dataset.selectWeek;
      loadWeekLocalState(state.activeWeekId);
      renderAll();
      switchView('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $('#priceSearchInput').addEventListener('input', (e) => {
      state.priceSearch = e.target.value;
      renderArchiveView();
    });

    $('#priceGuideBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-edit-price]');
      if (btn) editItemPrice(btn.dataset.editPrice);
    });

    $('#resetPricesBtn').addEventListener('click', () => {
      if (Object.keys(state.priceOverrides).length === 0) {
        showToast('No custom price overrides saved');
        return;
      }
      state.priceOverrides = {};
      saveJson(STORAGE_KEYS.priceOverrides, {});
      renderAll();
      showToast('All Lidl prices reset to defaults');
    });

    // Modal controls
    $('#modalCloseBtn').addEventListener('click', closeRecipeModal);
    $('#recipeModal').addEventListener('click', (e) => {
      if (e.target === $('#recipeModal')) closeRecipeModal();
    });
    $('#modalPrevBtn').addEventListener('click', () => {
      if (state.modalDayIndex === null) return;
      const next = (state.modalDayIndex + 6) % 7;
      openRecipeModal(next);
    });
    $('#modalNextBtn').addEventListener('click', () => {
      if (state.modalDayIndex === null) return;
      const next = (state.modalDayIndex + 1) % 7;
      openRecipeModal(next);
    });
    $('#modalContent').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-modal-ing]');
      if (!cb) return;
      const key = cb.dataset.modalIng;
      if (cb.checked) state.modalDoneIngs.add(key);
      else state.modalDoneIngs.delete(key);
      const week = getActiveWeek();
      renderRecipeModal(week, computeLivePlan(week), state.modalDayIndex);
    });
    $('#modalContent').addEventListener('click', (e) => {
      const stepRow = e.target.closest('[data-modal-step]');
      if (!stepRow) return;
      const key = stepRow.dataset.modalStep;
      if (state.modalDoneSteps.has(key)) state.modalDoneSteps.delete(key);
      else state.modalDoneSteps.add(key);
      const week = getActiveWeek();
      renderRecipeModal(week, computeLivePlan(week), state.modalDayIndex);
    });

    document.addEventListener('keydown', (e) => {
      if (state.modalDayIndex === null) return;
      if (e.key === 'Escape') closeRecipeModal();
      else if (e.key === 'ArrowLeft') openRecipeModal((state.modalDayIndex + 6) % 7);
      else if (e.key === 'ArrowRight') openRecipeModal((state.modalDayIndex + 1) % 7);
    });
  }

  async function init() {
    initTheme();
    state.servings = Math.min(4, Math.max(1, Number(localStorage.getItem(STORAGE_KEYS.servings)) || 2));
    state.priceOverrides = loadJson(STORAGE_KEYS.priceOverrides, {});
    bindEvents();

    try {
      const bust = `?v=${Math.floor(Date.now() / 60000)}`;
      const [planRes, pricesRes] = await Promise.all([
        fetch(`data/weekly-plan.json${bust}`),
        fetch(`data/lidl-prices.json${bust}`),
      ]);
      if (!planRes.ok || !pricesRes.ok) {
        throw new Error('Could not load weekly plan data');
      }
      state.planData = await planRes.json();
      state.priceCatalog = await pricesRes.json();
      state.activeWeekId = state.planData.currentWeek.weekId;
      loadWeekLocalState(state.activeWeekId);
      renderAll();
    } catch (err) {
      $('#weekHeading').textContent = 'Could not load weekly recipes';
      $('#weekSubtitle').textContent =
        'Run "node scripts/generate-weekly-recipes.mjs" or trigger the Weekly Lidl Recipes workflow to populate data.';
      console.error(err);
    }
  }

  init();
})();
