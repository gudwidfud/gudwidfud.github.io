window.LS_DATA = window.LS_DATA || {};

(function () {
  function randChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function round2(v) {
    return Math.round(v * 100) / 100;
  }
  function round3(v) {
    return Math.round(v * 1000) / 1000;
  }

  window.LS_DATA.practiceProblems = [
    // =========================================================================
    // 1. AS/RM (HBW) CYCLE TIME (w = 1)
    // =========================================================================
    {
      id: "asrm-w1",
      title: "AS/RM (HBW) Cycle Time & Throughput (w = 1)",
      chapter: 4,
      points: "30–32 pts",
      priority: "high",
      examRef: "WiSe 2025 T6 · SoSe 2024 T2 · WiSe 2023/24 T1",
      presets: [
        {
          label: "WiSe 2025 Exam (30 pts)",
          params: { nx: 80, lb: 0.60, nz: 48, hb: 0.50, vx: 6.0, ax: 2.0, az: 3.0, ty: 4.5 }
        },
        {
          label: "SoSe 2024 Exam (32 pts)",
          params: { nx: 25, lb: 2.85, nz: 29, hb: 1.25, vx: 3.0, ax: 0.75, az: 1.0, ty: 10.5 }
        },
        {
          label: "WiSe 2023/24 Exam (32 pts)",
          params: { nx: 25, lb: 2.85, nz: 12, hb: 2.00, vx: 4.0, ax: 0.5, az: 1.5, ty: 8.5 }
        }
      ],
      generateRandom() {
        const isMini = Math.random() < 0.5;
        if (isMini) {
          return {
            nx: randChoice([60, 70, 80, 90, 100]),
            lb: randChoice([0.50, 0.60, 0.65]),
            nz: randChoice([30, 36, 40, 44, 48]),
            hb: randChoice([0.45, 0.50, 0.55]),
            vx: randChoice([4.5, 5.0, 5.5, 6.0]),
            ax: randChoice([1.5, 2.0, 2.5]),
            az: randChoice([2.0, 2.5, 3.0]),
            ty: randChoice([3.5, 4.0, 4.5, 5.0])
          };
        }
        return {
          nx: randChoice([20, 24, 25, 28, 30]),
          lb: randChoice([2.80, 2.85, 2.90]),
          nz: randChoice([12, 14, 16, 18, 20]),
          hb: randChoice([1.50, 1.80, 2.00]),
          vx: randChoice([3.0, 3.5, 4.0, 4.5]),
          ax: randChoice([0.5, 0.6, 0.75, 1.0]),
          az: randChoice([1.0, 1.2, 1.5]),
          ty: randChoice([8.0, 8.5, 9.5, 10.5])
        };
      },
      build(p) {
        const H = p.nz * p.hb;
        const L = p.nx * p.lb;
        const vz = p.vx * (H / L);
        const accel = 0.5 * (p.vx / p.ax + vz / p.az);
        const Etl = accel + (2 / 3) * (L / p.vx);
        const Ees = 2 * p.ty + 2 * Etl;
        const Qes = 3600 / Ees;
        const Etpp = accel + (14 / 30) * (L / p.vx);
        const Eds = 4 * p.ty + 2 * Etl + Etpp;
        const Qds = (2 * 3600) / Eds;
        const gain = ((Qds - Qes) / Qes) * 100;

        return {
          prompt: "Calculate the performance of a high-bay warehouse with an automatic storage and retrieval machine (AS/RM) operating in a rack wall with parameter w = 1 (neglect approach dimensions).",
          givenTable: [
            ["Horizontal compartments / bays (n_x)", `${p.nx}`],
            ["Length per bay/compartment (l_bay)", `${p.lb.toFixed(2)} m`],
            ["Vertical compartments / levels (n_z)", `${p.nz}`],
            ["Height per compartment (h_bay)", `${p.hb.toFixed(2)} m`],
            ["Max. horizontal velocity (v_x)", `${p.vx.toFixed(2)} m/s`],
            ["Horizontal acceleration (a_x)", `${p.ax.toFixed(2)} m/s²`],
            ["Vertical acceleration (a_z)", `${p.az.toFixed(2)} m/s²`],
            ["Load transfer duration (t_y)", `${p.ty.toFixed(2)} s`],
            ["Rack wall parameter (w)", "1"]
          ],
          steps: [
            { label: "Rack height H", unit: "m", expected: H, hint: "H = n_z · h_bay" },
            { label: "Rack length L", unit: "m", expected: L, hint: "L = n_x · l_bay" },
            { label: "Max. vertical velocity v_z", unit: "m/s", expected: vz, hint: "From w = (v_x / v_z)·(H / L) = 1  ⇒  v_z = v_x · (H / L)" },
            { label: "Mean I/O ↔ slot travel time E(t_l)", unit: "s", expected: Etl, hint: "E(t_l) = ½·(v_x/a_x + v_z/a_z) + (2/3)·(L/v_x)" },
            { label: "Single command cycle throughput Θ_ES", unit: "LU/h", expected: Qes, hint: "E_ES = 2·t_y + 2·E(t_l), then Θ_ES = 3600 / E_ES" },
            { label: "Dual command cycle throughput Θ_DS", unit: "LU/h", expected: Qds, hint: "E(t_PP') uses 14/30; E_DS = 4·t_y + 2·E(t_l) + E(t_PP'); remember Θ_DS = 2 · 3600 / E_DS!" },
            { label: "Relative throughput gain (Dual vs. Single)", unit: "%", expected: gain, hint: "((Θ_DS − Θ_ES) / Θ_ES) × 100%" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Dimensions:</strong> <code>H = ${p.nz} × ${p.hb} = <strong>${round2(H)} m</strong></code> · <code>L = ${p.nx} × ${p.lb} = <strong>${round2(L)} m</strong></code></li>
              <li><strong>Max. vertical velocity (w = 1):</strong> <code>v_z = ${p.vx} × (${round2(H)} / ${round2(L)}) = <strong>${round2(vz)} m/s</strong></code></li>
              <li><strong>Acceleration term:</strong> <code>½·(${p.vx}/${p.ax} + ${round2(vz)}/${p.az}) = ${round3(accel)} s</code></li>
              <li><strong>Single Command Cycle:</strong><br>
                <code>E(t_l) = ${round3(accel)} + (2/3)·(${round2(L)}/${p.vx}) = <strong>${round3(Etl)} s</strong></code><br>
                <code>E_ES = 2(${p.ty}) + 2(${round3(Etl)}) = ${round2(Ees)} s</code> → <code>Θ_ES = 3600 / ${round2(Ees)} = <strong>${round2(Qes)} LU/h</strong></code></li>
              <li><strong>Dual Command Cycle:</strong><br>
                <code>E(t_PP') = ${round3(accel)} + (14/30)·(${round2(L)}/${p.vx}) = ${round3(Etpp)} s</code><br>
                <code>E_DS = 4(${p.ty}) + 2(${round3(Etl)}) + ${round3(Etpp)} = ${round2(Eds)} s</code> → <code>Θ_DS = 2 × 3600 / ${round2(Eds)} = <strong>${round2(Qds)} LU/h</strong></code></li>
              <li><strong>Relative performance gain:</strong> <code>(${round2(Qds)} − ${round2(Qes)}) / ${round2(Qes)} = <strong>+${round2(gain)}%</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 2. TURNTABLE LIMIT PERFORMANCE
    // =========================================================================
    {
      id: "turntable",
      title: "Turntable with Roller Conveyor (μ₁ & μ₂)",
      chapter: 4,
      points: "12–17 pts",
      priority: "high",
      examRef: "SoSe 2026 T4 · WiSe 2023/24 T5 · SoSe 2023 T8 · WiSe 2022/23 T8",
      presets: [
        {
          label: "SoSe 2026 Exam (12 pts)",
          params: { vr: 24, es: 1300, se: 1360, sa: 1400, trot: 5.0 }
        },
        {
          label: "WiSe 2023/24 Exam (12 pts)",
          params: { vr: 18, es: 1400, se: 1600, sa: 1300, trot: 6.0 }
        },
        {
          label: "SoSe 2023 Exam (15.5 pts)",
          params: { vr: 15, es: 1300, se: 1500, sa: 1300, trot: 5.0 }
        },
        {
          label: "WiSe 2022/23 Exam (17 pts)",
          params: { vr: 18, es: 1300, se: 1500, sa: 1300, trot: 5.0 }
        }
      ],
      generateRandom() {
        return {
          vr: randChoice([12, 15, 18, 20, 24, 27, 30]),
          es: randChoice([1300, 1350, 1400, 1450, 1500]),
          se: randChoice([1350, 1400, 1450, 1500, 1550, 1600]),
          sa: randChoice([1300, 1350, 1400, 1450, 1500]),
          trot: randChoice([4.0, 4.5, 5.0, 5.5, 6.0])
        };
      },
      build(p) {
        const vrSec = p.vr / 60;
        const mu1 = (p.vr / (p.es / 1000)) * 60;
        const tin = (p.se / 1000) / vrSec;
        const tout = (p.sa / 1000) / vrSec;
        const tges = tin + p.trot + tout + p.trot;
        const mu2 = 3600 / tges;

        return {
          prompt: "A roller conveyor splits main flow λ via a turntable into straight continuous flow λ₁ and 90°-diverted discontinuous flow λ₂ (acceleration neglected). Calculate the limit throughputs μ₁ and μ₂ in LU/h.",
          givenTable: [
            ["Roller conveyor speed (v_R)", `${p.vr} m/min (= ${round3(vrSec)} m/s)`],
            ["Straight flow center-to-center spacing (e_s)", `${p.es} mm`],
            ["Move-in distance onto turntable for λ₂ (s_e)", `${p.se} mm`],
            ["Exit distance off turntable for λ₂ (s_a)", `${p.sa} mm`],
            ["90° turntable rotation time (loaded & unloaded)", `${p.trot.toFixed(1)} s`]
          ],
          steps: [
            { label: "Straight flow limit throughput μ₁", unit: "LU/h", expected: mu1, hint: "μ₁ = (v_R / e_s) × 60  [using v_R in m/min and e_s in m]" },
            { label: "Move-in time t_in for λ₂", unit: "s", expected: tin, hint: "Convert v_R to m/s (v_R / 60), then t_in = s_e / v_R" },
            { label: "Exit time t_out for λ₂", unit: "s", expected: tout, hint: "t_out = s_a / v_R (in seconds)" },
            { label: "Total discontinuous cycle time t_ges(λ₂)", unit: "s", expected: tges, hint: "Don't forget BOTH 90° rotations: t_ges = t_in + t_rot + t_out + t_rot" },
            { label: "Turning flow limit throughput μ₂", unit: "LU/h", expected: mu2, hint: "μ₂ = 3600 / t_ges(λ₂)" }
          ],
          solutionHtml: `
            <p>Convert roller speed: <code>v_R = ${p.vr} / 60 = ${round3(vrSec)} m/s</code>.</p>
            <ol>
              <li><strong>Straight stream λ₁ (continuous):</strong> <code>μ₁ = (${p.vr} m/min / ${p.es / 1000} m) × 60 = <strong>${round2(mu1)} LU/h</strong></code></li>
              <li><strong>Move-in time:</strong> <code>t_in = ${p.se / 1000} / ${round3(vrSec)} = <strong>${round2(tin)} s</strong></code></li>
              <li><strong>Exit time:</strong> <code>t_out = ${p.sa / 1000} / ${round3(vrSec)} = <strong>${round2(tout)} s</strong></code></li>
              <li><strong>Total cycle (loaded + unloaded rotation):</strong> <code>t_ges = ${round2(tin)} + ${p.trot} + ${round2(tout)} + ${p.trot} = <strong>${round2(tges)} s</strong></code></li>
              <li><strong>Turning stream λ₂ (discontinuous):</strong> <code>μ₂ = 3600 / ${round2(tges)} = <strong>${round2(mu2)} LU/h</strong></code></li>
            </ol>
            <p><em>Limit performance diagram:</em> Straight line connecting <code>(${round2(mu1)}, 0)</code> on the λ₁-axis and <code>(0, ${round2(mu2)})</code> on the λ₂-axis.</p>
          `
        };
      }
    },

    // =========================================================================
    // 3. 90° CORNER TRANSFER / CONVERTER
    // =========================================================================
    {
      id: "converter-90",
      title: "90° Corner Transfer Unit / Converter",
      chapter: 4,
      points: "20 pts",
      priority: "high",
      examRef: "WiSe 2025 T5",
      presets: [
        {
          label: "WiSe 2025 — Euro Pallets",
          params: { luName: "Euro pallet", L: 1200, W: 800, v: 0.33, sa: 200, tu: 2.0 }
        },
        {
          label: "WiSe 2025 — Small Containers",
          params: { luName: "Small container", L: 400, W: 300, v: 1.20, sa: 100, tu: 0.5 }
        }
      ],
      generateRandom() {
        const isPallet = Math.random() < 0.5;
        if (isPallet) {
          return {
            luName: randChoice(["Euro pallet", "Industrial pallet"]),
            L: 1200,
            W: randChoice([800, 1000]),
            v: randChoice([0.25, 0.30, 0.33, 0.40, 0.50]),
            sa: randChoice([150, 200, 250]),
            tu: randChoice([1.5, 2.0, 2.5, 3.0])
          };
        }
        return {
          luName: "Small container (box)",
          L: randChoice([400, 500, 600]),
          W: randChoice([300, 400]),
          v: randChoice([0.8, 1.0, 1.2, 1.5]),
          sa: randChoice([100, 150]),
          tu: randChoice([0.4, 0.5, 0.6, 0.8])
        };
      },
      build(p) {
        const sIn = (p.L + p.sa) / 1000;
        const sOut = (p.W + p.sa) / 1000;
        const tIn = sIn / p.v;
        const tOut = sOut / p.v;
        const Tc = tIn + p.tu + tOut + p.tu;
        const Q = 3600 / Tc;

        return {
          prompt: `A 90° corner transfer unit changes the orientation of ${p.luName}s by 90° (only one LU passes through at a time; neglect accelerations). The LU enters lengthwise (L) and exits crosswise (W). Calculate the cycle steps and maximum throughput.`,
          givenTable: [
            ["Loading unit dimensions (L × W)", `${p.L} mm × ${p.W} mm`],
            ["Conveying speed (v)", `${p.v.toFixed(2)} m/s`],
            ["Safety distance between LUs (SA)", `${p.sa} mm`],
            ["Switching time per direction change (TU)", `${p.tu.toFixed(2)} s`]
          ],
          steps: [
            { label: "Move-in travel time t_in", unit: "s", expected: tIn, hint: "s_in = (L + SA) / 1000, then t_in = s_in / v" },
            { label: "Move-out travel time t_out (after 90° change!)", unit: "s", expected: tOut, hint: "Watch the 90° orientation change: s_out = (W + SA) / 1000, then t_out = s_out / v" },
            { label: "Total converter cycle time T_c", unit: "s", expected: Tc, hint: "T_c = t_in + TU + t_out + TU (switch up + switch back down)" },
            { label: "Maximum throughput Θ", unit: "1/h", expected: Q, hint: "Θ = 3600 / T_c" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Move-in:</strong> <code>s_in = (${p.L} + ${p.sa})/1000 = ${sIn.toFixed(2)} m</code> → <code>t_in = ${sIn.toFixed(2)} / ${p.v} = <strong>${round2(tIn)} s</strong></code></li>
              <li><strong>Switch 1:</strong> <code>TU = ${p.tu.toFixed(2)} s</code></li>
              <li><strong>Move-out (rotated 90° → uses width W!):</strong> <code>s_out = (${p.W} + ${p.sa})/1000 = ${sOut.toFixed(2)} m</code> → <code>t_out = ${sOut.toFixed(2)} / ${p.v} = <strong>${round2(tOut)} s</strong></code></li>
              <li><strong>Switch 2 (reset):</strong> <code>TU = ${p.tu.toFixed(2)} s</code></li>
              <li><strong>Cycle time &amp; Throughput:</strong> <code>T_c = ${round2(tIn)} + ${p.tu} + ${round2(tOut)} + ${p.tu} = <strong>${round2(Tc)} s</strong></code> → <code>Θ = 3600 / ${round2(Tc)} = <strong>${round2(Q)} 1/h</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 4. SHUTTLE-LIFT SYSTEM CYCLE TIME
    // =========================================================================
    {
      id: "shuttle-lift",
      title: "Shuttle-Lift System Cycle Time & Strategy",
      chapter: 4,
      points: "28 pts",
      priority: "high",
      examRef: "SoSe 2026 T5",
      presets: [
        {
          label: "SoSe 2026 Exam (28 pts)",
          params: { dsx: 0.4, dsz: 0.5, vs: 4.0, as: 2.0, tslam: 2.5, vl: 2.0, al: 2.0, nx: 8, xStore: 3, xRetr: 6 }
        }
      ],
      generateRandom() {
        const nx = randChoice([6, 7, 8, 10]);
        const xStore = randChoice([2, 3, 4]);
        let xRetr = randChoice([4, 5, 6, nx]);
        if (xRetr === xStore) xRetr = Math.min(nx, xStore + 2);
        return {
          dsx: randChoice([0.4, 0.5, 0.6]),
          dsz: randChoice([0.4, 0.5, 0.6]),
          vs: randChoice([3.0, 4.0]),
          as: randChoice([1.5, 2.0, 2.5]),
          tslam: randChoice([2.0, 2.5, 3.0]),
          vl: randChoice([2.0, 2.5, 3.0]),
          al: randChoice([1.5, 2.0]),
          nx,
          xStore,
          xRetr
        };
      },
      build(p) {
        const tTravel = (s, vmax, a) => {
          if (s <= 0) return 0;
          const sc = (vmax * vmax) / a;
          return s < sc ? 2 * Math.sqrt(s / a) : s / vmax + vmax / a;
        };
        const nShuttleMax = Math.ceil(((p.vs * p.vs) / p.as) / p.dsx);
        const nLiftMax = Math.ceil(((p.vl * p.vl) / p.al) / p.dsz);

        let sumT = 0;
        const rows = [];
        for (let x = 1; x <= p.nx; x++) {
          const s = x * p.dsx;
          const t = tTravel(s, p.vs, p.as);
          sumT += t;
          rows.push(`x=${x}: s=${s.toFixed(1)}m → ${round2(t)}s`);
        }
        const meanT = sumT / p.nx;
        const Tscc = 2 * (p.tslam + meanT);

        const t1 = tTravel(p.xStore * p.dsx, p.vs, p.as);
        const t2 = tTravel(Math.abs(p.xRetr - p.xStore) * p.dsx, p.vs, p.as);
        const t3 = tTravel(p.xRetr * p.dsx, p.vs, p.as);
        const Tdcc = 4 * p.tslam + t1 + t2 + t3;
        const TdccPerLu = Tdcc / 2;
        const saving = ((Tscc - TdccPerLu) / Tscc) * 100;

        return {
          prompt: `Analyze a Shuttle-Lift storage system. Calculate the slots/tiers needed to reach max velocity, the average shuttle single command cycle time T_S,scc for n_x = ${p.nx} slots, and the dual command cycle T_S,dcc storing at x = ${p.xStore} and retrieving at x = ${p.xRetr}.`,
          givenTable: [
            ["Horizontal slot pitch (Δs_x)", `${p.dsx.toFixed(2)} m`],
            ["Vertical tier pitch (Δs_z)", `${p.dsz.toFixed(2)} m`],
            ["Shuttle kinematics (v_S,max / a_S / t_S,lam)", `${p.vs} m/s · ${p.as} m/s² · ${p.tslam} s`],
            ["Lift kinematics (v_L,max / a_L)", `${p.vl} m/s · ${p.al} m/s²`],
            ["Number of horizontal slots (n_x)", `${p.nx}`],
            ["Dual cycle positions (store / retrieve)", `x = ${p.xStore}  →  x = ${p.xRetr}`]
          ],
          steps: [
            { label: "Shuttle slots needed to reach v_S,max", unit: "slots", expected: nShuttleMax, hint: "s_crit = v_S,max² / a_S, then ⌈s_crit / Δs_x⌉" },
            { label: "Lift tiers needed to reach v_L,max", unit: "tiers", expected: nLiftMax, hint: "s_crit = v_L,max² / a_L, then ⌈s_crit / Δs_z⌉" },
            { label: `Average shuttle single command cycle T_S,scc (n_x = ${p.nx})`, unit: "s", expected: Tscc, hint: "Compute T_travel(x·Δs_x) for x=1..n_x, take the mean, then T_S,scc = 2·(t_S,lam + mean_travel)" },
            { label: `Dual command cycle T_S,dcc (store x=${p.xStore}, retrieve x=${p.xRetr})`, unit: "s", expected: Tdcc, hint: "T_S,dcc = 4·t_S,lam + T(x_store·Δs_x) + T(|x_retr − x_store|·Δs_x) + T(x_retr·Δs_x)" },
            { label: "Relative time saving per LU (Dual vs. Single)", unit: "%", expected: saving, hint: "Compare T_S,dcc / 2 against T_S,scc: ((T_S,scc − T_S,dcc/2) / T_S,scc) × 100%" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Shuttle v_max threshold:</strong> <code>s ≥ ${p.vs}²/${p.as} = ${round2((p.vs * p.vs) / p.as)} m</code> → <code>⌈${round2((p.vs * p.vs) / p.as)}/${p.dsx}⌉ = <strong>${nShuttleMax} slots</strong></code></li>
              <li><strong>Lift v_max threshold:</strong> <code>s ≥ ${p.vl}²/${p.al} = ${round2((p.vl * p.vl) / p.al)} m</code> → <code>⌈${round2((p.vl * p.vl) / p.al)}/${p.dsz}⌉ = <strong>${nLiftMax} tiers</strong></code></li>
              <li><strong>Single command cycle (x = 1..${p.nx}):</strong><br>
                <code>${rows.join(" | ")}</code><br>
                Sum = <code>${round2(sumT)} s</code> → Mean one-way = <code>${round3(meanT)} s</code><br>
                <code>T_S,scc = 2 · (${p.tslam} + ${round3(meanT)}) = <strong>${round2(Tscc)} s</strong></code></li>
              <li><strong>Dual command cycle:</strong><br>
                <code>T_S,dcc = 4(${p.tslam}) + ${round2(t1)} + ${round2(t2)} + ${round2(t3)} = <strong>${round2(Tdcc)} s</strong></code></li>
              <li><strong>Strategy evaluation:</strong> Per LU = <code>${round2(Tdcc)} / 2 = ${round2(TdccPerLu)} s</code> vs. <code>${round2(Tscc)} s</code> → <strong>${round2(saving)}% saving</strong> (use dual cycles!).</li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 5. RACK STORAGE: LENGTHWISE VS. CROSSWISE
    // =========================================================================
    {
      id: "rack-cross-length",
      title: "Rack Storage: Crosswise vs. Lengthwise Utilization",
      chapter: 4,
      points: "17–20 pts",
      priority: "high",
      examRef: "SoSe 2026 T2 · SoSe 2023 T5",
      presets: [
        {
          label: "SoSe 2026 Exam (Proportional uprights, 1-bay vs 3-bay)",
          params: { qBays: 1, lBays: 3, uprightFactor: 1, bSt: 100, sb: 50, bg: 3000 }
        },
        {
          label: "SoSe 2023 Exam (All 4 uprights, 2-bay vs 3-bay)",
          params: { qBays: 2, lBays: 3, uprightFactor: 2, bSt: 100, sb: 50, bg: 3000 }
        }
      ],
      generateRandom() {
        return {
          qBays: randChoice([1, 2]),
          lBays: randChoice([2, 3]),
          uprightFactor: randChoice([1, 2]),
          bSt: randChoice([80, 100, 120]),
          sb: randChoice([50, 75]),
          bg: randChoice([2800, 3000, 3200, 3400])
        };
      },
      build(p) {
        const lEP = 1200, bEP = 800;
        const Lrq = p.uprightFactor * p.bSt + (2 * p.qBays) * p.sb + p.qBays * lEP;
        const etaFQ = ((p.qBays * lEP) / Lrq) * 100;
        const Lrl = p.uprightFactor * p.bSt + (2 * p.lBays) * p.sb + p.lBays * bEP;
        const etaFL = ((p.lBays * bEP) / Lrl) * 100;

        const GBq = 2 * bEP + p.bg;
        const etaGQ = ((2 * p.qBays * lEP * bEP) / (Lrq * GBq)) * 100;
        const GBl = 2 * lEP + p.bg;
        const etaGL = ((2 * p.lBays * lEP * bEP) / (Lrl * GBl)) * 100;

        const modeText = p.uprightFactor === 1
          ? "PROPORTIONAL uprights (1 · b_St per bay)"
          : "ALL uprights included (2 · b_St per bay)";

        return {
          prompt: `Compare Euro pallet (1200 × 800 mm) rack space utilization of a ${p.qBays}-pallet crosswise bay vs. a ${p.lBays}-pallet lengthwise bay with ${modeText}. Clearance to upright = S_B, between adjacent LUs = 2·S_B. Then include a forklift aisle B_G with racks on both sides.`,
          givenTable: [
            ["Upright accounting rule", modeText],
            ["Square upright width (b_St)", `${p.bSt} mm`],
            ["Safety distance to upright (S_B)", `${p.sb} mm (between LUs = ${2 * p.sb} mm)`],
            ["Crosswise bay capacity", `${p.qBays} Euro pallet(s)`],
            ["Lengthwise bay capacity", `${p.lBays} Euro pallet(s)`],
            ["Forklift working aisle width (B_G)", `${p.bg} mm`]
          ],
          steps: [
            { label: "Crosswise bay length L_RQ", unit: "mm", expected: Lrq, hint: `L_RQ = ${p.uprightFactor}·b_St + ${2 * p.qBays}·S_B + ${p.qBays}·1200` },
            { label: "Crosswise bay area utilization η_FQ", unit: "%", expected: etaFQ, hint: `η_FQ = (${p.qBays} × 1200 / L_RQ) × 100%` },
            { label: "Lengthwise bay length L_RL", unit: "mm", expected: Lrl, hint: `L_RL = ${p.uprightFactor}·b_St + ${2 * p.lBays}·S_B + ${p.lBays}·800` },
            { label: "Lengthwise bay area utilization η_FL", unit: "%", expected: etaFL, hint: `η_FL = (${p.lBays} × 800 / L_RL) × 100%` },
            { label: "Crosswise aisle-relative utilization η_GQ", unit: "%", expected: etaGQ, hint: `G_B = 2·800 + B_G; η_GQ = (2 × ${p.qBays} × 1200 × 800) / (L_RQ × G_B)` },
            { label: "Lengthwise aisle-relative utilization η_GL", unit: "%", expected: etaGL, hint: `G_B = 2·1200 + B_G; η_GL = (2 × ${p.lBays} × 1200 × 800) / (L_RL × G_B)` }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Crosswise (${p.qBays}-bay):</strong> <code>L_RQ = ${p.uprightFactor}(${p.bSt}) + ${2 * p.qBays}(${p.sb}) + ${p.qBays}(1200) = <strong>${Lrq} mm</strong></code> → <code>η_FQ = <strong>${round2(etaFQ)}%</strong></code></li>
              <li><strong>Lengthwise (${p.lBays}-bay):</strong> <code>L_RL = ${p.uprightFactor}(${p.bSt}) + ${2 * p.lBays}(${p.sb}) + ${p.lBays}(800) = <strong>${Lrl} mm</strong></code> → <code>η_FL = <strong>${round2(etaFL)}%</strong></code></li>
              <li><strong>With ${p.bg} mm aisle (both sides):</strong>
                <ul>
                  <li>Crosswise: <code>G_B = 2(800) + ${p.bg} = ${GBq} mm</code> → <code>η_GQ = <strong>${round2(etaGQ)}%</strong></code></li>
                  <li>Lengthwise: <code>G_B = 2(1200) + ${p.bg} = ${GBl} mm</code> → <code>η_GL = <strong>${round2(etaGL)}%</strong></code></li>
                </ul>
              </li>
              <li><strong>Winner:</strong> <strong>Lengthwise storage</strong> (+${round2(etaGL - etaGQ)} percentage points higher).</li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 6. BUILDING LOADING UNIT & SPACE UTILIZATION (COFFEE PACKS)
    // =========================================================================
    {
      id: "loading-unit-coffee",
      title: "Building a Loading Unit & Space Utilization (η_U, η_LE)",
      chapter: 1,
      points: "19 pts",
      priority: "high",
      examRef: "SoSe 2026 T1",
      presets: [
        {
          label: "SoSe 2026 Exam (500 g Coffee Packs, 19 pts)",
          params: { L: 9.0, W: 6.1, H: 17.3, wk: 0.5, nL: 2, nW: 6, wu: 3.0, z: 5 }
        }
      ],
      generateRandom() {
        return {
          L: randChoice([8.0, 9.0, 10.0]),
          W: randChoice([6.0, 6.1, 6.5]),
          H: randChoice([15.0, 17.3, 18.0, 20.0]),
          wk: randChoice([0.5, 1.0]),
          nL: randChoice([2, 3]),
          nW: randChoice([4, 5, 6]),
          wu: randChoice([3.0, 4.0, 5.0]),
          z: randChoice([4, 5, 6])
        };
      },
      build(p) {
        const wkCm = p.wk / 10;
        const wuCm = p.wu / 10;
        const Vk = (p.L - 2 * wkCm) * (p.W - 2 * wkCm) * (p.H - 2 * wkCm);
        const Lu = p.nL * p.L + 2 * wuCm;
        const Wu = p.nW * p.W + 2 * wuCm;
        const Hu = p.H + 2 * wuCm;
        const Vu = Lu * Wu * Hu;
        const packsPerCarton = p.nL * p.nW;
        const etaU = ((packsPerCarton * Vk) / Vu) * 100;

        const opt1 = Math.floor(120 / Lu) * Math.floor(80 / Wu);
        const opt2 = Math.floor(120 / Wu) * Math.floor(80 / Lu);
        const perLayer = Math.max(opt1, opt2);
        const totalCartons = perLayer * p.z;
        const totalGoodsVol = totalCartons * packsPerCarton * Vk;
        const totalHeight = p.z * Hu + 14.4;
        const Vle = 120 * 80 * totalHeight;
        const etaLE = (totalGoodsVol / Vle) * 100;

        return {
          prompt: `A rectangular sales packaging unit (PU) has external dimensions ${p.L} × ${p.W} × ${p.H} cm and wall thickness W_K = ${p.wk} mm on all sides. ${packsPerCarton} PUs are packed in a ${p.nL}(L) × ${p.nW}(W) pattern into a cardboard outer carton (wall thickness W_U = ${p.wu} mm) and stacked z = ${p.z} layers high on a Euro pallet (120 × 80 × 14.4 cm; vertical carton orientation fixed).`,
          givenTable: [
            ["PU external dimensions (L × W × H)", `${p.L} × ${p.W} × ${p.H} cm`],
            ["Primary wall thickness (W_K)", `${p.wk} mm (= ${wkCm} cm)`],
            ["Carton packing pattern", `${p.nL}(L) × ${p.nW}(W) = ${packsPerCarton} PUs`],
            ["Secondary carton wall thickness (W_U)", `${p.wu} mm (= ${wuCm} cm)`],
            ["Euro pallet & stacking factor z", `120 × 80 × 14.4 cm · z = ${p.z}`]
          ],
          steps: [
            { label: "Net product volume V_K in 1 sales unit", unit: "cm³", expected: Vk, hint: "Subtract 2·W_K (in cm!) from L, W, and H before multiplying." },
            { label: "Outer carton volume V_U", unit: "cm³", expected: Vu, hint: "L_U = n_L·L + 2·W_U, W_U = n_W·W + 2·W_U, H_U = H + 2·W_U." },
            { label: "Carton space utilization η_U", unit: "%", expected: etaU, hint: `η_U = (${packsPerCarton} · V_K / V_U) × 100%` },
            { label: "Max cartons per Euro pallet layer", unit: "cartons", expected: perLayer, hint: "Check BOTH orientations using floor(): ⌊120/L_U⌋·⌊80/W_U⌋ vs. ⌊120/W_U⌋·⌊80/L_U⌋." },
            { label: "Loading unit space utilization η_LE", unit: "%", expected: etaLE, hint: "Total LU height = z·H_U + 14.4 cm; V_LE = 120·80·H_LE; divide total product volume by V_LE." }
          ],
          solutionHtml: `
            <ol>
              <li><strong>V_K:</strong> <code>(${round2(p.L - 2 * wkCm)}) × (${round2(p.W - 2 * wkCm)}) × (${round2(p.H - 2 * wkCm)}) = <strong>${round2(Vk)} cm³</strong></code></li>
              <li><strong>V_U:</strong> <code>${round2(Lu)} × ${round2(Wu)} × ${round2(Hu)} = <strong>${round2(Vu)} cm³</strong></code></li>
              <li><strong>η_U:</strong> <code>(${packsPerCarton} × ${round2(Vk)}) / ${round2(Vu)} = <strong>${round2(etaU)}%</strong></code></li>
              <li><strong>Cartons/layer:</strong> Orient. 1 = <code>${Math.floor(120 / Lu)}×${Math.floor(80 / Wu)} = ${opt1}</code>; Orient. 2 = <code>${Math.floor(120 / Wu)}×${Math.floor(80 / Lu)} = ${opt2}</code> → Max = <strong>${perLayer}</strong></li>
              <li><strong>η_LE (z = ${p.z}):</strong> <code>${totalCartons}</code> cartons → Goods vol = <code>${round2(totalGoodsVol)} cm³</code>; <code>H_LE = ${p.z}(${round2(Hu)}) + 14.4 = ${round2(totalHeight)} cm</code> → <code>V_LE = ${round2(Vle)} cm³</code> → <code>η_LE = <strong>${round2(etaLE)}%</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 7. PACKAGING DIMENSIONING: CYLINDER IN CUSHIONED BOX
    // =========================================================================
    {
      id: "cylinder-box",
      title: "Packaging Dimensioning (Cushioned Cylinder)",
      chapter: 1,
      points: "11 pts",
      priority: "high",
      examRef: "SoSe 2023 T4 · WiSe 2023/24 T3",
      presets: [
        { label: "SoSe 2023 Exam (11 pts)", params: { R: 4.5, H: 19, tp: 2.0, tw: 5 } },
        { label: "WiSe 2023/24 Exam (11 pts)", params: { R: 7.0, H: 20, tp: 2.0, tw: 5 } }
      ],
      generateRandom() {
        return {
          R: randChoice([4.0, 4.5, 5.0, 6.0, 7.0, 8.0]),
          H: randChoice([15, 18, 19, 20, 24, 25]),
          tp: randChoice([1.5, 2.0, 2.5, 3.0]),
          tw: randChoice([4, 5, 6])
        };
      },
      build(p) {
        const twCm = p.tw / 10;
        const Vz = Math.PI * p.R * p.R * p.H;
        const Bin = 2 * (p.R + p.tp);
        const Lin = p.H + 2 * p.tp;
        const Bout = Bin + 2 * twCm;
        const Lout = Lin + 2 * twCm;
        const Vout = Bout * Bout * Lout;
        const eta = (Vz / Vout) * 100;

        return {
          prompt: "A cylindrical component is cushioned on all sides inside a rectangular corrugated cardboard box. Determine the cylinder volume, minimum external box dimensions, external box volume, and space utilization factor η.",
          givenTable: [
            ["Cylinder radius (R) & height (H)", `R = ${p.R} cm · H = ${p.H} cm`],
            ["Minimum cushioning thickness (T_P)", `${p.tp} cm on all sides`],
            ["Corrugated cardboard wall thickness (T_W)", `${p.tw} mm (= ${twCm} cm)`]
          ],
          steps: [
            { label: "Cylinder volume V_Z", unit: "cm³", expected: Vz, hint: "V_Z = π · R² · H" },
            { label: "Minimum external box width W_out (= depth)", unit: "cm", expected: Bout, hint: "W_in = 2·(R + T_P), then W_out = W_in + 2·T_W (convert T_W to cm!)" },
            { label: "Minimum external box length L_out", unit: "cm", expected: Lout, hint: "L_in = H + 2·T_P, then L_out = L_in + 2·T_W" },
            { label: "External box volume V_out", unit: "cm³", expected: Vout, hint: "V_out = W_out² · L_out" },
            { label: "Space utilization factor η", unit: "%", expected: eta, hint: "η = (V_Z / V_out) × 100%" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Cylinder volume:</strong> <code>V_Z = π · ${p.R}² · ${p.H} = <strong>${round2(Vz)} cm³</strong></code></li>
              <li><strong>Internal dimensions:</strong> <code>W_in = 2(${p.R} + ${p.tp}) = ${round2(Bin)} cm</code> · <code>L_in = ${p.H} + 2(${p.tp}) = ${round2(Lin)} cm</code></li>
              <li><strong>External dimensions (T_W = ${twCm} cm):</strong> <code>W_out = <strong>${round2(Bout)} cm</strong></code> · <code>L_out = <strong>${round2(Lout)} cm</strong></code></li>
              <li><strong>External volume &amp; η:</strong> <code>V_out = ${round2(Bout)}² × ${round2(Lout)} = <strong>${round2(Vout)} cm³</strong></code> → <code>η = <strong>${round2(eta)}%</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 8. HBW AREA & SPACE UTILIZATION
    // =========================================================================
    {
      id: "hbw-utilization",
      title: "HBW Aisle Area & Space Utilization (η_F, η_V)",
      chapter: 4,
      points: "14 pts",
      priority: "high",
      examRef: "WiSe 2023/24 T2 · SoSe 2024 T3",
      presets: [
        { label: "WiSe 2023/24 Exam (14 pts)", params: { nBays: 25, slotsPerBay: 3, nLevels: 12, lBay: 2.85, hBay: 2.00, dBay: 1.25, wAisle: 1.50, hLU: 1.60 } },
        { label: "SoSe 2024 Exam (14 pts)", params: { nBays: 25, slotsPerBay: 3, nLevels: 29, lBay: 2.85, hBay: 1.25, dBay: 1.25, wAisle: 1.50, hLU: 1.05 } }
      ],
      generateRandom() {
        const hLU = randChoice([1.05, 1.20, 1.50, 1.60, 1.80]);
        return {
          nBays: randChoice([20, 24, 25, 30]),
          slotsPerBay: randChoice([2, 3]),
          nLevels: randChoice([10, 12, 16, 20]),
          lBay: randChoice([2.80, 2.85, 2.90]),
          hBay: round2(hLU + randChoice([0.20, 0.30, 0.40])),
          dBay: randChoice([1.25, 1.30]),
          wAisle: randChoice([1.40, 1.50, 1.60]),
          hLU
        };
      },
      build(p) {
        const L = p.nBays * p.lBay;
        const H = p.nLevels * p.hBay;
        const slotsPerLvlBoth = 2 * p.slotsPerBay * p.nBays;
        const totalSlots = slotsPerLvlBoth * p.nLevels;
        const GB = 2 * p.dBay + p.wAisle;
        const fLU = 1.2 * 0.8;
        const vLU = fLU * p.hLU;
        const etaF = ((slotsPerLvlBoth * fLU) / (GB * L)) * 100;
        const etaV = ((totalSlots * vLU) / (GB * L * H)) * 100;

        return {
          prompt: "Euro-pallet loading units (1.20 × 0.80 m) are stored in racks on both sides of an automated HBW aisle (neglect pre-zone). Calculate total slots, aisle width, area utilization η_F, and space utilization η_V.",
          givenTable: [
            ["Horizontal bays × slots/bay", `${p.nBays} bays × ${p.slotsPerBay} LUs/bay (l_bay = ${p.lBay} m)`],
            ["Vertical levels × bay height", `${p.nLevels} levels × ${p.hBay} m (H = ${round2(H)} m, L = ${round2(L)} m)`],
            ["Bay depth & aisle width", `d_bay = ${p.dBay} m · aisle = ${p.wAisle} m`],
            ["Loading unit height (H_LU)", `${p.hLU.toFixed(2)} m (Euro pallet 1.2 × 0.8 m)`]
          ],
          steps: [
            { label: "Total storage slots in the aisle (both racks)", unit: "slots", expected: totalSlots, hint: "2 racks × slots_per_bay × n_bays × n_levels" },
            { label: "Total aisle width G_B (2 racks + aisle)", unit: "m", expected: GB, hint: "G_B = 2 · d_bay + w_aisle" },
            { label: "Area utilization factor η_F", unit: "%", expected: etaF, hint: "η_F = (slots_per_level_both_sides × 0.96 m²) / (G_B × L) × 100%" },
            { label: "Space utilization factor η_V", unit: "%", expected: etaV, hint: "V_LU = 0.96 × H_LU; η_V = (total_slots × V_LU) / (G_B × L × H) × 100%" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>LU footprint &amp; volume:</strong> <code>F_LU = 0.96 m²</code>, <code>V_LU = 0.96 × ${p.hLU} = ${round3(vLU)} m³</code></li>
              <li><strong>Slot count:</strong> <code>2 × ${p.slotsPerBay} × ${p.nBays} = ${slotsPerLvlBoth}</code>/level → <code>${slotsPerLvlBoth} × ${p.nLevels} = <strong>${totalSlots} slots</strong></code></li>
              <li><strong>Aisle width:</strong> <code>G_B = 2(${p.dBay}) + ${p.wAisle} = <strong>${round2(GB)} m</strong></code></li>
              <li><strong>Area utilization:</strong> <code>η_F = (${slotsPerLvlBoth} × 0.96) / (${round2(GB)} × ${round2(L)}) = <strong>${round2(etaF)}%</strong></code></li>
              <li><strong>Space utilization:</strong> <code>η_V = (${totalSlots} × ${round3(vLU)}) / (${round2(GB)} × ${round2(L)} × ${round2(H)}) = <strong>${round2(etaV)}%</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 9. PALLETIZING ROBOT & INFEED CONVEYOR
    // =========================================================================
    {
      id: "palletizing-robot",
      title: "Palletizing Robot (Single vs. Multi-Gripper)",
      chapter: 2,
      points: "13 pts",
      priority: "tested",
      examRef: "SoSe 2024 T1",
      presets: [
        {
          label: "SoSe 2024 Exam (13 pts)",
          params: { tGrip: 3.3, tMove: 5.3, tPlace: 2.1, layers: 4, perLayer: 12, nMulti: 4, dtMulti: 1.8, beltWidth: 35, pitch: 40 }
        }
      ],
      generateRandom() {
        return {
          tGrip: randChoice([2.0, 2.5, 3.0, 3.3]),
          tMove: randChoice([4.0, 4.5, 5.0, 5.3]),
          tPlace: randChoice([1.5, 2.0, 2.1, 2.5]),
          layers: randChoice([4, 5, 6]),
          perLayer: randChoice([8, 10, 12]),
          nMulti: randChoice([3, 4]),
          dtMulti: randChoice([1.0, 1.5, 1.8]),
          beltWidth: randChoice([35, 40, 50]),
          pitch: randChoice([35, 40, 45, 50])
        };
      },
      build(p) {
        const tc1 = p.tGrip + p.tMove + p.tPlace + p.tMove;
        const q1 = 3600 / tc1;
        const qLU = q1 / (p.layers * p.perLayer);
        const tcM = (p.tGrip + p.dtMulti) + p.tMove + (p.tPlace + p.dtMulti) + p.tMove;
        const qM = p.nMulti * (3600 / tcM);
        const gain = ((qM - q1) / q1) * 100;
        const vMin = (qM / 3600) * (p.pitch / 100);

        return {
          prompt: `A palletizing robot moves boxes from a ${p.beltWidth} cm wide infeed conveyor onto Euro pallets (${p.layers} layers × ${p.perLayer} boxes/layer). Compare a single gripper against a ${p.nMulti}-fold gripper (which adds +${p.dtMulti} s to gripping and +${p.dtMulti} s to placing), and find the minimum infeed conveyor speed.`,
          givenTable: [
            ["Single grip / place time", `${p.tGrip} s / ${p.tPlace} s`],
            ["Move to pallet / Return to pickup", `${p.tMove} s each way`],
            ["Boxes per loading unit", `${p.layers} layers × ${p.perLayer} boxes = ${p.layers * p.perLayer}`],
            [`${p.nMulti}-fold gripper extra time`, `+${p.dtMulti} s grip and +${p.dtMulti} s place`],
            ["Infeed conveyor width / box pitch", `${p.beltWidth} cm wide (distractor!) · pitch e = ${p.pitch} cm`]
          ],
          steps: [
            { label: "Single-gripper throughput", unit: "boxes/h", expected: q1, hint: "T_c,1 = t_grip + t_move + t_place + t_return; Q_1 = 3600 / T_c,1" },
            { label: "Single-gripper loading units per hour", unit: "LU/h", expected: qLU, hint: `Q_LU = Q_1 / (${p.layers} × ${p.perLayer})` },
            { label: `${p.nMulti}-fold gripper throughput`, unit: "boxes/h", expected: qM, hint: `T_c,m adds 2·${p.dtMulti} s; Q_m = ${p.nMulti} × (3600 / T_c,m)` },
            { label: "Relative throughput gain", unit: "%", expected: gain, hint: "((Q_m − Q_1) / Q_1) × 100%" },
            { label: `Minimum infeed conveyor speed for ${p.nMulti}-fold gripper`, unit: "m/s", expected: vMin, hint: "v_F = (Q_m / 3600) · e  [ignore conveyor width!]" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Single gripper:</strong> <code>T_c = ${p.tGrip} + ${p.tMove} + ${p.tPlace} + ${p.tMove} = ${round2(tc1)} s</code> → <code>Q_1 = <strong>${round2(q1)} boxes/h</strong></code> → <code><strong>${round2(qLU)} LU/h</strong></code></li>
              <li><strong>${p.nMulti}-fold gripper:</strong> <code>T_c,m = ${round2(tcM)} s</code> → <code>Q_m = ${p.nMulti} × 3600 / ${round2(tcM)} = <strong>${round2(qM)} boxes/h</strong></code></li>
              <li><strong>Performance gain:</strong> <code>(${round2(qM)} − ${round2(q1)}) / ${round2(q1)} = <strong>+${round2(gain)}%</strong></code></li>
              <li><strong>Min. conveyor speed:</strong> <code>v_F = (${round2(qM)}/3600) × ${p.pitch / 100} = <strong>${round3(vMin)} m/s</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 10. BLANK SURFACE OPTIMIZATION (CYLINDER OR CUBOID)
    // =========================================================================
    {
      id: "blank-optimization",
      title: "Blank Surface Area Optimization (Cylinder / Cuboid)",
      chapter: 1,
      points: "10–19 pts",
      priority: "tested",
      examRef: "WiSe 2022/23 T4 · SoSe 2022 T3 · SoSe 2021 T7",
      presets: [
        { label: "SoSe 2022 Exam — 0.75 L Cylinder (19 pts)", params: { shape: "cylinder", volL: 0.75 } },
        { label: "SoSe 2021 Exam — 0.80 L Cylinder (10 pts)", params: { shape: "cylinder", volL: 0.80 } },
        { label: "WiSe 2022/23 Exam — 1.0 L Cuboid, h=20 cm (19 pts)", params: { shape: "cuboid", volL: 1.0, h: 20 } }
      ],
      generateRandom() {
        if (Math.random() < 0.5) {
          return { shape: "cylinder", volL: randChoice([0.33, 0.50, 0.75, 0.80, 1.0, 1.5]) };
        }
        return { shape: "cuboid", volL: randChoice([0.5, 0.75, 1.0, 1.5, 2.0]), h: randChoice([15, 18, 20, 25]) };
      },
      build(p) {
        const V = p.volL * 1000;
        if (p.shape === "cylinder") {
          const r = Math.cbrt(V / (2 * Math.PI));
          const d = 2 * r;
          const h = d;
          const F = 2 * Math.PI * r * r + 2 * Math.PI * r * h;
          return {
            prompt: `A cylindrical can must hold V = ${p.volL} L (${V} cm³). Find the diameter d and height h that minimize blank material consumption, and calculate the minimal surface area F.`,
            givenTable: [
              ["Shape", "Ideal hollow cylinder (lid + bottom + lateral wall)"],
              ["Target volume (V)", `${p.volL} L = ${V} cm³`]
            ],
            steps: [
              { label: "Optimal diameter d", unit: "cm", expected: d, hint: "Set F'(r) = 4πr − 2V/r² = 0  ⇒  r = ∛(V / 2π), then d = 2r" },
              { label: "Optimal height h", unit: "cm", expected: h, hint: "h = V / (π·r²) — for an optimal cylinder, h always equals d!" },
              { label: "Minimal blank surface area F", unit: "cm²", expected: F, hint: "F = 2πr² + 2πrh" }
            ],
            solutionHtml: `
              <ol>
                <li><strong>Radius:</strong> <code>r = ∛(${V} / 2π) = ${round2(r)} cm</code> → <code>d = <strong>${round2(d)} cm</strong></code></li>
                <li><strong>Height:</strong> <code>h = ${V} / (π·${round2(r)}²) = <strong>${round2(h)} cm</strong></code> (confirming <code>h = d</code>)</li>
                <li><strong>Surface area:</strong> <code>F = 2π(${round2(r)})² + 2π(${round2(r)})(${round2(h)}) = <strong>${round2(F)} cm²</strong></code></li>
              </ol>
            `
          };
        }
        const b = Math.sqrt(V / p.h);
        const a = b;
        const F = 2 * a * b + 2 * p.h * (a + b);
        return {
          prompt: `A cuboid box must hold V = ${p.volL} L (${V} cm³) with a fixed height h = ${p.h} cm. Determine base dimensions a and b for minimal blank surface area, and compute area F.`,
          givenTable: [
            ["Shape", "Closed cuboid box (fixed height h)"],
            ["Target volume (V)", `${p.volL} L = ${V} cm³`],
            ["Fixed height (h)", `${p.h} cm`]
          ],
          steps: [
            { label: "Optimal base width b (= length a)", unit: "cm", expected: b, hint: "F'(b) = −2V/b² + 2h = 0  ⇒  b = √(V / h) (square base!)" },
            { label: "Minimal blank surface area F", unit: "cm²", expected: F, hint: "F = 2ab + 2h(a + b)" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Base sides:</strong> <code>b = a = √(${V} / ${p.h}) = <strong>${round2(b)} cm</strong></code> (square base minimizes surface area)</li>
              <li><strong>Surface area:</strong> <code>F = 2(${round2(b)})² + 2(${p.h})(2·${round2(b)}) = <strong>${round2(F)} cm²</strong></code></li>
            </ol>
          `
        };
      }
    },

    // =========================================================================
    // 11. POWER & FREE + BELT CONVEYOR THROUGHPUT
    // =========================================================================
    {
      id: "power-free",
      title: "Power & Free & Belt Conveyor Throughput",
      chapter: 4,
      points: "18 pts",
      priority: "tested",
      examRef: "SoSe 2023 T6 · SoSe 2020 T7",
      presets: [
        { label: "SoSe 2023 Exam (18 pts)", params: { vf: 0.1, sm1: 4.0, sm2: 2.0, sg: 4.5, qBelt: 1900, eBelt: 0.65 } },
        { label: "SoSe 2020 Exam (18 pts)", params: { vf: 0.2, sm1: 3.0, sm2: 1.0, sg: 3.5, qBelt: 1800, eBelt: 0.60 } }
      ],
      generateRandom() {
        const sm1 = randChoice([3.0, 4.0, 5.0]);
        return {
          vf: randChoice([0.1, 0.15, 0.2, 0.25]),
          sm1,
          sm2: randChoice([1.0, 1.5, 2.0]),
          sg: round2(sm1 + randChoice([0.5, 0.8, 1.2])),
          qBelt: randChoice([1500, 1800, 1900, 2100, 2400]),
          eBelt: randChoice([0.50, 0.60, 0.65, 0.75])
        };
      },
      build(p) {
        const n1 = Math.ceil(p.sg / p.sm1);
        const q1 = (p.vf / (n1 * p.sm1)) * 3600;
        const n2 = Math.ceil(p.sg / p.sm2);
        const q2 = (p.vf / (n2 * p.sm2)) * 3600;
        const gain = ((q2 - q1) / q1) * 100;
        const vBelt = (p.qBelt / 3600) * p.eBelt;

        return {
          prompt: "Part A: A Power & Free conveyor runs at constant chain speed v_F carrying hangers of length s_G. Find throughput before and after reducing pusher dog spacing from s_M to s'_M. Part B: Find the required speed of a 20 m belt conveyor for target throughput Q_belt.",
          givenTable: [
            ["Chain speed (v_F)", `${p.vf} m/s`],
            ["Carrier / hanger length (s_G)", `${p.sg} m`],
            ["Initial vs. reduced dog spacing (s_M → s'_M)", `${p.sm1} m → ${p.sm2} m`],
            ["Belt conveyor target Q_belt & pitch e", `${p.qBelt} pcs/h · e = ${p.eBelt * 100} cm (length 20 m = distractor!)`]
          ],
          steps: [
            { label: "Initial Power & Free throughput Q₁", unit: "pcs/h", expected: q1, hint: "n₁ = ⌈s_G / s_M⌉ (ALWAYS round UP!), then Q₁ = (v_F / (n₁ · s_M)) × 3600" },
            { label: "New throughput Q₂ after reducing dog spacing to s'_M", unit: "pcs/h", expected: q2, hint: "n₂ = ⌈s_G / s'_M⌉, then Q₂ = (v_F / (n₂ · s'_M)) × 3600" },
            { label: "Relative throughput change (Q₂ vs. Q₁)", unit: "%", expected: gain, hint: "((Q₂ − Q₁) / Q₁) × 100%" },
            { label: "Required belt conveyor speed v_belt", unit: "m/s", expected: vBelt, hint: "v = (Q_belt / 3600) · e  (ignore total belt length 20 m!)" }
          ],
          solutionHtml: `
            <ol>
              <li><strong>Initial dog spacing:</strong> <code>n₁ = ⌈${p.sg}/${p.sm1}⌉ = ${n1}</code> → <code>Q₁ = (${p.vf} / (${n1}·${p.sm1})) × 3600 = <strong>${round2(q1)} pcs/h</strong></code></li>
              <li><strong>Reduced dog spacing:</strong> <code>n₂ = ⌈${p.sg}/${p.sm2}⌉ = ${n2}</code> → <code>Q₂ = (${p.vf} / (${n2}·${p.sm2})) × 3600 = <strong>${round2(q2)} pcs/h</strong></code></li>
              <li><strong>Relative change:</strong> <code>(${round2(q2)} − ${round2(q1)}) / ${round2(q1)} = <strong>${gain >= 0 ? "+" : ""}${round2(gain)}%</strong></code></li>
              <li><strong>Belt speed:</strong> <code>v = (${p.qBelt}/3600) × ${p.eBelt} = <strong>${round3(vBelt)} m/s</strong></code></li>
            </ol>
          `
        };
      }
    }
  ];
})();
