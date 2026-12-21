import { Cpu, Layers, Lock, TerminalSquare } from 'lucide-react';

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
              02 // Core Systems
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Architecture &amp; Engineering Breakdown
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
      </div>
    </section>
  );
}
