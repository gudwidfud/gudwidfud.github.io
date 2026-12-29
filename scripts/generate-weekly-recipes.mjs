#!/usr/bin/env node
/**
 * Weekly Lidl DE Recipe & Shopping List Generator
 *
 * Generates a balanced 7-day (Mon–Sun) dinner plan with no-repeat rotation,
 * perishable-ingredient overlap optimization, optional zero-key live recipe
 * discovery from TheMealDB, and an aisle-grouped Lidl Germany shopping list
 * with realistic pack-size and proportional EUR price estimates.
 *
 * Usage:
 *   node scripts/generate-weekly-recipes.mjs [--force] [--no-api] [--week=YYYY-Www]
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PRICES_PATH = path.join(__dirname, 'data', 'lidl-prices.json');
const CATALOG_PATH = path.join(__dirname, 'data', 'recipes-catalog.json');
const OUTPUT_DIR = path.join(ROOT, 'public', 'weekly-recipes', 'data');
const OUTPUT_PLAN_PATH = path.join(OUTPUT_DIR, 'weekly-plan.json');
const OUTPUT_PRICES_PATH = path.join(OUTPUT_DIR, 'lidl-prices.json');

const DAYS = [
  { key: 'Mon', label: 'Monday', slot: 'monday_quick_poultry', theme: 'Quick Poultry' },
  { key: 'Tue', label: 'Tuesday', slot: 'tuesday_veggie', theme: 'Meatless & Fresh' },
  { key: 'Wed', label: 'Wednesday', slot: 'wednesday_hearty_meat', theme: 'Hearty Skillet' },
  { key: 'Thu', label: 'Thursday', slot: 'thursday_fish', theme: 'Fish & Seafood' },
  { key: 'Fri', label: 'Friday', slot: 'friday_street_food', theme: 'Friday Fakeaway' },
  { key: 'Sat', label: 'Saturday', slot: 'saturday_cozy', theme: 'Cozy Weekend' },
  { key: 'Sun', label: 'Sunday', slot: 'sunday_comfort', theme: 'Sunday Classic' },
];

const MAX_ARCHIVE_WEEKS = 26;
const BASE_SERVINGS = 2;

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

function parseArgs(argv) {
  const opts = { force: false, useApi: true, weekOverride: null };
  for (const arg of argv.slice(2)) {
    if (arg === '--force') opts.force = true;
    else if (arg === '--no-api') opts.useApi = false;
    else if (arg.startsWith('--week=')) opts.weekOverride = arg.slice('--week='.length);
  }
  return opts;
}

/**
 * Returns local YYYY-MM-DD parts in Europe/Berlin.
 */
function getBerlinDateParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    weekday: parts.weekday,
  };
}

function makeUtcDate(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day));
}

function addDays(utcDate, days) {
  const d = new Date(utcDate.getTime());
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

function formatIsoDate(utcDate) {
  return utcDate.toISOString().slice(0, 10);
}

function formatShortDate(utcDate) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(utcDate);
}

/**
 * Compute ISO 8601 week identifier (YYYY-Www) and Monday start date.
 */
function getIsoWeekInfo(utcDate) {
  const d = new Date(Date.UTC(utcDate.getUTCFullYear(), utcDate.getUTCMonth(), utcDate.getUTCDate()));
  const dayNum = d.getUTCDay() || 7; // Mon=1 .. Sun=7
  const monday = addDays(d, 1 - dayNum);
  const thursday = addDays(monday, 3);
  const isoYear = thursday.getUTCFullYear();
  const jan1 = new Date(Date.UTC(isoYear, 0, 1));
  const weekNo = Math.ceil(((thursday - jan1) / 86400000 + 1) / 7);
  const weekId = `${isoYear}-W${String(weekNo).padStart(2, '0')}`;
  const sunday = addDays(monday, 6);
  return {
    weekId,
    isoYear,
    weekNo,
    monday,
    sunday,
    startDate: formatIsoDate(monday),
    endDate: formatIsoDate(sunday),
    weekLabel: `Mon ${formatShortDate(monday)} – Sun ${formatShortDate(sunday)}`,
  };
}

function parseIsoWeekOverride(weekStr) {
  const m = /^(\d{4})-W(\d{2})$/.exec(weekStr);
  if (!m) throw new Error(`Invalid --week format "${weekStr}", expected YYYY-Www`);
  const year = Number(m[1]);
  const week = Number(m[2]);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const jan4Day = jan4.getUTCDay() || 7;
  const week1Monday = addDays(jan4, 1 - jan4Day);
  const targetMonday = addDays(week1Monday, (week - 1) * 7);
  return getIsoWeekInfo(targetMonday);
}

function resolveTargetWeek(weekOverride) {
  if (weekOverride) return parseIsoWeekOverride(weekOverride);
  const berlin = getBerlinDateParts();
  let targetDate = makeUtcDate(berlin.year, berlin.month, berlin.day);
  // On Sunday (the scheduled automation day), plan the upcoming Mon–Sun week starting tomorrow.
  if (berlin.weekday === 'Sun') {
    targetDate = addDays(targetDate, 1);
  }
  return getIsoWeekInfo(targetDate);
}

/**
 * Deterministic PRNG from string seed (xoshiro/mulberry32).
 */
function seededRandom(seedStr) {
  const hash = crypto.createHash('sha256').update(seedStr).digest();
  let a = hash.readUInt32BE(0);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Build alias lookup table from lidl-prices.json for matching live API ingredients.
 */
function buildAliasIndex(priceCatalog) {
  const entries = [];
  for (const [id, item] of Object.entries(priceCatalog.items)) {
    const aliases = new Set([id.replace(/_/g, ' '), item.name.toLowerCase(), ...(item.aliases || [])]);
    for (const alias of aliases) {
      const clean = alias.toLowerCase().trim();
      if (clean) entries.push({ alias: clean, id, item });
    }
  }
  // Longer aliases match first so "chicken breast" beats "chicken".
  entries.sort((a, b) => b.alias.length - a.alias.length);
  return entries;
}

function matchIngredientAlias(rawName, aliasIndex) {
  const lower = rawName.toLowerCase().replace(/[^a-z0-9äöüß\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!lower) return null;
  for (const entry of aliasIndex) {
    const re = new RegExp(`(^|\\s)${entry.alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`, 'i');
    if (re.test(lower)) return entry;
  }
  return null;
}

function parseNumericToken(str) {
  if (!str) return null;
  const cleaned = str
    .replace(/½/g, ' 0.5')
    .replace(/¼/g, ' 0.25')
    .replace(/¾/g, ' 0.75')
    .replace(/⅓/g, ' 0.33')
    .replace(/⅔/g, ' 0.67')
    .trim();
  const mixed = /^(\d+)\s+(\d+)\/(\d+)/.exec(cleaned);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  const frac = /^(\d+)\/(\d+)/.exec(cleaned);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const num = /^(\d+(?:\.\d+)?)/.exec(cleaned);
  if (num) return Number(num[1]);
  return null;
}

/**
 * Convert messy TheMealDB measures into clean metric amounts matching Lidl packUnit.
 */
function convertMeasureToLidlUnit(measureRaw, item) {
  const m = (measureRaw || '').toLowerCase().trim();
  const val = parseNumericToken(m);
  const unit = item.packUnit;

  // Handle explicit metric first
  if (unit === 'g') {
    if (/\bkg\b/.test(m) && val) return Math.round(val * 1000);
    if (/\bg\b|gram/.test(m) && val) return Math.round(val);
    if (/\blb|pound/.test(m) && val) return Math.round(val * 450);
    if (/\boz\b/.test(m) && val) return Math.round(val * 28);
    if (/\bcan|tin\b/.test(m)) return Math.round((val || 1) * item.packSize);
    if (/\bcup/.test(m) && val) return Math.round(val * 160);
    if (/\btbsp|tablespoon/.test(m) && val) return Math.round(val * 15);
    if (/\btsp|teaspoon/.test(m) && val) return Math.round(val * 5);
    if (val && item.gramsPerPiece) return Math.round(val * item.gramsPerPiece);
    if (val && val <= 6) return Math.round(Math.min(item.packSize, Math.max(60, val * 100)));
    return Math.round(Math.min(item.packSize, 150));
  }

  if (unit === 'ml') {
    if (/\bl\b|litre|liter/.test(m) && val) return Math.round(val * 1000);
    if (/\bml\b/.test(m) && val) return Math.round(val);
    if (/\bcup/.test(m) && val) return Math.round(val * 240);
    if (/\btbsp|tablespoon/.test(m) && val) return Math.round(val * 15);
    if (/\btsp|teaspoon/.test(m) && val) return Math.round(val * 5);
    if (/\bcan|tin\b/.test(m)) return Math.round((val || 1) * item.packSize);
    return item.pantryStaple ? 20 : 150;
  }

  // pcs
  if (val) {
    if (/\bclove/.test(m)) return Math.max(1, Math.round(val));
    if (/\bbunch|handful|sprig/.test(m)) return 0.5;
    if (/\bpinch|dash/.test(m)) return 1;
    return Math.max(0.5, Math.min(8, round2(val)));
  }
  return item.pantryStaple ? 1 : 1;
}

function splitInstructions(rawText) {
  if (!rawText) return [];
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  const paragraphs = normalized
    .split(/\n+/)
    .map((s) => s.replace(/^\s*(step\s*\d+[:.)-]?\s*|\d+[.)]\s*)/i, '').trim())
    .filter((s) => s.length > 15);
  if (paragraphs.length >= 3) return paragraphs.slice(0, 8);
  const sentences = normalized
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
  const grouped = [];
  for (let i = 0; i < sentences.length; i += 2) {
    grouped.push(sentences.slice(i, i + 2).join(' '));
  }
  return grouped.slice(0, 7);
}

function inferSlotFromMealDb(meal) {
  const cat = (meal.strCategory || '').toLowerCase();
  if (cat.includes('seafood')) return 'thursday_fish';
  if (cat.includes('vegetarian') || cat.includes('vegan')) return 'tuesday_veggie';
  if (cat.includes('chicken')) return 'monday_quick_poultry';
  if (cat.includes('pasta')) return 'saturday_cozy';
  if (cat.includes('beef') || cat.includes('pork') || cat.includes('lamb')) return 'wednesday_hearty_meat';
  return 'saturday_cozy';
}

/**
 * Optional zero-key live discovery recipe from TheMealDB.
 * Accepts only savory main dishes whose ingredients map cleanly (>=75%) to Lidl DE.
 */
async function tryFetchMealDbDiscovery(priceCatalog, usedIds) {
  const aliasIndex = buildAliasIndex(priceCatalog);
  const skipCategories = new Set(['dessert', 'breakfast', 'starter', 'side', 'miscellaneous', 'goat']);

  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch('https://www.themealdb.com/api/json/v1/1/random.php', {
        signal: controller.signal,
        headers: { 'User-Agent': 'gudwidfud-weekly-lidl-recipes/1.0' },
      });
      clearTimeout(timeout);
      if (!res.ok) continue;
      const data = await res.json();
      const meal = data?.meals?.[0];
      if (!meal) continue;

      const recipeId = `themealdb-${meal.idMeal}`;
      if (usedIds.has(recipeId)) continue;
      if (skipCategories.has((meal.strCategory || '').toLowerCase())) continue;

      const rawIngredients = [];
      for (let i = 1; i <= 20; i++) {
        const name = (meal[`strIngredient${i}`] || '').trim();
        const measure = (meal[`strMeasure${i}`] || '').trim();
        if (name) rawIngredients.push({ name, measure });
      }
      if (rawIngredients.length < 5 || rawIngredients.length > 14) continue;

      const mapped = [];
      const seenItems = new Map();
      let matchedCount = 0;

      for (const ing of rawIngredients) {
        const match = matchIngredientAlias(ing.name, aliasIndex);
        if (!match) continue;
        matchedCount++;
        const amount = convertMeasureToLidlUnit(ing.measure, match.item);
        // Scale typical 4-serving web recipes roughly to 2 servings
        const scaledAmt =
          match.item.packUnit === 'pcs'
            ? Math.max(0.5, round2(amount * 0.5))
            : Math.max(match.item.pantryStaple ? 5 : 40, Math.round((amount * 0.5) / 5) * 5);

        if (seenItems.has(match.id)) {
          seenItems.get(match.id).amount = round2(seenItems.get(match.id).amount + scaledAmt);
        } else {
          const entry = {
            itemId: match.id,
            amount: scaledAmt,
            unit: match.item.packUnit,
            note: ing.measure ? `${ing.name} (${ing.measure}, scaled for 2)` : ing.name,
          };
          seenItems.set(match.id, entry);
          mapped.push(entry);
        }
      }

      const matchRatio = matchedCount / rawIngredients.length;
      const steps = splitInstructions(meal.strInstructions);
      if (matchRatio < 0.78 || mapped.length < 5 || steps.length < 3) continue;

      return {
        id: recipeId,
        slot: inferSlotFromMealDb(meal),
        title: meal.strMeal.trim(),
        cuisine: meal.strArea && meal.strArea !== 'Unknown' ? meal.strArea : 'International',
        summary: `Live weekly discovery from TheMealDB (${meal.strArea || 'World'} ${meal.strCategory || 'Main'}), adapted to 2 servings with Lidl Germany pack pricing.`,
        servings: BASE_SERVINGS,
        prepMin: 15,
        cookMin: 25,
        difficulty: 'Medium',
        caloriesPerServing: 620,
        proteinG: 32,
        tags: ['discovery', (meal.strCategory || 'main').toLowerCase()],
        ingredients: mapped,
        steps,
        tip: 'Live Discovery Pick: quantities were automatically normalized to 2 servings and matched to Lidl Germany shelf packs.',
        source: 'themealdb',
        sourceUrl: meal.strSource || `https://www.themealdb.com/meal/${meal.idMeal}`,
        imageUrl: meal.strMealThumb || null,
      };
    } catch {
      // Network unavailable or timed out — exit early and use curated catalog
      return null;
    }
  }
  return null;
}

/**
 * Compute per-recipe proportional cost and enriched ingredient list.
 */
function enrichRecipe(recipe, dayInfo, dateStr, priceCatalog) {
  let proportionalCost = 0;
  let freshOnlyCost = 0;
  const enrichedIngredients = recipe.ingredients.map((ing) => {
    const p = priceCatalog.items[ing.itemId];
    const ratio = ing.amount / p.packSize;
    const estCost = round2(ratio * p.packPrice);
    proportionalCost += estCost;
    if (!p.pantryStaple) freshOnlyCost += estCost;
    return {
      itemId: ing.itemId,
      name: p.name,
      lidlProduct: p.lidlProduct,
      aisle: p.aisle,
      amount: ing.amount,
      unit: ing.unit,
      note: ing.note || '',
      pantryStaple: Boolean(p.pantryStaple),
      estCost,
    };
  });

  return {
    dayKey: dayInfo.key,
    dayLabel: dayInfo.label,
    date: dateStr,
    theme: dayInfo.theme,
    id: recipe.id,
    title: recipe.title,
    cuisine: recipe.cuisine,
    summary: recipe.summary,
    servings: recipe.servings || BASE_SERVINGS,
    prepMin: recipe.prepMin,
    cookMin: recipe.cookMin,
    totalMin: recipe.prepMin + recipe.cookMin,
    difficulty: recipe.difficulty,
    caloriesPerServing: recipe.caloriesPerServing,
    proteinG: recipe.proteinG,
    tags: recipe.tags || [],
    source: recipe.source || 'curated',
    sourceUrl: recipe.sourceUrl || null,
    imageUrl: recipe.imageUrl || null,
    estimatedRecipeCost: round2(proportionalCost),
    estimatedFreshCost: round2(freshOnlyCost),
    costPerServing: round2(proportionalCost / (recipe.servings || BASE_SERVINGS)),
    ingredients: enrichedIngredients,
    steps: recipe.steps,
    tip: recipe.tip || '',
  };
}

/**
 * Pick 7 recipes (one per day slot) avoiding recent repeats and favouring shared perishables.
 */
function selectWeeklyRecipes(catalog, usedIds, lastWeekIds, discoveryRecipe, seedStr) {
  const rng = seededRandom(seedStr);
  const candidatesBySlot = {};

  for (const day of DAYS) {
    const allInSlot = catalog.filter((r) => r.slot === day.slot);
    let unused = allInSlot.filter((r) => !usedIds.has(r.id));
    if (unused.length === 0) {
      // Full cycle completed for this slot — avoid only last week's pick
      unused = allInSlot.filter((r) => !lastWeekIds.has(r.id));
      if (unused.length === 0) unused = allInSlot;
    }
    candidatesBySlot[day.slot] = shuffleWithRng(unused, rng);
  }

  // Evaluate 40 random candidate weeks and pick the one with best fresh-ingredient overlap
  // (fewer wasted half-packs at Lidl) and diverse cuisines.
  let bestMenu = null;
  let bestScore = -Infinity;

  for (let trial = 0; trial < 40; trial++) {
    const menu = DAYS.map((day) => {
      if (discoveryRecipe && discoveryRecipe.slot === day.slot) {
        return discoveryRecipe;
      }
      const pool = candidatesBySlot[day.slot];
      const idx = Math.floor(rng() * pool.length);
      return pool[idx];
    });

    const itemDayCounts = new Map();
    const cuisines = new Set();
    const proteinCounts = new Map();
    const PRIMARY_PROTEINS = new Set([
      'chicken_breast', 'chicken_thigh', 'turkey_breast',
      'ground_beef', 'beef_strips', 'pork_tenderloin', 'ground_pork_mix',
      'sausage', 'salmon_fillet', 'white_fish', 'prawns', 'canned_tuna', 'tofu',
    ]);

    for (const r of menu) {
      cuisines.add(r.cuisine);
      const uniqueInRecipe = new Set(r.ingredients.map((i) => i.itemId));
      for (const itemId of uniqueInRecipe) {
        itemDayCounts.set(itemId, (itemDayCounts.get(itemId) || 0) + 1);
        if (PRIMARY_PROTEINS.has(itemId)) {
          proteinCounts.set(itemId, (proteinCounts.get(itemId) || 0) + 1);
        }
      }
    }

    let sharedFreshBonus = 0;
    for (const [itemId, count] of itemDayCounts.entries()) {
      if (count >= 2 && !PRIMARY_PROTEINS.has(itemId)) {
        sharedFreshBonus += (count - 1) * 2;
      }
    }
    let proteinPenalty = 0;
    for (const count of proteinCounts.values()) {
      if (count > 2) proteinPenalty += (count - 2) * 14;
      else if (count === 2) proteinPenalty += 3;
    }
    const cuisineBonus = cuisines.size * 4;
    const score = sharedFreshBonus + cuisineBonus - proteinPenalty;

    if (score > bestScore) {
      bestScore = score;
      bestMenu = menu;
    }
  }

  return bestMenu;
}

/**
 * Aggregate all 7 recipes into a Lidl Germany aisle-ordered shopping list.
 */
function buildShoppingList(daysMenu, priceCatalog) {
  const aisleOrder = new Map(priceCatalog.aisles.map((a) => [a.id, a.order]));
  const map = new Map();

  for (const day of daysMenu) {
    for (const ing of day.ingredients) {
      if (!map.has(ing.itemId)) {
        const p = priceCatalog.items[ing.itemId];
        map.set(ing.itemId, {
          itemId: ing.itemId,
          name: p.name,
          lidlProduct: p.lidlProduct,
          aisle: p.aisle,
          aisleOrder: aisleOrder.get(p.aisle) || 99,
          packSize: p.packSize,
          packUnit: p.packUnit,
          packLabel: p.packLabel,
          packPrice: p.packPrice,
          pantryStaple: Boolean(p.pantryStaple),
          totalAmount: 0,
          daysUsed: [],
        });
      }
      const entry = map.get(ing.itemId);
      entry.totalAmount = round2(entry.totalAmount + ing.amount);
      if (!entry.daysUsed.includes(day.dayKey)) {
        entry.daysUsed.push(day.dayKey);
      }
    }
  }

  const items = Array.from(map.values())
    .map((entry) => {
      const packsNeeded = Math.max(1, Math.ceil(entry.totalAmount / entry.packSize));
      const estimatedPackCost = round2(packsNeeded * entry.packPrice);
      const proportionalCost = round2((entry.totalAmount / entry.packSize) * entry.packPrice);
      return {
        ...entry,
        packsNeeded,
        estimatedPackCost,
        proportionalCost,
      };
    })
    .sort((a, b) => a.aisleOrder - b.aisleOrder || a.name.localeCompare(b.name));

  const freshItems = items.filter((i) => !i.pantryStaple);
  const pantryItems = items.filter((i) => i.pantryStaple);

  const estimatedCheckoutTotal = round2(freshItems.reduce((s, i) => s + i.estimatedPackCost, 0));
  const estimatedPantryTotal = round2(pantryItems.reduce((s, i) => s + i.estimatedPackCost, 0));
  const estimatedRecipeCostTotal = round2(items.reduce((s, i) => s + i.proportionalCost, 0));
  const sharedIngredientsCount = freshItems.filter((i) => i.daysUsed.length >= 2).length;

  return {
    items,
    summary: {
      freshItemCount: freshItems.length,
      pantryItemCount: pantryItems.length,
      sharedIngredientsCount,
      estimatedCheckoutTotal,
      estimatedPantryTotal,
      estimatedWithPantryTotal: round2(estimatedCheckoutTotal + estimatedPantryTotal),
      estimatedRecipeCostTotal,
      costPerServing: round2(estimatedRecipeCostTotal / (7 * BASE_SERVINGS)),
      checkoutPerServing: round2(estimatedCheckoutTotal / (7 * BASE_SERVINGS)),
    },
  };
}

async function main() {
  const opts = parseArgs(process.argv);
  const priceCatalog = JSON.parse(fs.readFileSync(PRICES_PATH, 'utf8'));
  const recipeCatalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const weekInfo = resolveTargetWeek(opts.weekOverride);

  let existing = null;
  if (fs.existsSync(OUTPUT_PLAN_PATH)) {
    existing = JSON.parse(fs.readFileSync(OUTPUT_PLAN_PATH, 'utf8'));
  }

  if (existing?.currentWeek?.weekId === weekInfo.weekId && !opts.force) {
    console.log(`Week ${weekInfo.weekId} (${weekInfo.weekLabel}) already generated. Pass --force to re-roll.`);
    return;
  }

  const usedIds = new Set(existing?.meta?.usedRecipeIds || []);
  const lastWeekIds = new Set((existing?.currentWeek?.days || []).map((d) => d.id));

  let discoveryRecipe = null;
  if (opts.useApi) {
    discoveryRecipe = await tryFetchMealDbDiscovery(priceCatalog, usedIds);
    if (discoveryRecipe) {
      console.log(`Live Discovery Pick fetched from TheMealDB: "${discoveryRecipe.title}" (${discoveryRecipe.slot})`);
    } else {
      console.log('TheMealDB discovery skipped or did not match Lidl threshold; using curated Lidl catalog.');
    }
  }

  const seed = opts.force ? `${weekInfo.weekId}:${Date.now()}` : weekInfo.weekId;
  const chosenRaw = selectWeeklyRecipes(recipeCatalog, usedIds, lastWeekIds, discoveryRecipe, seed);

  const daysMenu = chosenRaw.map((recipe, idx) => {
    const dayDate = formatIsoDate(addDays(weekInfo.monday, idx));
    return enrichRecipe(recipe, DAYS[idx], dayDate, priceCatalog);
  });

  const shopping = buildShoppingList(daysMenu, priceCatalog);
  const avgTotalMin = Math.round(daysMenu.reduce((s, d) => s + d.totalMin, 0) / daysMenu.length);

  const newWeek = {
    weekId: weekInfo.weekId,
    weekLabel: weekInfo.weekLabel,
    startDate: weekInfo.startDate,
    endDate: weekInfo.endDate,
    generatedAt: new Date().toISOString(),
    baseServings: BASE_SERVINGS,
    store: priceCatalog.store,
    currency: priceCatalog.currency,
    currencySymbol: priceCatalog.currencySymbol,
    stats: {
      ...shopping.summary,
      avgTotalMin,
      hasDiscoveryPick: daysMenu.some((d) => d.source === 'themealdb'),
    },
    days: daysMenu,
    shoppingList: shopping.items,
  };

  // Update used IDs (resetting curated IDs cleanly if all 56 have been visited)
  for (const d of daysMenu) usedIds.add(d.id);
  const curatedCount = recipeCatalog.length;
  const curatedUsed = recipeCatalog.filter((r) => usedIds.has(r.id)).length;
  if (curatedUsed >= curatedCount) {
    for (const r of recipeCatalog) {
      if (!daysMenu.some((d) => d.id === r.id)) {
        usedIds.delete(r.id);
      }
    }
  }

  // Push previous currentWeek into archive if it's a different weekId
  const prevArchive = Array.isArray(existing?.archive) ? existing.archive : [];
  let nextArchive = prevArchive.filter((w) => w.weekId !== newWeek.weekId);
  if (existing?.currentWeek && existing.currentWeek.weekId !== newWeek.weekId) {
    nextArchive = [existing.currentWeek, ...nextArchive];
  }
  nextArchive = nextArchive.slice(0, MAX_ARCHIVE_WEEKS);

  const payload = {
    meta: {
      schemaVersion: 1,
      store: priceCatalog.store,
      region: 'DE',
      currency: priceCatalog.currency,
      currencySymbol: priceCatalog.currencySymbol,
      schedule: 'Every Sunday · 08:00 Europe/Berlin',
      lastUpdated: newWeek.generatedAt,
      catalogSize: recipeCatalog.length,
      usedRecipeIds: Array.from(usedIds),
      weeksPublished: 1 + nextArchive.length,
    },
    currentWeek: newWeek,
    archive: nextArchive,
  };

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_PLAN_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  fs.writeFileSync(OUTPUT_PRICES_PATH, JSON.stringify(priceCatalog, null, 2) + '\n', 'utf8');

  console.log(`Generated ${newWeek.weekId} (${newWeek.weekLabel})`);
  console.log(`  Meals: ${daysMenu.map((d) => `${d.dayKey}: ${d.title}`).join(' | ')}`);
  console.log(
    `  Lidl Basket Estimate: €${newWeek.stats.estimatedCheckoutTotal.toFixed(2)} ` +
      `(${newWeek.stats.freshItemCount} fresh items, ${newWeek.stats.sharedIngredientsCount} shared across days, ` +
      `~€${newWeek.stats.costPerServing.toFixed(2)}/serving recipe cost)`
  );
}

main().catch((err) => {
  console.error('Failed to generate weekly recipes:', err);
  process.exit(1);
});
