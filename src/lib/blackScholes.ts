export interface BSResult {
  price: number;
  /** Delta in x100 convention (e.g., 55.0 = 0.55 delta) */
  delta100: number;
  /** Daily theta per share (negative for long options) */
  thetaPerShare: number;
  gamma: number;
  vega: number;
}

export interface BatmanParams {
  spot: number;
  dte1: number;
  dte2: number;
  ivK1: number; // percent, e.g. 21.5
  ivK2: number; // percent, e.g. 17.0
  ivK3: number; // percent, e.g. 14.5
  k1TargetDelta: number; // x100, e.g. 57
  k2TargetDelta: number; // x100, e.g. 32
  k3TargetDelta: number; // x100, e.g. 10
  rate: number; // decimal, e.g. 0.045
  divYield: number; // decimal, e.g. 0.015
}

export interface LegSummary {
  name: 'K1' | 'K2' | 'K3';
  qty: number;
  dte: number;
  strike: number;
  ivPct: number;
  price: number;
  delta100: number;
  thetaPerShare: number;
}

export interface PayoffPoint {
  spot: number;
  pnlContract: number;
}

export interface GateCheck {
  label: string;
  rule: string;
  valueText: string;
  passed: boolean;
}

export interface BatmanEvaluation {
  legs: [LegSummary, LegSummary, LegSummary];
  creditPerShare: number;
  creditContract: number;
  netDelta100: number;
  netThetaContract: number;
  ff2: number | null;
  ff3: number | null;
  ivRatioK1K2: number;
  maxProfitContract: number;
  minValleyContract: number;
  leftWingContract: number;
  payoffCurve: PayoffPoint[];
  gates: GateCheck[];
  allGatesPassed: boolean;
}

const INV_SQRT_2PI = 1 / Math.sqrt(2 * Math.PI);

function normPdf(x: number): number {
  return INV_SQRT_2PI * Math.exp(-0.5 * x * x);
}

/** Abramowitz & Stegun 7.1.26 approximation for standard normal CDF */
function normCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const absX = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * absX);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-absX * absX);
  return 0.5 * (1 + sign * erf);
}

export function bsCall(
  S: number,
  K: number,
  T: number,
  r: number,
  q: number,
  sigma: number
): BSResult {
  if (T <= 1e-6 || sigma <= 1e-6) {
    const intrinsic = Math.max(S - K, 0);
    return {
      price: intrinsic,
      delta100: S > K ? 100 : 0,
      thetaPerShare: 0,
      gamma: 0,
      vega: 0,
    };
  }

  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;
  const discQ = Math.exp(-q * T);
  const discR = Math.exp(-r * T);

  const nd1 = normCdf(d1);
  const nd2 = normCdf(d2);
  const pdfD1 = normPdf(d1);

  const price = S * discQ * nd1 - K * discR * nd2;
  const delta = discQ * nd1;
  const gamma = (discQ * pdfD1) / (S * sigma * sqrtT);
  const thetaAnnual =
    -(S * discQ * pdfD1 * sigma) / (2 * sqrtT) -
    r * K * discR * nd2 +
    q * S * discQ * nd1;
  const vega = (S * discQ * pdfD1 * sqrtT) / 100;

  return {
    price,
    delta100: delta * 100,
    thetaPerShare: thetaAnnual / 365,
    gamma,
    vega,
  };
}

/** Find a strike rounded to nearest 25 points (SPX convention) matching target call delta (x100) */
function solveStrikeForDelta(
  S: number,
  targetDelta100: number,
  T: number,
  r: number,
  q: number,
  sigma: number
): number {
  let lo = S * 0.55;
  let hi = S * 1.95;

  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi);
    const d = bsCall(S, mid, T, r, q, sigma).delta100;
    if (d > targetDelta100) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  const raw = 0.5 * (lo + hi);
  return Math.round(raw / 25) * 25;
}

/** Forward Factor FF2 & FF3 matching dnbt/examples/batman_forward_factor.yaml */
export function computeForwardFactors(
  ivK1: number,
  ivK2: number,
  ivK3: number,
  dte1: number,
  dte2: number
): { ff2: number | null; ff3: number | null } {
  const t1 = dte1 / 365;
  const t2 = dte2 / 365;
  const dt = t2 - t1;
  if (dt <= 0) return { ff2: null, ff3: null };

  const avgFront = (ivK1 + ivK3) / 2;

  const var2 = (ivK2 * ivK2 * t2 - ivK1 * ivK3 * t1) / dt;
  const ff2 = var2 > 0 ? avgFront / Math.sqrt(var2) - 1 : null;

  const var3 = (ivK2 * ivK2 * t2 - 0.5 * (ivK1 * ivK1 + ivK3 * ivK3) * t1) / dt;
  const ff3 = var3 > 0 ? avgFront / Math.sqrt(var3) - 1 : null;

  return { ff2, ff3 };
}

export function evaluateBatmanStructure(params: BatmanParams): BatmanEvaluation {
  const {
    spot,
    dte1,
    dte2,
    ivK1,
    ivK2,
    ivK3,
    k1TargetDelta,
    k2TargetDelta,
    k3TargetDelta,
    rate,
    divYield,
  } = params;

  const t1 = dte1 / 365;
  const t2 = dte2 / 365;
  const tRem = Math.max((dte2 - dte1) / 365, 1 / 365);

  const s1 = ivK1 / 100;
  const s2 = ivK2 / 100;
  const s3 = ivK3 / 100;

  const k1Strike = solveStrikeForDelta(spot, k1TargetDelta, t1, rate, divYield, s1);
  const k2Strike = Math.max(
    k1Strike + 50,
    solveStrikeForDelta(spot, k2TargetDelta, t2, rate, divYield, s2)
  );
  const k3Strike = Math.max(
    k2Strike + 50,
    solveStrikeForDelta(spot, k3TargetDelta, t1, rate, divYield, s3)
  );

  const g1 = bsCall(spot, k1Strike, t1, rate, divYield, s1);
  const g2 = bsCall(spot, k2Strike, t2, rate, divYield, s2);
  const g3 = bsCall(spot, k3Strike, t1, rate, divYield, s3);

  const legs: [LegSummary, LegSummary, LegSummary] = [
    {
      name: 'K1',
      qty: -1,
      dte: dte1,
      strike: k1Strike,
      ivPct: ivK1,
      price: g1.price,
      delta100: g1.delta100,
      thetaPerShare: g1.thetaPerShare,
    },
    {
      name: 'K2',
      qty: 2,
      dte: dte2,
      strike: k2Strike,
      ivPct: ivK2,
      price: g2.price,
      delta100: g2.delta100,
      thetaPerShare: g2.thetaPerShare,
    },
    {
      name: 'K3',
      qty: -1,
      dte: dte1,
      strike: k3Strike,
      ivPct: ivK3,
      price: g3.price,
      delta100: g3.delta100,
      thetaPerShare: g3.thetaPerShare,
    },
  ];

  // Net entry credit per share: short K1 + short K3 - long 2*K2
  const creditPerShare = g1.price + g3.price - 2 * g2.price;
  const creditContract = creditPerShare * 100;

  const netDelta100 = -g1.delta100 + 2 * g2.delta100 - g3.delta100;
  const netThetaPerShare = -g1.thetaPerShare + 2 * g2.thetaPerShare - g3.thetaPerShare;
  const netThetaContract = netThetaPerShare * 100;

  const { ff2, ff3 } = computeForwardFactors(ivK1, ivK2, ivK3, dte1, dte2);
  const ivRatioK1K2 = ivK1 / ivK2;

  // Payoff at front expiry (T1): K1 & K3 settle to intrinsic, 2x K2 repriced via BS with T2-T1 remaining
  const minSpot = Math.round((spot * 0.78) / 25) * 25;
  const maxSpot = Math.round((Math.max(spot * 1.32, k3Strike * 1.12)) / 25) * 25;
  const steps = 120;
  const payoffCurve: PayoffPoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const sT = minSpot + ((maxSpot - minSpot) * i) / steps;
    const k1Payoff = -Math.max(sT - k1Strike, 0);
    const k3Payoff = -Math.max(sT - k3Strike, 0);
    const k2Value = 2 * bsCall(sT, k2Strike, tRem, rate, divYield, s2).price;
    const pnlShare = creditPerShare + k1Payoff + k3Payoff + k2Value;
    payoffCurve.push({
      spot: sT,
      pnlContract: pnlShare * 100,
    });
  }

  let maxProfitContract = -Infinity;
  let minValleyContract = Infinity;
  for (const pt of payoffCurve) {
    if (pt.pnlContract > maxProfitContract) maxProfitContract = pt.pnlContract;
    if (pt.spot >= k1Strike && pt.spot <= k3Strike && pt.pnlContract < minValleyContract) {
      minValleyContract = pt.pnlContract;
    }
  }
  if (!Number.isFinite(minValleyContract)) {
    minValleyContract = payoffCurve[Math.floor(payoffCurve.length / 2)].pnlContract;
  }

  const leftWingContract = payoffCurve[0].pnlContract;

  const gates: GateCheck[] = [
    {
      label: 'Forward Factor (FF2)',
      rule: '> 0.20',
      valueText: ff2 !== null ? `${(ff2 * 100).toFixed(1)}%` : 'UNDEF',
      passed: ff2 !== null && ff2 > 0.2,
    },
    {
      label: 'Net Position Delta',
      rule: '∈ [-4, +4]',
      valueText: `${netDelta100 >= 0 ? '+' : ''}${netDelta100.toFixed(1)} Δ`,
      passed: Math.abs(netDelta100) <= 4,
    },
    {
      label: 'Expiry Gap (DTE2 − DTE1)',
      rule: '≥ 30d',
      valueText: `${dte2 - dte1}d`,
      passed: dte2 - dte1 >= 30,
    },
    {
      label: 'Entry Structure Credit',
      rule: '> $0',
      valueText: `${creditContract >= 0 ? '+' : '-'}$${Math.abs(creditContract).toFixed(0)}`,
      passed: creditContract > 0,
    },
  ];

  return {
    legs,
    creditPerShare,
    creditContract,
    netDelta100,
    netThetaContract,
    ff2,
    ff3,
    ivRatioK1K2,
    maxProfitContract,
    minValleyContract,
    leftWingContract,
    payoffCurve,
    gates,
    allGatesPassed: gates.every((g) => g.passed),
  };
}
