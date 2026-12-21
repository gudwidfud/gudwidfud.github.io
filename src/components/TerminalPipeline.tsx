import { useState } from 'react';
import { Check, Terminal } from 'lucide-react';

interface PipelineTab {
  id: string;
  badge: string;
  label: string;
  configTitle: string;
  configSnippet: string;
  command: string;
  outputLines: { text: string; tone?: 'muted' | 'green' | 'amber' | 'cyan' }[];
}

const TABS: PipelineTab[] = [
  {
    id: 'backtest',
    badge: '01',
    label: 'dnbt Backtest',
    configTitle: 'examples/batman_forward_factor.yaml',
    configSnippet: `name: Batman forward factor
underlying: SPX
roots: [SPX, SPXW]

legs:
  - {name: k1, right: call, dte: 300, delta: 57, qty: -1}
  - {name: k3, right: call, dte: 300, delta: 8,  qty: -1, expiry_same_as: k1}
  - {name: k2, right: call, dte: 650, delta: 32, qty: +2}

custom_params:
  FF2: "((IV_k1+IV_k3)/2/((IV_k2^2*DTE_k2/365-IV_k1*IV_k3*DTE_k1/365)/(DTE_k2/365-DTE_k1/365))^0.5)-1"

selection:
  require_bid: true
  max_spread_pct: 10
  delta_tolerance: 5

execution:
  fill: mid_slippage
  slippage: 0.25
  commission_per_contract: 1.25`,
    command: 'python -m dnbt run examples/batman_forward_factor.yaml',
    outputLines: [
      { text: '[dnbt] Loading Parquet cache + external VIX/SDEX series...', tone: 'muted' },
      { text: '[dnbt] Units check OK: delta_ratio=1.00, theta_ratio=0.99, vega_ratio=1.00', tone: 'cyan' },
      { text: '[dnbt] Quote guards active: require_bid=True, max_spread_pct=10%, min_iv=1.0', tone: 'muted' },
      { text: '[dnbt] Simulating daily event loop (fill=mid_slippage, slippage=0.25)...', tone: 'muted' },
      { text: '------------------------------------------------------------------', tone: 'muted' },
      { text: 'SYNTHETIC DEMO OUTPUT (ILLUSTRATIVE FORMAT)', tone: 'amber' },
      { text: '  Status        : COMPLETED  |  Output: results/batman_ff/01_run/', tone: 'green' },
      { text: '  Artifacts     : report.html, cumulative_pnl.png, trades.csv, summary.json', tone: 'muted' },
      { text: '  Exit Triggers : profit_target(0.25x), days_before_expiry(15d), FF2 < 0.10', tone: 'cyan' },
    ],
  },
  {
    id: 'parity',
    badge: '02',
    label: 'Parity Contract',
    configTitle: 'tests/test_parity.py // Golden Replay',
    configSnippet: `# Replays a captured SPX chain snapshot through the live scanner
# and verifies exact 1:1 structure parity against dnbt selection.

def test_scanner_matches_dnbt_selection():
    snapshot = load_chain("tests/data/parity_snapshot.csv")
    expected = load_json("tests/data/parity_expected.json")

    candidates = build_and_filter_batman(
        chain=snapshot,
        config=load_config("Concurrent_Configs/Backtest_Aligned.json"),
    )

    assert structure_keys(candidates) == expected["structures"]
    assert all(round(c.net_delta, 6) == e["net_delta"]
               for c, e in zip(candidates, expected["rows"]))`,
    command: 'python -m pytest -q tests/test_parity.py tests/test_quality_guards.py',
    outputLines: [
      { text: 'collecting ... collected 24 items', tone: 'muted' },
      { text: 'tests/test_parity.py ............                                [ 50%]', tone: 'green' },
      { text: 'tests/test_quality_guards.py ............                        [100%]', tone: 'green' },
      { text: '------------------------------------------------------------------', tone: 'muted' },
      { text: '✓ Identical K1/K2/K3 strike & expiry selection across dnbt & scanner', tone: 'green' },
      { text: '✓ Deterministic 6-decimal net Greek boundary rounding verified', tone: 'cyan' },
      { text: '✓ Quote guards (two-sided, max_spread_pct, quote_span_seconds) passed', tone: 'cyan' },
      { text: '24 passed in 1.42s', tone: 'green' },
    ],
  },
  {
    id: 'scanner',
    badge: '03',
    label: 'Live IBKR Scan & Monitor',
    configTitle: 'Concurrent_Configs/Backtest_Aligned.json',
    configSnippet: `{
  "ticker": "SPX",
  "trading_class": "SPXW",
  "dte1_range": [210, 390],
  "dte2_range": [380, 830],
  "k1_delta_range": [54, 60],
  "k2_delta_range": [28, 36],
  "k3_delta_range": [6, 12],
  "strike_probe_stride": 8,
  "require_two_sided": true,
  "max_spread_pct": 10,
  "scoring_mode": "absolute",
  "html_report": true,
  "exit": {
    "profit_target": {"type": "entry_price_multiple", "value": 0.25},
    "days_before_expiry": 15
  }
}`,
    command: 'python src/main.py --config Concurrent_Configs/Backtest_Aligned.json --monitor positions.json',
    outputLines: [
      { text: '[IB client 3] Connected to IB Gateway 127.0.0.1:4001 (MDT=1)', tone: 'cyan' },
      { text: '[IB client 3] Stride probing SPX/SPXW chains (line budget: 80 concurrent)...', tone: 'muted' },
      { text: '[IB client 3] Scoring mode: absolute (cross-session anchored bands)', tone: 'muted' },
      { text: '[IB client 3] Wrote output/SPX_batman_scan_results.html + .csv + .status.json', tone: 'green' },
      { text: '------------------------------------------------------------------', tone: 'muted' },
      { text: 'MONITOR // OPEN POSITIONS (SYNTHETIC ILLUSTRATION)', tone: 'amber' },
      { text: '  SPX-01  -1 5950C / +2 6450C / -1 6900C  |  FF2: 0.24  |  ACTION: HOLD', tone: 'green' },
      { text: '  SPX-02  -1 5875C / +2 6375C / -1 6825C  |  PnL: +26%  |  ACTION: EXIT (profit_target)', tone: 'amber' },
    ],
  },
];

export function TerminalPipeline() {
  const [activeId, setActiveId] = useState<string>(TABS[0].id);
  const current = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section id="pipeline" className="border-b border-[#1B2634] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              04 // Terminal Workflow Preview
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Declarative configs in, verifiable execution out.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`inline-flex items-center gap-2 rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                      : 'border-[#1B2634] bg-[#0B1117] text-slate-400 hover:border-[#2C3E52] hover:text-slate-200'
                  }`}
                >
                  <span className="text-[10px] opacity-70">{tab.badge}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {/* Config panel */}
          <div className="panel-surface flex flex-col overflow-hidden rounded-xl lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#1B2634] bg-[#080D13] px-4 py-2.5 font-mono text-xs">
              <span className="text-slate-300">{current.configTitle}</span>
              <span className="text-[10px] text-slate-500">CONFIG / SPEC</span>
            </div>
            <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-300">
              <code>{current.configSnippet}</code>
            </pre>
          </div>

          {/* CLI output panel */}
          <div className="panel-surface flex flex-col overflow-hidden rounded-xl lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#1B2634] bg-[#080D13] px-4 py-2.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                <span>terminal // pwsh</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400">
                <Check className="h-3 w-3" /> EXIT 0
              </span>
            </div>
            <div className="flex-1 space-y-2 overflow-x-auto bg-[#05080C] p-4 font-mono text-xs leading-relaxed">
              <div className="text-slate-100">
                <span className="text-emerald-400">$</span> {current.command}
              </div>
              <div className="pt-2 space-y-1.5">
                {current.outputLines.map((line, i) => {
                  const toneClass =
                    line.tone === 'green'
                      ? 'text-emerald-400'
                      : line.tone === 'amber'
                        ? 'text-amber-300'
                        : line.tone === 'cyan'
                          ? 'text-sky-300'
                          : 'text-slate-400';
                  return (
                    <div key={i} className={`${toneClass} whitespace-pre`}>
                      {line.text}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
