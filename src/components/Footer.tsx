import { Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#1B2634] bg-[#05080C] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="font-mono text-xs text-slate-500">
          <div className="text-slate-300">
            gudwidfud <span className="text-slate-600">//</span> Hochschule Heilbronn
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            All interactive calculations and terminal previews use synthetic data for educational
            &amp; technical demonstration only—not financial advice.
          </p>
        </div>

        <a
          href="https://github.com/gudwidfud"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded border border-[#1B2634] bg-[#0B1117] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
        >
          <Github className="h-3.5 w-3.5" />
          <span>github.com/gudwidfud</span>
        </a>
      </div>
    </footer>
  );
}
