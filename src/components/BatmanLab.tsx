import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, SlidersHorizontal, XCircle } from 'lucide-react';
import { type BatmanParams, evaluateBatmanStructure } from '../lib/blackScholes';

interface Preset {
  name: string;
  tag: string;
  params: BatmanParams;
}

const PRESETS: Preset[] = [
  {
    name: 'Rich Forward Factor',
    tag: 'QUALIFIED',
    params: {
      spot: 6000,
      dte1: 240,
      dte2: 330,
      ivK1: 22.8,
      ivK2: 17.6,
      ivK3: 15.8,
      k1TargetDelta: 57,
      k2TargetDelta: 33,
      k3TargetDelta: 10,
      rate: 0.045,
      divYield: 0.015,
    },
  },
  {
    name: 'Deep LEAPS Skew',
    tag: 'QUALIFIED · WIDE',
    params: {
      spot: 6000,
      dte1: 300,
      dte2: 540,
      ivK1: 22.8,
      ivK2: 16.8,
      ivK3: 15.6,
      k1TargetDelta: 56,
      k2TargetDelta: 32,
      k3TargetDelta: 9,
      rate: 0.045,
      divYield: 0.015,
    },
  },
  {
    name: 'Flat Term Structure',
    tag: 'FILTERED',
    params: {
      spot: 6000,
      dte1: 240,
      dte2: 390,
      ivK1: 17.2,
      ivK2: 17.8,
      ivK3: 15.4,
      k1TargetDelta: 57,
      k2TargetDelta: 32,
      k3TargetDelta: 10,
      rate: 0.045,
      divYield: 0.015,
    },
  },
];

function formatDollar(value: number): string {
  const abs = Math.abs(value).toLocaleString('en-US', {
    maximumFractionDigits: 0,
  });
  return `${value >= 0 ? '+' : '-'}$${abs}`;
}

export function BatmanLab() {
  const [params, setParams] = useState<BatmanParams>(PRESETS[0].params);
  const [activePreset, setActivePreset] = useState<string>(PRESETS[0].name);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const evaluation = useMemo(() => evaluateBatmanStructure(params), [params]);

  const updateParam = <K extends keyof BatmanParams>(key: K, value: BatmanParams[K]) => {
    setActivePreset('Custom');
    setParams((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'dte1' && next.dte2 < (value as number) + 30) {
        next.dte2 = (value as number) + 30;
      }
      if (key === 'dte2' && (value as number) < next.dte1 + 30) {
        next.dte1 = Math.max(120, (value as number) - 30);
      }
      return next;
    });
  };

  // Chart geometry
  const W = 720;
  const H = 300;
  const pad = { top: 24, right: 24, bottom: 38, left: 64 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const { payoffCurve, legs } = evaluation;
  const minS = payoffCurve[0].spot;
  const maxS = payoffCurve[payoffCurve.length - 1].spot;

  const rawMinY = Math.min(...payoffCurve.map((p) => p.pnlContract), -1500);
  const rawMaxY = Math.max(...payoffCurve.map((p) => p.pnlContract), 2500);
  const ySpan = Math.max(rawMaxY - rawMinY, 1000);
  const minY = rawMinY - ySpan * 0.12;
  const maxY = rawMaxY + ySpan * 0.14;

  const xOf = (s: number) => pad.left + ((s - minS) / (maxS - minS)) * plotW;
  const yOf = (y: number) => pad.top + ((maxY - y) / (maxY - minY)) * plotH;
  const zeroY = Math.min(Math.max(yOf(0), pad.top), pad.top + plotH);

  const linePath = payoffCurve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xOf(pt.spot).toFixed(1)} ${yOf(pt.pnlContract).toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${xOf(maxS).toFixed(1)} ${zeroY.toFixed(1)} L ${xOf(minS).toFixed(1)} ${zeroY.toFixed(1)} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => minY + (maxY - minY) * t);
  const hoveredPoint = hoverIdx !== null ? payoffCurve[hoverIdx] : null;

  const handlePointerMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    const clamped = Math.min(Math.max(relX, pad.left), pad.left + plotW);
    const ratio = (clamped - pad.left) / plotW;
    const idx = Math.round(ratio * (payoffCurve.length - 1));
    setHoverIdx(idx);
  };

  return (
    <section id="lab" className="border-b border-[#1B2634] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              03 // Interactive Research Sandbox
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Batman Payoff &amp; Forward-Factor Explorer
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span>SYNTHETIC BLACK-SCHOLES MODEL · ILLUSTRATIVE ONLY</span>
          </div>
        </div>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-400">
          Adjust the implied volatility surface and expiry gap below to inspect how the 3-leg
          diagonal call structure (<span className="font-mono text-slate-200">-1 K1</span>,{' '}
          <span className="font-mono text-slate-200">+2 K2</span>,{' '}
          <span className="font-mono text-slate-200">-1 K3</span>) responds in Black-Scholes
          pricing, forward volatility (<span className="font-mono text-slate-200">FF2</span>), and
          its signature twin-peak payoff at front expiry.
        </p>

        {/* Preset bar */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Presets:
          </span>
          {PRESETS.map((preset) => {
            const isActive = activePreset === preset.name;
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  setParams(preset.params);
                  setActivePreset(preset.name);
                }}
                className={`inline-flex items-center gap-2 rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                    : 'border-[#1B2634] bg-[#0B1117] text-slate-300 hover:border-[#2C3E52] hover:text-slate-100'
                }`}
              >
                <span>{preset.name}</span>
                <span className="rounded bg-[#06090D] px-1.5 py-0.5 text-[10px] text-slate-400">
                  {preset.tag}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setParams(PRESETS[0].params);
              setActivePreset(PRESETS[0].name);
            }}
            className="ml-auto inline-flex items-center gap-1.5 rounded border border-[#1B2634] bg-[#0B1117] px-2.5 py-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-200"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="panel-surface flex flex-col justify-between rounded-xl p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-[#1B2634] pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-200">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-400" />
                  <span>SURFACE &amp; DTE INPUTS</span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">SPX SPOT 6,000</span>
              </div>

              <div className="mt-5 space-y-4 font-mono">
                <SliderControl
                  label="IV K1 (Front Lower)"
                  value={`${params.ivK1.toFixed(1)}%`}
                  min={12}
                  max={32}
                  step={0.2}
                  numValue={params.ivK1}
                  onChange={(v) => updateParam('ivK1', v)}
                />
                <SliderControl
                  label="IV K2 (Back Long 2×)"
                  value={`${params.ivK2.toFixed(1)}%`}
                  min={12}
                  max={30}
                  step={0.2}
                  numValue={params.ivK2}
                  onChange={(v) => updateParam('ivK2', v)}
                />
                <SliderControl
                  label="IV K3 (Front Upper)"
                  value={`${params.ivK3.toFixed(1)}%`}
                  min={10}
                  max={28}
                  step={0.2}
                  numValue={params.ivK3}
                  onChange={(v) => updateParam('ivK3', v)}
                />
                <div className="border-t border-[#16202C] pt-4" />
                <SliderControl
                  label="Front Expiry (DTE1)"
                  value={`${params.dte1} d`}
                  min={150}
                  max={390}
                  step={10}
                  numValue={params.dte1}
                  onChange={(v) => updateParam('dte1', v)}
                />
                <SliderControl
                  label="Back Expiry (DTE2)"
                  value={`${params.dte2} d`}
                  min={210}
                  max={720}
                  step={10}
                  numValue={params.dte2}
                  onChange={(v) => updateParam('dte2', v)}
                />
              </div>
            </div>

            {/* Signal Gate Evaluation */}
            <div className="mt-6 rounded-lg border border-[#1B2634] bg-[#070B10] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Parity Signal Gate
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                    evaluation.allGatesPassed
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/15 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {evaluation.allGatesPassed ? (
                    <>
                      <CheckCircle2 className="h-3 w-3" /> QUALIFIED
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3 w-3" /> FILTERED
                    </>
                  )}
                </span>
              </div>

              <div className="mt-3 space-y-2 font-mono text-xs">
                {evaluation.gates.map((gate) => (
                  <div key={gate.label} className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">
                      {gate.label}{' '}
                      <span className="text-[10px] text-slate-600">({gate.rule})</span>
                    </span>
                    <span
                      className={`tabular-nums font-medium ${
                        gate.passed ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {gate.valueText}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chart & Legs Column */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* Top KPI Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <KpiTile
                label="FORWARD FACTOR (FF2)"
                value={evaluation.ff2 !== null ? `${(evaluation.ff2 * 100).toFixed(1)}%` : 'UNDEF'}
                sub={`FF3: ${evaluation.ff3 !== null ? `${(evaluation.ff3 * 100).toFixed(1)}%` : '—'}`}
                tone={evaluation.ff2 !== null && evaluation.ff2 > 0.2 ? 'emerald' : 'amber'}
              />
              <KpiTile
                label="ENTRY CREDIT"
                value={formatDollar(evaluation.creditContract)}
                sub={`${evaluation.creditPerShare >= 0 ? '+' : ''}${evaluation.creditPerShare.toFixed(2)} pts/sh`}
                tone={evaluation.creditContract > 0 ? 'emerald' : 'rose'}
              />
              <KpiTile
                label="NET DELTA (×100)"
                value={`${evaluation.netDelta100 >= 0 ? '+' : ''}${evaluation.netDelta100.toFixed(1)} Δ`}
                sub={`Theta: ${formatDollar(evaluation.netThetaContract)}/d`}
                tone={Math.abs(evaluation.netDelta100) <= 4 ? 'neutral' : 'amber'}
              />
              <KpiTile
                label="PEAK EAR P&L @ T1"
                value={formatDollar(evaluation.maxProfitContract)}
                sub={`Valley: ${formatDollar(evaluation.minValleyContract)}`}
                tone="emerald"
              />
            </div>

            {/* Interactive SVG Payoff Chart */}
            <div className="panel-surface rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-xs">
                <span className="font-semibold text-slate-200">
                  PAYOFF PROFILE AT FRONT EXPIRY (T1 = {params.dte1} DTE)
                </span>
                {hoveredPoint ? (
                  <span className="tabular-nums text-emerald-300">
                    SPOT {hoveredPoint.spot.toFixed(0)} →{' '}
                    <span
                      className={
                        hoveredPoint.pnlContract >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }
                    >
                      {formatDollar(hoveredPoint.pnlContract)}
                    </span>{' '}
                    / contract
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500">
                    Hover chart to inspect P&amp;L at any SPX level
                  </span>
                )}
              </div>

              <div className="relative w-full overflow-hidden rounded-lg border border-[#16202C] bg-[#070B10]">
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="h-auto w-full select-none"
                  onMouseMove={handlePointerMove}
                  onMouseLeave={() => setHoverIdx(null)}
                  role="img"
                  aria-label="Synthetic Batman options payoff chart at front expiry"
                >
                  <defs>
                    <clipPath id="profit-clip">
                      <rect x={pad.left} y={pad.top} width={plotW} height={Math.max(0, zeroY - pad.top)} />
                    </clipPath>
                    <clipPath id="loss-clip">
                      <rect
                        x={pad.left}
                        y={zeroY}
                        width={plotW}
                        height={Math.max(0, pad.top + plotH - zeroY)}
                      />
                    </clipPath>
                    <linearGradient id="profit-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.03" />
                    </linearGradient>
                    <linearGradient id="loss-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.28" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid + Y Axis Labels */}
                  {yTicks.map((val, i) => {
                    const y = yOf(val);
                    return (
                      <g key={i}>
                        <line
                          x1={pad.left}
                          x2={pad.left + plotW}
                          y1={y}
                          y2={y}
                          stroke="#16202C"
                          strokeWidth="1"
                        />
                        <text
                          x={pad.left - 8}
                          y={y + 3.5}
                          textAnchor="end"
                          fill="#64748B"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {val >= 0 ? `+$${Math.round(val)}` : `-$${Math.abs(Math.round(val))}`}
                        </text>
                      </g>
                    );
                  })}

                  {/* Zero P&L baseline */}
                  <line
                    x1={pad.left}
                    x2={pad.left + plotW}
                    y1={zeroY}
                    y2={zeroY}
                    stroke="#334155"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />

                  {/* Profit & Loss shaded regions */}
                  <path d={areaPath} fill="url(#profit-fill)" clipPath="url(#profit-clip)" />
                  <path d={areaPath} fill="url(#loss-fill)" clipPath="url(#loss-clip)" />

                  {/* Spot & Leg vertical markers */}
                  {[
                    { label: 'SPOT', strike: params.spot, color: '#38BDF8' },
                    { label: `K1 ${legs[0].strike}`, strike: legs[0].strike, color: '#F59E0B' },
                    { label: `K2 ${legs[1].strike}`, strike: legs[1].strike, color: '#10B981' },
                    { label: `K3 ${legs[2].strike}`, strike: legs[2].strike, color: '#F59E0B' },
                  ].map((m) => {
                    const mx = xOf(m.strike);
                    if (mx < pad.left || mx > pad.left + plotW) return null;
                    return (
                      <g key={m.label}>
                        <line
                          x1={mx}
                          x2={mx}
                          y1={pad.top}
                          y2={pad.top + plotH}
                          stroke={m.color}
                          strokeOpacity="0.45"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <text
                          x={mx}
                          y={H - 12}
                          textAnchor="middle"
                          fill={m.color}
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {m.label}
                        </text>
                      </g>
                    );
                  })}

                  {/* Main Payoff Curve */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="2.25"
                    strokeLinejoin="round"
                  />

                  {/* Interactive hover crosshair */}
                  {hoveredPoint && (
                    <g>
                      <line
                        x1={xOf(hoveredPoint.spot)}
                        x2={xOf(hoveredPoint.spot)}
                        y1={pad.top}
                        y2={pad.top + plotH}
                        stroke="#94A3B8"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      <circle
                        cx={xOf(hoveredPoint.spot)}
                        cy={yOf(hoveredPoint.pnlContract)}
                        r="4.5"
                        fill={hoveredPoint.pnlContract >= 0 ? '#10B981' : '#F43F5E'}
                        stroke="#06090D"
                        strokeWidth="2"
                      />
                    </g>
                  )}
                </svg>
              </div>
            </div>

            {/* Synthetic 3-Leg Table */}
            <div className="panel-surface overflow-x-auto rounded-xl">
              <table className="w-full text-left font-mono text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[#1B2634] text-[11px] text-slate-500">
                    <th className="px-4 py-2.5 font-medium">LEG</th>
                    <th className="px-4 py-2.5 font-medium">POS</th>
                    <th className="px-4 py-2.5 font-medium">STRIKE</th>
                    <th className="px-4 py-2.5 font-medium">DTE</th>
                    <th className="px-4 py-2.5 font-medium">IV</th>
                    <th className="px-4 py-2.5 font-medium">BS MID</th>
                    <th className="px-4 py-2.5 font-medium">DELTA</th>
                    <th className="px-4 py-2.5 font-medium">THETA/SH</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141D28]">
                  {legs.map((leg) => (
                    <tr key={leg.name} className="hover:bg-[#0F1721]">
                      <td className="px-4 py-2.5 font-semibold text-slate-100">{leg.name}</td>
                      <td
                        className={`px-4 py-2.5 font-semibold ${
                          leg.qty > 0 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {leg.qty > 0 ? `+${leg.qty}× CALL` : `${leg.qty}× CALL`}
                      </td>
                      <td className="px-4 py-2.5 text-slate-200">{leg.strike}C</td>
                      <td className="px-4 py-2.5 text-slate-300">{leg.dte}d</td>
                      <td className="px-4 py-2.5 text-slate-300">{leg.ivPct.toFixed(1)}%</td>
                      <td className="px-4 py-2.5 text-slate-200">${leg.price.toFixed(2)}</td>
                      <td className="px-4 py-2.5 text-slate-300">{leg.delta100.toFixed(1)}</td>
                      <td className="px-4 py-2.5 text-slate-400">{leg.thetaPerShare.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  numValue,
  onChange,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  numValue: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="tabular-nums font-semibold text-slate-100">{value}</span>
      </div>
      <input
        type="range"
        className="quant-slider"
        min={min}
        max={max}
        step={step}
        value={numValue}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}

function KpiTile({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: 'emerald' | 'amber' | 'rose' | 'neutral';
}) {
  const valueClass =
    tone === 'emerald'
      ? 'text-emerald-400'
      : tone === 'amber'
        ? 'text-amber-300'
        : tone === 'rose'
          ? 'text-rose-400'
          : 'text-slate-100';

  return (
    <div className="panel-surface rounded-lg px-3.5 py-3 font-mono">
      <div className="text-[10px] tracking-wider text-slate-500">{label}</div>
      <div className={`mt-1 text-lg font-semibold tabular-nums ${valueClass}`}>{value}</div>
      <div className="mt-0.5 text-[11px] tabular-nums text-slate-500">{sub}</div>
    </div>
  );
}
