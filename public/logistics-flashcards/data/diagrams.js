window.LS_DATA = window.LS_DATA || {};

window.LS_DATA.diagrams = {
  modularPallets: `
    <svg viewBox="0 0 560 210" class="diagram-svg" role="img" aria-label="Basic module 400x600 arrangement on Euro pallet and Industrial pallet">
      <rect x="0" y="0" width="560" height="210" rx="10" fill="var(--svg-bg)"/>
      <!-- Euro Pallet -->
      <text x="135" y="24" text-anchor="middle" class="svg-title">Euro Pallet (800 × 1200 mm) — 4 Modules</text>
      <rect x="35" y="42" width="200" height="133" rx="4" fill="none" stroke="var(--svg-accent)" stroke-width="2.5"/>
      <rect x="38" y="45" width="96" height="63" rx="3" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <rect x="136" y="45" width="96" height="63" rx="3" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <rect x="38" y="110" width="96" height="62" rx="3" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <rect x="136" y="110" width="96" height="62" rx="3" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.5"/>
      <text x="86" y="81" text-anchor="middle" class="svg-label">600×400</text>
      <text x="184" y="81" text-anchor="middle" class="svg-label">600×400</text>
      <text x="86" y="145" text-anchor="middle" class="svg-label">600×400</text>
      <text x="184" y="145" text-anchor="middle" class="svg-label">600×400</text>
      <text x="135" y="196" text-anchor="middle" class="svg-dim">1200 mm (2 × 600) × 800 mm (2 × 400)</text>

      <!-- Industrial Pallet -->
      <text x="415" y="24" text-anchor="middle" class="svg-title">Industrial Pallet (1000 × 1200 mm) — 5 Modules</text>
      <rect x="315" y="38" width="200" height="145" rx="4" fill="none" stroke="var(--svg-teal)" stroke-width="2.5"/>
      <!-- Top row: 3 upright 400x600 -->
      <rect x="318" y="41" width="63" height="84" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.5"/>
      <rect x="383" y="41" width="64" height="84" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.5"/>
      <rect x="449" y="41" width="63" height="84" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.5"/>
      <text x="349" y="86" text-anchor="middle" class="svg-label">400×600</text>
      <text x="415" y="86" text-anchor="middle" class="svg-label">400×600</text>
      <text x="480" y="86" text-anchor="middle" class="svg-label">400×600</text>
      <!-- Bottom row: 2 rotated 600x400 -->
      <rect x="318" y="127" width="96" height="53" rx="3" fill="var(--svg-fill-3)" stroke="var(--svg-teal)" stroke-width="1.5"/>
      <rect x="416" y="127" width="96" height="53" rx="3" fill="var(--svg-fill-3)" stroke="var(--svg-teal)" stroke-width="1.5"/>
      <text x="366" y="158" text-anchor="middle" class="svg-label">600×400</text>
      <text x="464" y="158" text-anchor="middle" class="svg-label">600×400</text>
      <text x="415" y="198" text-anchor="middle" class="svg-dim">1200 mm (3×400 or 2×600) × 1000 mm (600+400)</text>
    </svg>
  `,

  corrugatedBoard: `
    <svg viewBox="0 0 560 190" class="diagram-svg" role="img" aria-label="Corrugated board structural types">
      <rect x="0" y="0" width="560" height="190" rx="10" fill="var(--svg-bg)"/>
      <!-- Single-faced -->
      <text x="95" y="26" text-anchor="middle" class="svg-title">Single-Faced</text>
      <path d="M 30 90 Q 42 58, 54 90 T 78 90 T 102 90 T 126 90 T 150 90" fill="none" stroke="var(--svg-amber)" stroke-width="3"/>
      <line x1="25" y1="93" x2="160" y2="93" stroke="var(--svg-ink)" stroke-width="3.5"/>
      <text x="95" y="122" text-anchor="middle" class="svg-dim">1 flute + 1 flat liner</text>
      <text x="95" y="138" text-anchor="middle" class="svg-dim">(wrapping / cushioning)</text>

      <!-- Single-wall -->
      <text x="280" y="26" text-anchor="middle" class="svg-title">Single-Wall (Double-Faced)</text>
      <line x1="210" y1="62" x2="350" y2="62" stroke="var(--svg-ink)" stroke-width="3.5"/>
      <path d="M 215 92 Q 227 60, 239 92 T 263 92 T 287 92 T 311 92 T 335 92" fill="none" stroke="var(--svg-amber)" stroke-width="3"/>
      <line x1="210" y1="95" x2="350" y2="95" stroke="var(--svg-ink)" stroke-width="3.5"/>
      <text x="280" y="122" text-anchor="middle" class="svg-dim">Outer liner + 1 flute + Inner liner</text>
      <text x="280" y="138" text-anchor="middle" class="svg-dim">(standard shipping boxes)</text>

      <!-- Double-wall -->
      <text x="465" y="26" text-anchor="middle" class="svg-title">Double-Wall (e.g., BC / EB)</text>
      <line x1="395" y1="54" x2="535" y2="54" stroke="var(--svg-ink)" stroke-width="3"/>
      <path d="M 400 76 Q 410 52, 420 76 T 440 76 T 460 76 T 480 76 T 500 76 T 520 76" fill="none" stroke="var(--svg-amber)" stroke-width="2.5"/>
      <line x1="395" y1="79" x2="535" y2="79" stroke="var(--svg-accent)" stroke-width="2.5"/>
      <path d="M 400 107 Q 414 78, 428 107 T 456 107 T 484 107 T 512 107" fill="none" stroke="var(--svg-teal)" stroke-width="2.8"/>
      <line x1="395" y1="110" x2="535" y2="110" stroke="var(--svg-ink)" stroke-width="3"/>
      <text x="465" y="132" text-anchor="middle" class="svg-dim">Outer liner + Fine flute +</text>
      <text x="465" y="148" text-anchor="middle" class="svg-dim">Intermediate paper + Coarse flute + Liner</text>
      <text x="280" y="176" text-anchor="middle" class="svg-dim">Light, rigid sandwich structure · high strength-to-weight · good shock damping</text>
    </svg>
  `,

  swapBodyC715: `
    <svg viewBox="0 0 560 175" class="diagram-svg" role="img" aria-label="Swap Body C715 loaded with 17 Euro pallets">
      <rect x="0" y="0" width="560" height="175" rx="10" fill="var(--svg-bg)"/>
      <text x="280" y="22" text-anchor="middle" class="svg-title">Swap Body C715 (Inner: 7.05 m × 2.425 m) → 17 Euro Pallets (95.5% Area)</text>
      <rect x="35" y="36" width="490" height="106" rx="3" fill="none" stroke="var(--svg-ink)" stroke-width="2.5"/>
      <!-- 5 columns x 3 rows lengthwise (6.00m x 2.40m) -->
      <g fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.3">
        <!-- Col 1..5 -->
        <rect x="38" y="39" width="80" height="32"/><rect x="38" y="73" width="80" height="32"/><rect x="38" y="107" width="80" height="32"/>
        <rect x="120" y="39" width="80" height="32"/><rect x="120" y="73" width="80" height="32"/><rect x="120" y="107" width="80" height="32"/>
        <rect x="202" y="39" width="80" height="32"/><rect x="202" y="73" width="80" height="32"/><rect x="202" y="107" width="80" height="32"/>
        <rect x="284" y="39" width="80" height="32"/><rect x="284" y="73" width="80" height="32"/><rect x="284" y="107" width="80" height="32"/>
        <rect x="366" y="39" width="80" height="32"/><rect x="366" y="73" width="80" height="32"/><rect x="366" y="107" width="80" height="32"/>
      </g>
      <!-- 2 crosswise pallets (0.80m x 2.40m) -->
      <g fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.4">
        <rect x="448" y="39" width="53" height="49"/>
        <rect x="448" y="90" width="53" height="49"/>
      </g>
      <!-- Residual 0.25m gap secured with 2 vertical pallets -->
      <rect x="503" y="39" width="19" height="100" fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-dasharray="3,2"/>
      <text x="242" y="93" text-anchor="middle" class="svg-title">15 Lengthwise (5 × 3 = 6.00 m)</text>
      <text x="474" y="68" text-anchor="middle" class="svg-label">16</text>
      <text x="474" y="119" text-anchor="middle" class="svg-label">17</text>
      <text x="280" y="160" text-anchor="middle" class="svg-dim">6.00 m + 0.80 m = 6.80 m used · 0.25 m residual gap → secure with 2 vertical Euro pallets</text>
    </svg>
  `,

  rackCrossVsLength: `
    <svg viewBox="0 0 560 205" class="diagram-svg" role="img" aria-label="Single-bay crosswise vs three-bay lengthwise rack storage">
      <rect x="0" y="0" width="560" height="205" rx="10" fill="var(--svg-bg)"/>
      <!-- Crosswise -->
      <text x="135" y="24" text-anchor="middle" class="svg-title">1-Bay Crosswise (Proportional)</text>
      <!-- Uprights (half-width proportional) -->
      <rect x="40" y="45" width="10" height="82" fill="var(--svg-ink)"/>
      <rect x="220" y="45" width="10" height="82" fill="var(--svg-ink)"/>
      <!-- Pallet 1200x800 -->
      <rect x="62" y="45" width="146" height="82" rx="3" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.8"/>
      <text x="135" y="83" text-anchor="middle" class="svg-label">Euro Pallet</text>
      <text x="135" y="99" text-anchor="middle" class="svg-dim">1200 × 800 mm</text>
      <text x="135" y="148" text-anchor="middle" class="svg-dim">L_RQ = 100 + 2·50 + 1200 = 1400 mm</text>
      <text x="135" y="166" text-anchor="middle" class="svg-dim">Depth = 800 mm · η_FQ = 85.7%</text>
      <text x="135" y="186" text-anchor="middle" class="svg-badge-warn">With 3m aisle: η_GQ = 29.8%</text>

      <!-- Lengthwise -->
      <text x="410" y="24" text-anchor="middle" class="svg-title">3-Bay Lengthwise (Proportional)</text>
      <rect x="285" y="42" width="10" height="100" fill="var(--svg-ink)"/>
      <rect x="525" y="42" width="10" height="100" fill="var(--svg-ink)"/>
      <rect x="303" y="42" width="66" height="100" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.6"/>
      <rect x="377" y="42" width="66" height="100" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.6"/>
      <rect x="451" y="42" width="66" height="100" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.6"/>
      <text x="336" y="95" text-anchor="middle" class="svg-label">800</text>
      <text x="410" y="95" text-anchor="middle" class="svg-label">800</text>
      <text x="484" y="95" text-anchor="middle" class="svg-label">800</text>
      <text x="410" y="160" text-anchor="middle" class="svg-dim">L_RL = 100 + 6·50 + 3·800 = 2800 mm · Depth = 1200</text>
      <text x="410" y="178" text-anchor="middle" class="svg-dim">η_FL = 85.7% · With 3m aisle: η_GL = 38.1% (Winner!)</text>
    </svg>
  `,

  turntableLimit: `
    <svg viewBox="0 0 560 205" class="diagram-svg" role="img" aria-label="Turntable layout and Limit Performance Diagram">
      <rect x="0" y="0" width="560" height="205" rx="10" fill="var(--svg-bg)"/>
      <!-- Left: Turntable schematic -->
      <text x="135" y="22" text-anchor="middle" class="svg-title">Turntable Split (λ → λ₁ + λ₂)</text>
      <rect x="25" y="96" width="65" height="36" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <circle cx="135" cy="114" r="40" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="2"/>
      <rect x="115" y="99" width="40" height="30" rx="2" fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-width="1.5"/>
      <rect x="180" y="96" width="65" height="36" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <rect x="117" y="34" width="36" height="36" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <text x="45" y="88" class="svg-label">λ →</text>
      <text x="200" y="88" class="svg-label">λ₁ → (cont.)</text>
      <text x="160" y="54" class="svg-label">↑ λ₂ (90°)</text>
      <text x="135" y="176" text-anchor="middle" class="svg-dim">λ₁ straight = continuous (high μ₁)</text>
      <text x="135" y="192" text-anchor="middle" class="svg-dim">λ₂ turning = discontinuous (low μ₂)</text>

      <!-- Right: Limit performance diagram -->
      <text x="415" y="22" text-anchor="middle" class="svg-title">Limit Performance Diagram (SoSe 2026)</text>
      <!-- Axes -->
      <line x1="315" y1="162" x2="525" y2="162" stroke="var(--svg-ink)" stroke-width="2"/>
      <line x1="315" y1="162" x2="315" y2="42" stroke="var(--svg-ink)" stroke-width="2"/>
      <!-- Feasible shaded triangle -->
      <polygon points="315,162 315,62 505,162" fill="var(--svg-fill-2)" opacity="0.65"/>
      <line x1="315" y1="62" x2="505" y2="162" stroke="var(--svg-rose)" stroke-width="2.5"/>
      <circle cx="315" cy="62" r="4" fill="var(--svg-rose)"/>
      <circle cx="505" cy="162" r="4" fill="var(--svg-rose)"/>
      <text x="322" y="56" class="svg-label">μ₂ = 213.0 LU/h</text>
      <text x="488" y="180" text-anchor="middle" class="svg-label">μ₁ = 1107.7 LU/h</text>
      <text x="380" y="138" text-anchor="middle" class="svg-dim">Feasible:</text>
      <text x="380" y="152" text-anchor="middle" class="svg-dim">λ₁/μ₁ + λ₂/μ₂ ≤ 1</text>
      <text x="302" y="45" text-anchor="end" class="svg-dim">λ₂</text>
      <text x="530" y="166" class="svg-dim">λ₁</text>
    </svg>
  `,

  converter90: `
    <svg viewBox="0 0 560 190" class="diagram-svg" role="img" aria-label="90 degree converter for Euro pallets vs small containers">
      <rect x="0" y="0" width="560" height="190" rx="10" fill="var(--svg-bg)"/>
      <!-- Euro Pallet Converter -->
      <text x="140" y="24" text-anchor="middle" class="svg-title">Euro Pallet 90° Converter (≤ 1000 kg)</text>
      <rect x="25" y="92" width="85" height="44" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <rect x="112" y="88" width="60" height="52" rx="4" fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-width="2"/>
      <rect x="120" y="34" width="44" height="52" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <text x="67" y="118" text-anchor="middle" class="svg-label">Roller →</text>
      <text x="142" y="112" text-anchor="middle" class="svg-dim">Liftable</text>
      <text x="142" y="125" text-anchor="middle" class="svg-dim">Chain</text>
      <text x="142" y="64" text-anchor="middle" class="svg-label">↑ Chain</text>
      <text x="140" y="162" text-anchor="middle" class="svg-dim">Conveyor change required (Roller → Chain)</text>
      <text x="140" y="178" text-anchor="middle" class="svg-dim">s_in = 1.4 m, s_out = 1.0 m → 319.43 LU/h</text>

      <!-- Small Container Converter -->
      <text x="420" y="24" text-anchor="middle" class="svg-title">Container 90° Converter (≤ 25 kg)</text>
      <rect x="305" y="92" width="85" height="44" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <rect x="392" y="88" width="56" height="52" rx="4" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="2"/>
      <rect x="400" y="34" width="40" height="52" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <line x1="448" y1="90" x2="448" y2="138" stroke="var(--svg-rose)" stroke-width="3.5"/>
      <text x="347" y="118" text-anchor="middle" class="svg-label">Belt →</text>
      <text x="420" y="116" text-anchor="middle" class="svg-dim">Belt/Stop</text>
      <text x="420" y="64" text-anchor="middle" class="svg-label">↑ Belt</text>
      <text x="420" y="162" text-anchor="middle" class="svg-dim">No conveyor type change required</text>
      <text x="420" y="178" text-anchor="middle" class="svg-dim">s_in = 0.5 m, s_out = 0.4 m → 2045.45 LU/h</text>
    </svg>
  `,

  hbwLoop: `
    <svg viewBox="0 0 560 215" class="diagram-svg" role="img" aria-label="3-aisle double-deep HBW with pre-zone conveyor loop">
      <rect x="0" y="0" width="560" height="215" rx="10" fill="var(--svg-bg)"/>
      <text x="280" y="20" text-anchor="middle" class="svg-title">3-Aisle Double-Deep HBW + Pre-Zone Loop (Roller & Lifting Chain)</text>
      <!-- 3 HBW Aisles on Left -->
      <g>
        <!-- Aisle 1 -->
        <rect x="25" y="34" width="195" height="16" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <rect x="25" y="52" width="195" height="18" fill="none" stroke="var(--svg-dim)" stroke-dasharray="3,2"/>
        <rect x="95" y="54" width="38" height="14" rx="2" fill="var(--svg-rose)" opacity="0.85"/>
        <text x="114" y="64" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">AS/RM 1</text>
        <rect x="25" y="72" width="195" height="16" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <!-- Aisle 2 -->
        <rect x="25" y="92" width="195" height="16" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <rect x="25" y="110" width="195" height="18" fill="none" stroke="var(--svg-dim)" stroke-dasharray="3,2"/>
        <rect x="135" y="112" width="38" height="14" rx="2" fill="var(--svg-rose)" opacity="0.85"/>
        <text x="154" y="122" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">AS/RM 2</text>
        <rect x="25" y="130" width="195" height="16" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <!-- Aisle 3 -->
        <rect x="25" y="150" width="195" height="16" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <rect x="25" y="168" width="195" height="18" fill="none" stroke="var(--svg-dim)" stroke-dasharray="3,2"/>
        <rect x="75" y="170" width="38" height="14" rx="2" fill="var(--svg-rose)" opacity="0.85"/>
        <text x="94" y="180" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">AS/RM 3</text>
        <rect x="25" y="188" width="195" height="14" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      </g>
      <!-- Handover chain spurs -->
      <g fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-width="1.3">
        <rect x="225" y="50" width="90" height="10"/>
        <rect x="225" y="64" width="90" height="10"/>
        <rect x="225" y="108" width="90" height="10"/>
        <rect x="225" y="122" width="90" height="10"/>
        <rect x="225" y="166" width="90" height="10"/>
        <rect x="225" y="180" width="90" height="10"/>
      </g>
      <!-- Main Loop: 2 Vertical Roller Conveyors + Top/Bottom Chain -->
      <rect x="318" y="40" width="26" height="156" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.8"/>
      <rect x="382" y="40" width="26" height="156" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.8"/>
      <rect x="318" y="34" width="90" height="14" fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <rect x="318" y="188" width="90" height="14" fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-width="1.6"/>
      <text x="331" y="122" text-anchor="middle" class="svg-label">↑</text>
      <text x="395" y="122" text-anchor="middle" class="svg-label">↓</text>
      <!-- Legend -->
      <text x="424" y="56" class="svg-label">Double-deep racks</text>
      <text x="424" y="72" class="svg-dim">Aisle ≈ 1.50 m</text>
      <text x="424" y="88" class="svg-dim">Pitch ≈ 6.57 m</text>
      <text x="424" y="114" class="svg-label">Loop (Roller, ~1.05 m)</text>
      <text x="424" y="130" class="svg-dim">Pallets lengthwise</text>
      <text x="424" y="156" class="svg-label">Spurs (Lifting Chain)</text>
      <text x="424" y="172" class="svg-dim">Pallets crosswise</text>
      <text x="424" y="188" class="svg-dim">I/O handover per aisle</text>
    </svg>
  `,

  asrmRackWall: `
    <svg viewBox="0 0 560 190" class="diagram-svg" role="img" aria-label="AS/RM rack wall parameter w = 1 and single vs dual command cycle">
      <rect x="0" y="0" width="560" height="190" rx="10" fill="var(--svg-bg)"/>
      <text x="280" y="20" text-anchor="middle" class="svg-title">AS/RM Rack Wall (w = 1) — Single vs. Dual Command Cycle</text>
      <!-- Rack grid -->
      <rect x="55" y="36" width="230" height="118" fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="2"/>
      <!-- Diagonal w=1 -->
      <line x1="55" y1="154" x2="285" y2="36" stroke="var(--svg-teal)" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="275" y="33" text-anchor="end" class="svg-label">w = (v_x/v_z)·(H/L) = 1</text>
      <!-- I/O point -->
      <circle cx="55" cy="154" r="6" fill="var(--svg-ink)"/>
      <text x="55" y="174" text-anchor="middle" class="svg-label">I/O (0,0)</text>
      <!-- P and P' -->
      <circle cx="155" cy="75" r="5" fill="var(--svg-rose)"/>
      <text x="155" y="65" text-anchor="middle" class="svg-label">P (Store)</text>
      <circle cx="235" cy="108" r="5" fill="var(--svg-amber)"/>
      <text x="245" y="124" text-anchor="middle" class="svg-label">P' (Retrieve)</text>
      <!-- Dual cycle path -->
      <path d="M 55 154 L 155 75 L 235 108 L 55 154" fill="none" stroke="var(--svg-rose)" stroke-width="2"/>
      <text x="38" y="96" text-anchor="end" class="svg-dim">H</text>
      <text x="170" y="174" text-anchor="middle" class="svg-dim">Rack Length L</text>

      <!-- Summary box on right -->
      <rect x="310" y="38" width="230" height="126" rx="8" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <text x="322" y="58" class="svg-title">Cycle Composition:</text>
      <text x="322" y="78" class="svg-dim">Single (1 LU):</text>
      <text x="322" y="94" class="svg-label">2·t_y + 2·E(t_l)   [⅔·L/v_x]</text>
      <text x="322" y="118" class="svg-dim">Dual (2 LUs):</text>
      <text x="322" y="134" class="svg-label">4·t_y + 2·E(t_l) + E(t_PP')</text>
      <text x="322" y="152" class="svg-dim">Saves ~23–25% cycle time per LU!</text>
    </svg>
  `,

  shuttleLift: `
    <svg viewBox="0 0 560 190" class="diagram-svg" role="img" aria-label="Shuttle-Lift storage system side view">
      <rect x="0" y="0" width="560" height="190" rx="10" fill="var(--svg-bg)"/>
      <text x="280" y="20" text-anchor="middle" class="svg-title">Shuttle-Lift System (Side View — 16-Step Storage + Retrieval)</text>
      <!-- I/O conveyors -->
      <rect x="20" y="112" width="56" height="18" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <text x="48" y="124" text-anchor="middle" class="svg-label">O-Point</text>
      <rect x="20" y="138" width="56" height="18" rx="3" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <text x="48" y="150" text-anchor="middle" class="svg-label">I-Point</text>
      <!-- Vertical Lift -->
      <rect x="92" y="36" width="44" height="126" rx="4" fill="var(--svg-fill-3)" stroke="var(--svg-amber)" stroke-width="2"/>
      <text x="114" y="96" text-anchor="middle" class="svg-label">Lift</text>
      <text x="114" y="112" text-anchor="middle" class="svg-dim">↕ Δs_z</text>
      <!-- Transfer Buffer -->
      <rect x="150" y="44" width="60" height="22" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <rect x="150" y="88" width="60" height="22" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <rect x="150" y="132" width="60" height="22" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <text x="180" y="59" text-anchor="middle" class="svg-dim">Buffer</text>
      <text x="180" y="103" text-anchor="middle" class="svg-dim">Buffer</text>
      <text x="180" y="147" text-anchor="middle" class="svg-dim">Buffer</text>
      <!-- Tiers & Shuttles -->
      <g>
        <line x1="220" y1="66" x2="530" y2="66" stroke="var(--svg-ink)" stroke-width="2"/>
        <line x1="220" y1="110" x2="530" y2="110" stroke="var(--svg-ink)" stroke-width="2"/>
        <line x1="220" y1="154" x2="530" y2="154" stroke="var(--svg-ink)" stroke-width="2"/>
        <!-- Slots -->
        <rect x="235" y="46" width="38" height="18" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <rect x="285" y="46" width="38" height="18" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <rect x="335" y="46" width="38" height="18" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <rect x="445" y="46" width="38" height="18" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
        <!-- Shuttle vehicles -->
        <rect x="385" y="48" width="46" height="16" rx="4" fill="var(--svg-rose)"/>
        <text x="408" y="59" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">Shuttle</text>
        <rect x="285" y="92" width="46" height="16" rx="4" fill="var(--svg-rose)"/>
        <text x="308" y="103" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">Shuttle</text>
      </g>
      <text x="375" y="176" text-anchor="middle" class="svg-dim">Horizontal slots x = 1, 2, …, n_x (pitch Δs_x) · Lift handles vertical, Shuttle handles horizontal</text>
    </svg>
  `,

  opsNest: `
    <svg viewBox="0 0 560 195" class="diagram-svg" role="img" aria-label="Station or Nest picking principle with roller conveyors vs AMRs">
      <rect x="0" y="0" width="560" height="195" rx="10" fill="var(--svg-bg)"/>
      <!-- Variant 1: Roller Conveyors -->
      <text x="140" y="22" text-anchor="middle" class="svg-title">Variant 1: Roller Conveyors</text>
      <g fill="var(--svg-fill-1)" stroke="var(--svg-accent)" stroke-width="1.3">
        <rect x="22" y="36" width="72" height="36" rx="4"/>
        <rect x="104" y="36" width="72" height="36" rx="4"/>
        <rect x="186" y="36" width="72" height="36" rx="4"/>
        <rect x="22" y="122" width="72" height="36" rx="4"/>
        <rect x="104" y="122" width="72" height="36" rx="4"/>
        <rect x="186" y="122" width="72" height="36" rx="4"/>
      </g>
      <text x="58" y="58" text-anchor="middle" class="svg-dim">Zone 1</text>
      <text x="140" y="58" text-anchor="middle" class="svg-dim">Zone 2</text>
      <text x="222" y="58" text-anchor="middle" class="svg-dim">Zone 3</text>
      <text x="58" y="144" text-anchor="middle" class="svg-dim">Zone 6</text>
      <text x="140" y="144" text-anchor="middle" class="svg-dim">Zone 5</text>
      <text x="222" y="144" text-anchor="middle" class="svg-dim">Zone 4</text>
      <!-- Central conveyor -->
      <rect x="22" y="84" width="236" height="26" rx="3" fill="var(--svg-fill-2)" stroke="var(--svg-teal)" stroke-width="1.8"/>
      <text x="140" y="101" text-anchor="middle" class="svg-label">Roller Conveyor (Totes →)</text>

      <!-- Variant 2: AMRs -->
      <text x="420" y="22" text-anchor="middle" class="svg-title">Variant 2: AMRs (Robot-to-Zone)</text>
      <g fill="none" stroke="var(--svg-accent)" stroke-dasharray="4,3" stroke-width="1.4">
        <rect x="305" y="36" width="74" height="58" rx="6"/>
        <rect x="387" y="36" width="74" height="58" rx="6"/>
        <rect x="469" y="36" width="74" height="58" rx="6"/>
      </g>
      <text x="342" y="54" text-anchor="middle" class="svg-dim">Nest 1</text>
      <text x="424" y="54" text-anchor="middle" class="svg-dim">Nest 2</text>
      <text x="506" y="54" text-anchor="middle" class="svg-dim">Nest 3</text>
      <circle cx="342" cy="74" r="8" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <circle cx="424" cy="74" r="8" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <circle cx="506" cy="74" r="8" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <!-- AMRs + Base -->
      <rect x="345" y="108" width="44" height="20" rx="4" fill="var(--svg-amber)"/>
      <text x="367" y="122" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">AMR</text>
      <rect x="455" y="108" width="44" height="20" rx="4" fill="var(--svg-amber)"/>
      <text x="477" y="122" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">AMR</text>
      <rect x="375" y="138" width="96" height="22" rx="4" fill="var(--svg-fill-2)" stroke="var(--svg-teal)"/>
      <text x="423" y="153" text-anchor="middle" class="svg-label">Base / Dispatch</text>
      <text x="280" y="182" text-anchor="middle" class="svg-dim">Benefit: Automated zone-to-zone transport → pickers only walk short distances inside their zone</text>
    </svg>
  `,

  abcCurve: `
    <svg viewBox="0 0 560 185" class="diagram-svg" role="img" aria-label="ABC cumulative access frequency curve">
      <rect x="0" y="0" width="560" height="185" rx="10" fill="var(--svg-bg)"/>
      <text x="280" y="20" text-anchor="middle" class="svg-title">ABC Analysis: Cumulative Access Frequency (70% / 20% / 10%)</text>
      <!-- Axes -->
      <line x1="65" y1="150" x2="310" y2="150" stroke="var(--svg-ink)" stroke-width="2"/>
      <line x1="65" y1="150" x2="65" y2="36" stroke="var(--svg-ink)" stroke-width="2"/>
      <!-- Curve: (0,0)->(10%,70%)->(30%,90%)->(100%,100%) -->
      <path d="M 65 150 Q 82 78, 90 74 Q 115 55, 138 52 L 300 42" fill="none" stroke="var(--svg-accent)" stroke-width="3"/>
      <circle cx="90" cy="74" r="4" fill="var(--svg-rose)"/>
      <circle cx="138" cy="52" r="4" fill="var(--svg-amber)"/>
      <circle cx="300" cy="42" r="4" fill="var(--svg-teal)"/>
      <!-- Dashed guides -->
      <line x1="90" y1="74" x2="90" y2="150" stroke="var(--svg-rose)" stroke-dasharray="3,2"/>
      <line x1="138" y1="52" x2="138" y2="150" stroke="var(--svg-amber)" stroke-dasharray="3,2"/>
      <text x="78" y="166" text-anchor="middle" class="svg-label">A (10%)</text>
      <text x="118" y="166" text-anchor="middle" class="svg-label">B (+20%)</text>
      <text x="220" y="166" text-anchor="middle" class="svg-label">C (+70%)</text>
      <text x="58" y="78" text-anchor="end" class="svg-dim">70%</text>
      <text x="58" y="55" text-anchor="end" class="svg-dim">90%</text>
      <text x="58" y="42" text-anchor="end" class="svg-dim">100%</text>

      <!-- Zoning table on right -->
      <rect x="335" y="38" width="205" height="122" rx="8" fill="var(--svg-fill-1)" stroke="var(--svg-accent)"/>
      <text x="348" y="58" class="svg-title">4 ABC Zoning Layouts:</text>
      <text x="348" y="78" class="svg-dim">• Segment: short path, easy split</text>
      <text x="348" y="96" class="svg-dim">• Radial: short path, high congestion</text>
      <text x="348" y="114" class="svg-dim">• Strip: short path, high congestion</text>
      <text x="348" y="132" class="svg-dim">• Edge: very short path, pairs w/</text>
      <text x="356" y="148" class="svg-dim">midpoint routing heuristic</text>
    </svg>
  `
};
