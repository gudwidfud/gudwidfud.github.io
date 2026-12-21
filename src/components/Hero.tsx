import { ArrowRight, FlaskConical, Github, ShieldCheck } from 'lucide-react';

const TELEMETRY_ITEMS = [
  { label: 'AFFILIATION', value: 'Hochschule Heilbronn' },
  { label: 'RESEARCH FOCUS', value: 'AI × Flexible Trading Tools' },
  { label: 'FLAGSHIP SUITE', value: 'dnbt ↔ SPX Batman Scanner' },
  { label: 'EXECUTION PARITY', value: 'Golden-Snapshot Verified' },
];

export function Hero() {
  return (
    <section id="top" className="relative border-b border-[#1B2634]">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="inline-flex items-center gap-2 rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            STUDENT // HOCHSCHULE HEILBRONN
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-amber-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            PRIVATE SYSTEMS · TECHNICAL SHOWCASE
          </span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Making systematic trading research{' '}
              <span className="text-emerald-400">accessible</span>,{' '}
              <span className="text-slate-300">flexible</span>, and{' '}
              <span className="underline decoration-emerald-500/40 underline-offset-8">
                AI-accelerated
              </span>
              .
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;m <span className="font-mono text-slate-200">@gudwidfud</span>, a student at{' '}
              <span className="text-slate-200">Hochschule Heilbronn</span> building modular
              derivatives research infrastructure. My work focuses on lowering the barrier to
              rigorous options backtesting and live market scanning—combining transparent
              quantitative mechanics with flexible, AI-assisted workflows.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#lab"
                className="inline-flex items-center gap-2 rounded bg-emerald-500 px-4 py-2.5 font-mono text-xs font-semibold text-[#04100C] transition-colors hover:bg-emerald-400"
              >
                <FlaskConical className="h-4 w-4" />
                <span>Launch Synthetic Batman Lab</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#suite"
                className="inline-flex items-center gap-2 rounded border border-[#243244] bg-[#0B1117] px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-[#101821]"
              >
                Explore Options Quant Suite
              </a>
              <a
                href="https://github.com/gudwidfud"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-transparent px-3 py-2.5 font-mono text-xs text-slate-400 transition-colors hover:text-slate-100"
              >
                <Github className="h-4 w-4" />
                <span>github.com/gudwidfud</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="panel-surface rounded-lg p-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-[#1B2634] pb-2.5 text-[11px] text-slate-500">
                <span>SESSION // OVERVIEW</span>
                <span className="text-emerald-400">READY</span>
              </div>
              <dl className="mt-3 space-y-2.5">
                {TELEMETRY_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 border-b border-[#141D28] pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[11px] text-slate-500">{item.label}</dt>
                    <dd className="text-right text-slate-200">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
