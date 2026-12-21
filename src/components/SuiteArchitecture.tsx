import { Activity, ArrowRight, CheckCircle2, Database, Radar, Sliders } from 'lucide-react';

const PIPELINE_STAGES = [
  {
    step: 'STAGE 01',
    title: 'Historical & Market Data',
    subtitle: 'Multi-Vendor Normalization',
    icon: Database,
    accent: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    bullets: [
      'IBKR live/daily chain snapshots + ThetaData, CBOE, OptionsDX & ORATS presets',
      'External VIX & Nations SkewDex (SDEX) regime feeds with lag controls',
      'Automated x100 unit normalization, quote-quality guards & Parquet caching',
    ],
  },
  {
    step: 'STAGE 02',
    title: 'dnbt Backtester',
    subtitle: 'Multi-Leg Strategy Research',
    icon: Sliders,
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    bullets: [
      'Up to 8-leg SPX/SPXW structures configured cleanly via declarative YAML',
      'Safe custom expression engine for Forward Factors (FF1/FF2/FF3) & Greek gates',
      'Mid, natural & half-spread slippage fills, commissions, CAGR/Sharpe/DD reports',
    ],
  },
  {
    step: 'STAGE 03',
    title: 'Parity Contract',
    subtitle: 'Zero-Drift Verification',
    icon: CheckCircle2,
    accent: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    bullets: [
      'Golden-snapshot replay tests (`test_parity.py`) on identical option chains',
      'Deterministic 6-decimal net Greek rounding eliminates boundary drift',
      'Shared exit semantics (`entry_price_multiple`, DTE gates, FF triggers)',
    ],
  },
  {
    step: 'STAGE 04',
    title: 'SPX Batman Scanner',
    subtitle: 'Live IBKR Scan & Monitor',
    icon: Radar,
    accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    bullets: [
      'Live TWS/Gateway scanning with stride probing & market-data line budgeting',
      'Multi-factor relative & anchored-absolute scoring + BS Greeks fallback',
      'Self-contained HTML trade cards, payoff charts & live open-position monitoring',
    ],
  },
];

export function SuiteArchitecture() {
  return (
    <section id="suite" className="border-b border-[#1B2634] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              01 // Unified Options Quant Suite
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              One continuous workflow from research to live market monitoring.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded border border-[#1B2634] bg-[#0B1117] px-3 py-1.5 font-mono text-xs text-slate-400">
            <Activity className="h-3.5 w-3.5 text-emerald-400" />
            <span>BACKTEST ↔ PARITY ↔ LIVE SCAN</span>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Most retail trading scripts break down at the handoff between backtesting and live
          execution—different Greeks, different quote filters, different exit logic.{' '}
          <span className="font-mono text-slate-200">dnbt</span> and{' '}
          <span className="font-mono text-slate-200">SPX Batman Scanner</span> are engineered as a
          single parity-tested suite so strategies validated on years of option chains translate
          directly to live Interactive Brokers scans and position monitors.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="panel-surface relative flex flex-col rounded-lg p-5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium text-slate-500">
                    {stage.step}
                  </span>
                  <span className={`rounded border p-1.5 ${stage.accent}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-slate-100">{stage.title}</h3>
                <p className="font-mono text-xs text-slate-400">{stage.subtitle}</p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-400">
                  {stage.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {idx < PIPELINE_STAGES.length - 1 && (
                  <div className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#243244] bg-[#06090D] p-1 text-slate-500 lg:block">
                    <ArrowRight className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
