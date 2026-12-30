import { BookOpen, Gamepad2, Github, Terminal, UtensilsCrossed } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'suite', label: '01 / Suite' },
  { id: 'systems', label: '02 / Projects' },
  { id: 'lab', label: '03 / Batman Lab' },
  { id: 'focus', label: '04 / Focus' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1B2634] bg-[#06090D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:border-emerald-400">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm font-semibold tracking-tight text-slate-100">
              gudwidfud
            </span>
            <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
              // quant.research
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-4 lg:gap-5 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap font-mono text-xs text-slate-400 transition-colors hover:text-emerald-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 whitespace-nowrap rounded border border-[#1B2634] bg-[#0B1117] px-2.5 py-1 font-mono text-[11px] text-slate-400 xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            HEILBRONN // DE
          </span>
          <a
            href="/shattered-crown/play/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-500/20"
            title="Play The Shattered Crown in Browser"
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>Game</span>
          </a>
          <a
            href="/weekly-recipes/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-sky-500/35 bg-sky-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-sky-300 transition-colors hover:border-sky-400 hover:bg-sky-500/20"
            title="Open Weekly Lidl Recipes & Shopping List"
          >
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span>Recipes</span>
          </a>
          <a
            href="/logistics-flashcards/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400 hover:bg-emerald-500/20"
            title="Open Logistics Systems Flashcards App"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Flashcards</span>
          </a>
          <a
            href="https://github.com/gudwidfud"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-[#243244] bg-[#0D151E] px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
