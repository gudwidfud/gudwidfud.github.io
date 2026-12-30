import {
  ArrowUpRight,
  BookOpen,
  Cpu,
  Gamepad2,
  Globe,
  Layers,
  Lock,
  Smartphone,
  TerminalSquare,
} from 'lucide-react';

interface CaseStudy {
  id: string;
  code: string;
  title: string;
  tagline: string;
  status: string;
  summary: string;
  architecture: { label: string; detail: string }[];
  metrics: { label: string; value: string }[];
  stack: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dnbt',
    code: 'SYS // 01',
    title: 'dnbt — Delta-Neutral Options Backtester',
    tagline: 'Declarative multi-leg options simulation engine with institutional execution realism',
    status: 'PRIVATE REPO · CASE STUDY',
    summary:
      'Designed to make multi-leg SPX/SPXW research fast, transparent, and reproducible without writing boilerplate simulation loops. Strategies are expressed in human-readable YAML with custom forward-factor formulas, strict quote-quality guards, and realistic fill mechanics.',
    architecture: [
      {
        label: 'Multi-Leg Search & Pruning',
        detail:
          'Supports up to 8-leg structures with constraint-driven search pruning across DTE windows, target deltas, and leg-to-leg relationships.',
      },
      {
        label: 'Safe Expression Evaluator',
        detail:
          'Evaluates custom entry, ranking, and exit formulas (FF1, FF2, FF3, Greek ratios, VIX/SDEX regimes) on every trading day without arbitrary eval risk.',
      },
      {
        label: 'Multi-Source Data Pipeline',
        detail:
          'Unified loaders for Interactive Brokers snapshots, ThetaData, CBOE DataShop, OptionsDX, ORATS, and generic CSVs with auto unit normalization and Parquet caching.',
      },
      {
        label: 'Execution & Risk Analytics',
        detail:
          'Models mid, natural, and configurable half-spread slippage fills plus commissions; emits versioned run directories with HTML reports, equity/drawdown charts, CAGR, Sharpe, Sortino, and Calmar.',
      },
    ],
    metrics: [
      { label: 'MAX LEGS', value: '8 / struct' },
      { label: 'FILL MODELS', value: 'Mid · Nat · Slip' },
      { label: 'CONCURRENCY', value: 'Parallel CLI (-j)' },
      { label: 'OUTPUTS', value: 'HTML · CSV · JSON' },
    ],
    stack: ['Python 3.10+', 'Pandas', 'NumPy', 'SciPy', 'PyArrow', 'Matplotlib', 'PyYAML', 'ib_async', 'pytest'],
  },
  {
    id: 'scanner',
    code: 'SYS // 02',
    title: 'SPX Batman Scanner & Position Monitor',
    tagline: 'Live Interactive Brokers structure discovery, multi-factor scoring & exit surveillance',
    status: 'PRIVATE REPO · CASE STUDY',
    summary:
      'Production-grade live companion to dnbt. Scans index and equity option chains through TWS or IB Gateway for 3-leg Batman diagonal call structures, scores every candidate across volatility, theta, and skew factors, and monitors open positions against identical exit rules.',
    architecture: [
      {
        label: 'Smart IBKR Chain Probing',
        detail:
          'Uses stride-based strike probing (`strike_probe_stride`) and concurrent market-data line budgeting to scan deep LEAPS chains smoothly within IBKR pacing limits.',
      },
      {
        label: 'Black-Scholes Fallback & Scoring',
        detail:
          'Automatically solves IV and European Black-Scholes Greeks on delayed feeds, supporting both relative percentile ranks and cross-session anchored absolute score bands.',
      },
      {
        label: 'Self-Contained HTML Trade Reports',
        detail:
          'Generates zero-dependency browser reports with ranked trade cards, near-duplicate expiry folding, sortable/filterable tables, per-factor attribution, and payoff curves.',
      },
      {
        label: 'Parity & Open-Position Monitor',
        detail:
          'Re-quotes live positions and fires `HOLD`/`EXIT` signals using the exact same exit rules as dnbt—verified continuously with golden-snapshot parity tests and packaged as a portable Windows `.exe`.',
      },
    ],
    metrics: [
      { label: 'SCORING MODES', value: 'Relative · Abs' },
      { label: 'MULTI-SCAN', value: 'Concurrent Procs' },
      { label: 'PACKAGING', value: 'Portable .exe' },
      { label: 'PARITY TEST', value: 'dnbt Golden Set' },
    ],
    stack: ['Python', 'ib_insync', 'Black-Scholes', 'NumPy', 'Pandas', 'yfinance (SDEX)', 'PyInstaller', 'pytest'],
  },
];

export function ProjectShowcase() {
  return (
    <section id="systems" className="border-b border-[#1B2634] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              02 // Core Systems, Web &amp; Mobile Projects
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Quant Architecture, Web Apps &amp; Mobile Games
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 font-mono text-xs text-amber-300">
            <Lock className="h-3.5 w-3.5" />
            Source code kept private — architectural overview
          </span>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {CASE_STUDIES.map((project) => (
            <article
              key={project.id}
              className="panel-surface flex flex-col rounded-xl p-6 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1B2634] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <TerminalSquare className="h-4 w-4 text-emerald-400" />
                  <span className="text-slate-400">{project.code}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded border border-[#243244] bg-[#0B1117] px-2.5 py-0.5 font-mono text-[11px] text-amber-300/90">
                  <Lock className="h-3 w-3" />
                  {project.status}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-50">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-emerald-400/90">{project.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">{project.summary}</p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded border border-[#1B2634] bg-[#070B10] px-3 py-2.5"
                  >
                    <div className="font-mono text-[10px] text-slate-500">{m.label}</div>
                    <div className="mt-1 font-mono text-xs font-medium text-slate-100 tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  <Layers className="h-3.5 w-3.5 text-slate-400" />
                  <span>Key Modules</span>
                </div>
                {project.architecture.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-[#16202C] bg-[#080D13] p-3.5"
                  >
                    <div className="font-mono text-xs font-semibold text-slate-200">
                      {item.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-[#1B2634] pt-4">
                <Cpu className="mr-1 h-3.5 w-3.5 text-slate-500" />
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#1E2B3A] bg-[#0B1117] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Hosted Interactive Web Project: Logistics Systems Flashcards */}
        <article className="panel-surface mt-6 rounded-xl p-6 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B2634] pb-4">
            <div className="flex items-center gap-2 font-mono text-xs">
              <BookOpen className="h-4 w-4 text-emerald-400" />
              <span className="text-slate-400">APP // 03 · HOCHSCHULE HEILBRONN</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                <Globe className="h-3 w-3" />
                LIVE WEB APP · ACCESS ANYWHERE
              </span>
              <a
                href="/logistics-flashcards/"
                className="inline-flex items-center gap-1.5 rounded bg-emerald-500 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#04100C] transition-colors hover:bg-emerald-400"
              >
                <span>Launch Flashcards App</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h3 className="text-xl font-semibold tracking-tight text-slate-50">
                Logistics Systems — Flashcards &amp; Calculation Lab
              </h3>
              <p className="mt-1 font-mono text-xs text-emerald-400/90">
                Exam-cross-referenced study platform for G1 (382001 / 382501)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Zero-dependency browser study app cross-referencing all 5 lecture chapters with 12
                past exams (2018–2026). Built to run anywhere—desktop or mobile—with local spaced-repetition
                persistence and JSON progress export/import.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {[
                  { label: 'FLASHCARDS', value: '96 Cross-Ref' },
                  { label: 'CALC LABS', value: '11 Problem Types' },
                  { label: 'PAST EXAMS', value: '12 Semesters' },
                  { label: 'PERSISTENCE', value: 'Local + JSON' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded border border-[#1B2634] bg-[#070B10] px-3 py-2.5"
                  >
                    <div className="font-mono text-[10px] text-slate-500">{m.label}</div>
                    <div className="mt-1 font-mono text-xs font-medium text-slate-100 tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  label: 'Spaced-Repetition Deck & SVG Diagrams',
                  detail:
                    '96 cards mapped to exact slides and exam tasks with 11 inline vector diagrams, keyboard shortcuts, bookmarks, and dark/light mode.',
                },
                {
                  label: 'Interactive Calculation Practice Lab',
                  detail:
                    '11 step-by-step calculation types (AS/RM w=1, Turntable, 90° Converter, Shuttle-Lift, Racks, Blank Opt.) with real past-exam presets and unlimited randomized numbers.',
                },
                {
                  label: 'Exam × Lecture Cross-Ref Matrix',
                  detail:
                    'Point-weighted 2018–2026 heatmap—click any topic or semester to launch a focused flashcard session immediately.',
                },
                {
                  label: 'Formula Sheet & Live Calculators',
                  detail:
                    'Splits formulas provided on the official exam sheet from values to memorize, paired with interactive AS/RM, Turntable, and Start-Stop calculators.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[#16202C] bg-[#080D13] p-3.5"
                >
                  <div className="font-mono text-xs font-semibold text-slate-200">{item.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B2634] pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <Cpu className="mr-1 h-3.5 w-3.5 text-slate-500" />
              {['Vanilla JS', 'HTML5 / CSS3', 'Inline SVG', 'LocalStorage', 'Zero Dependencies'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#1E2B3A] bg-[#0B1117] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
            <a
              href="/logistics-flashcards/"
              className="font-mono text-xs text-emerald-400 hover:text-emerald-300"
            >
              gudwidfud.github.io/logistics-flashcards/ →
            </a>
          </div>
        </article>

        {/* Android & WebGL Strategy Game: The Shattered Crown */}
        <article id="shattered-crown" className="panel-surface mt-6 rounded-xl p-6 transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B2634] pb-4">
            <div className="flex items-center gap-2 font-mono text-xs">
              <Gamepad2 className="h-4 w-4 text-emerald-400" />
              <span className="text-slate-400">GAME // 04 · GODOT 4.8 · WEBGL &amp; ANDROID</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                <Globe className="h-3 w-3" />
                LIVE IN BROWSER
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[#243244] bg-[#0B1117] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                <Smartphone className="h-3 w-3 text-emerald-400" />
                PIXEL 6+ ARM64 APK
              </span>
              <a
                href="/shattered-crown/play/"
                className="inline-flex items-center gap-1.5 rounded bg-emerald-500 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#04100C] transition-colors hover:bg-emerald-400"
              >
                <span>Play in Browser</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h3 className="text-xl font-semibold tracking-tight text-slate-50">
                The Shattered Crown — Isometric Base-Builder &amp; Realm War
              </h3>
              <p className="mt-1 font-mono text-xs text-emerald-400/90">
                GoT-inspired 4-house strategy game · Playable WebGL build + Android APK with Drive sync
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Clash-style isometric base builder set on the fractured continent of Vaelor. Pledge
                to one of four rival houses—each led by a playable Champion Hero—to fortify your
                stronghold up to Keep Lv 4, research troop upgrades and battle spells, decree Small
                Council policies, conquer 12 preset fortresses, and stop the undead Pale Host.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {[
                  { label: 'FACTIONS & HEROES', value: '4 Houses + Champions' },
                  { label: 'ROSTER & SPELLS', value: '12 Units · 4 Spells' },
                  { label: 'CAMPAIGN', value: '12 Strongholds + Council' },
                  { label: 'CLOUD & WEB SAVE', value: 'Drive · JSON · IDB' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded border border-[#1B2634] bg-[#070B10] px-3 py-2.5"
                  >
                    <div className="font-mono text-[10px] text-slate-500">{m.label}</div>
                    <div className="mt-1 font-mono text-xs font-medium text-slate-100 tabular-nums">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { id: 'frost', name: 'Frostborn', hero: 'Halvard' },
                  { id: 'ember', name: 'Emberkin', hero: 'Ysolde' },
                  { id: 'gilded', name: 'Gilded', hero: 'Seraphine' },
                  { id: 'salt', name: 'Saltborn', hero: 'Greyhook' },
                ].map((house) => (
                  <div
                    key={house.id}
                    className="flex flex-col items-center rounded-lg border border-[#16202C] bg-[#080D13] p-2"
                  >
                    <img
                      src={`/shattered-crown/keep_${house.id}.webp`}
                      alt={`${house.name} Keep`}
                      loading="lazy"
                      className="h-14 w-14 object-contain"
                    />
                    <span className="mt-1 font-mono text-[10px] text-slate-200">{house.name}</span>
                    <span className="font-mono text-[9px] text-emerald-400/80">{house.hero}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  label: 'Playable House Heroes & Active Abilities',
                  detail:
                    'Deploy Lord Halvard (Winter’s Howl freeze), Queen Ysolde (Dragonfire Barrage), Lady Seraphine (Golden Aegis shield), or Thane Greyhook (Kraken Surge rage + Reaver summons) with manual cooldown abilities.',
                },
                {
                  label: 'War Forge, Troop Upgrades & Battle Spells',
                  detail:
                    'Upgrade house units from Lv 1 to Lv 3 (+24% HP & DPS per tier) and brew 4 cast-anywhere tactical spells—Frost Nova, Wildfire Vial, War Horn, and Tide Blessing.',
                },
                {
                  label: '12 Buildings, Traps & Perimeter Raid AI',
                  detail:
                    'Build up to Keep Lv 4 with Wildfire Towers (emerald splash), Scorpion Ballistas (2× anti-air & anti-hero), Trebuchets, and Hidden Iron Spike Traps against multi-wave rival raids.',
                },
                {
                  label: 'Small Council Decrees, SFX & Cross-Device Saves',
                  detail:
                    'Branching GoT-style political dilemmas granting lasting realm modifiers, synthesized WAV combat audio, single-threaded WebGL on GitHub Pages, and Android ARM64 Google Drive appDataFolder + JSON sync.',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[#16202C] bg-[#080D13] p-3.5"
                >
                  <div className="font-mono text-xs font-semibold text-slate-200">{item.label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B2634] pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <Cpu className="mr-1 h-3.5 w-3.5 text-slate-500" />
              {[
                'Godot 4.8',
                'GDScript',
                'WebGL (Single-Thread)',
                'Android ARM64',
                'A* Pathfinding',
                'Procedural WAV SFX',
                'Google Drive REST',
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#1E2B3A] bg-[#0B1117] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href="/shattered-crown/play/"
              className="font-mono text-xs text-emerald-400 hover:text-emerald-300"
            >
              gudwidfud.github.io/shattered-crown/play/ →
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
