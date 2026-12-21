import { Compass, Cpu, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Compass,
    title: 'Accessible Quantitative Research',
    body: 'Institutional-grade options analytics shouldn’t require opaque black boxes. Declarative YAML/JSON configs and self-contained HTML reports let traders inspect every leg, quote guard, and formula directly.',
  },
  {
    icon: Cpu,
    title: 'Flexibility Over Rigid Presets',
    body: 'Markets shift across volatility regimes. By expressing strategies through safe custom formulas, swappable data formats, and configurable fill/slippage assumptions, ideas can be tested rapidly without rewriting core code.',
  },
  {
    icon: Sparkles,
    title: 'AI-Assisted Research Workflows',
    body: 'Exploring how modern AI tooling accelerates hypothesis iteration, parity test generation, data-pipeline verification, and interactive diagnostics—while keeping execution math deterministic and auditable.',
  },
];

const STACK_GROUPS = [
  {
    category: 'Quantitative & Derivatives',
    items: [
      'Delta-Neutral Option Structures',
      'Black-Scholes Pricing & Greeks',
      'Volatility Term Structure & Forward Factors',
      'VIX / SDEX Skew Regimes',
      'Slippage & Fill Realism',
      'Payoff & Drawdown Analytics',
    ],
  },
  {
    category: 'Data & Broker Infrastructure',
    items: [
      'Interactive Brokers (TWS / IB Gateway)',
      'ib_async & ib_insync',
      'ThetaData / CBOE / ORATS / OptionsDX Layouts',
      'Pandas, NumPy, SciPy',
      'Apache Parquet Caching',
      'Concurrent Market-Data Budgeting',
    ],
  },
  {
    category: 'Engineering & AI Research',
    items: [
      'Python 3.10+ & Modular CLI Design',
      'Golden-Snapshot Parity Testing (pytest)',
      'Declarative YAML / JSON Config Engines',
      'Self-Contained HTML/SVG Reporting',
      'AI-Assisted Workflow Automation',
      'Portable Windows Packaging (PyInstaller)',
    ],
  },
];

export function FocusAndStack() {
  return (
    <section id="focus" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          05 // Philosophy &amp; Technical Stack
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Built around transparency, flexibility, and AI-enabled speed.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="panel-surface rounded-xl p-6">
                <span className="inline-flex rounded border border-emerald-500/30 bg-emerald-500/10 p-2 text-emerald-400">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-100">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{pillar.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STACK_GROUPS.map((group) => (
            <div key={group.category} className="panel-surface rounded-xl p-5">
              <h3 className="border-b border-[#1B2634] pb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                {group.category}
              </h3>
              <ul className="mt-3.5 space-y-2 font-mono text-xs text-slate-400">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-emerald-500">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
