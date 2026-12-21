window.LS_DATA = window.LS_DATA || {};
window.LS_DATA.cards = window.LS_DATA.cards || [];

window.LS_DATA.cards.push(
  {
    id: "ch4-01",
    chapter: 4,
    slides: "Ch. 4 · Slides 3–5, 15–16",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core VDI 2411 / DIN 30781 Definitions",
    question: "Define Transport, Material Flow, Conveying, Source, and Drain/Sink (DIN 30781 / VDI 2411), and list the 4 core warehouse tasks and 5 conveyor tasks.",
    answerHtml: `
      <ul>
        <li><strong>Transport (DIN 30781):</strong> Relocation of persons and/or goods by manual or technical means.</li>
        <li><strong>Material Flow (VDI 2411):</strong> Chaining of all processes involved in extracting, processing, and distributing goods within internal plant areas.</li>
        <li><strong>Conveying (VDI 2411):</strong> Movement of work objects within a system from a <strong>Source</strong> (origin) to a <strong>Drain / Sink</strong> (destination).</li>
      </ul>
      <p><strong>4 Core Warehouse Tasks:</strong> Time bridging (<em>Stocking, Buffering</em>) &amp; Composition change (<em>Distribution, Collection</em>).</p>
      <p><strong>5 Conveyor System Tasks:</strong> Conveying, Buffering/Storing, Distributing (1 → n), Collecting (n → 1), and Sorting (sequencing).</p>
    `
  },
  {
    id: "ch4-02",
    chapter: 4,
    slides: "Ch. 4 · Slides 7–8, 17",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Storage Classification",
    question: "What are the 3 warehouse height classes, and how are storage means for general cargo systematically classified?",
    answerHtml: `
      <p><strong>Warehouse Height Classes:</strong> <strong>Flat stores</strong> (≤ 7 m) · <strong>High flat stores</strong> (7–12 m) · <strong>High-bay warehouses / HBW</strong> (&gt; 12 m).</p>
      <table class="card-table">
        <thead><tr><th>Main Group</th><th>Sub-Group</th><th>Examples</th></tr></thead>
        <tbody>
          <tr><td><strong>Ground storage (static)</strong></td><td>Block / Line</td><td>Floor block storage (beverages, paper reels), floor line storage</td></tr>
          <tr><td><strong>Rack storage (static)</strong></td><td>Block rack</td><td>Drive-in, drive-through, push-back, Orbiter, satellite warehouse, AutoStore</td></tr>
          <tr><td><strong>Rack storage (static)</strong></td><td>Line rack</td><td>Pallet racks, HBW/AS-RS, shelving, container/ASPW, shuttles, cantilever, honeycomb</td></tr>
          <tr><td><strong>Rack storage (dynamic)</strong></td><td>Fixed rack / moving LU</td><td>Gravity flow racks (large &amp; small LUs), roll pallet warehouse</td></tr>
          <tr><td><strong>Rack storage (dynamic)</strong></td><td>Moving rack / fixed LU</td><td>Mobile racks/shelving, vertical carousel, Vertical Lift Module (Lean Lift)</td></tr>
          <tr><td><strong>Storage on conveyors</strong></td><td>Continuous / Discontinuous</td><td>Accumulation roller conveyor / Trailer</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch4-03",
    chapter: 4,
    slides: "Ch. 4 · Slides 21–22, 27–28",
    priority: "high",
    type: "formula",
    exams: ["WiSe2023", "SoSe2024"],
    examDetail: "WiSe 2023/24 Task 2 (14 pts) · SoSe 2024 Task 3 (14 pts)",
    question: "State the 3 warehouse utilization key figures (K_A, K_V, K_U) and explain how Fixed vs. Free (Chaotic) storage assignment changes required order-size space.",
    answerHtml: `
      <div class="formula-box">
        Area utilization:      K_A (η_F) = A_N / A   (used goods area / total floor area incl. aisles)<br>
        Volume utilization:    K_V (η_V) = V_N / V   (used goods volume / total space incl. aisles)<br>
        Capacity utilization:  K_U = N_U / N         (occupied slots / total storage slots)
      </div>
      <ul>
        <li><strong>Fixed Storage Assignment:</strong> Each SKU has dedicated slots → must reserve <strong>100% of order size</strong> (+ safety stock + seasonal peaks).</li>
        <li><strong>Free (Chaotic) Storage Assignment:</strong> Any free slot can be used → only <strong>50% of order size</strong> needed on average (peaks offset across SKUs), plus a small <em>disposition reserve</em> for smooth allocation.</li>
      </ul>
    `
  },
  {
    id: "ch4-04",
    chapter: 4,
    slides: "Ch. 4 · Slides 76–77",
    priority: "tested",
    type: "concept",
    exams: ["WiSe2022"],
    examDetail: "WiSe 2022/23 Task 3 (5 pts)",
    question: "Define the standard rack warehouse designations and coordinate notation (ten Hompel & Heidenblut).",
    answerHtml: `
      <ul>
        <li><strong>Single rack</strong> (1 row deep) vs. <strong>Double rack</strong> (2 rows back-to-back).</li>
        <li><strong>Shelf row (aisle face)</strong> → <strong>Shelf column (x)</strong> → <strong>Shelf level (z)</strong>.</li>
        <li><strong>Shelf bay (field):</strong> Section between two adjacent uprights (e.g., holding 1, 2, or 3 pallets).</li>
        <li><strong>Shelf space / compartment:</strong> Single storage slot holding 1 loading unit.</li>
        <li><strong>Rack aisle / lane:</strong> Working aisle between two opposing rack faces; <strong>Main course</strong> connects aisles; <strong>Transfer station (I/O point)</strong> sits at aisle head.</li>
        <li><strong>Coordinate example:</strong> <code>(Row 6, Column 1, Level 5) → (6, 1, 5)</code>.</li>
      </ul>
    `
  },
  {
    id: "ch4-05",
    chapter: 4,
    slides: "Ch. 4 · Slides 78–79, 85–92",
    priority: "high",
    type: "concept",
    exams: ["SoSe2023", "SoSe2026"],
    examDetail: "SoSe 2023 Task 5 (20 pts) · SoSe 2026 Task 2 (17 pts)",
    question: "Compare lengthwise vs. crosswise Euro pallet storage in pallet racks. What rack accessories are required for crosswise storage and why are they unnecessary for lengthwise storage?",
    answerHtml: `
      <ul>
        <li><strong>Lengthwise storage:</strong> Narrow side (<strong>800 mm</strong>) faces the aisle; depth = <strong>1,200 mm</strong>. Allows 3 pallets per ~2.8–2.9 m bay and gives <strong>~8% higher aisle-relative area utilization</strong> because a deeper rack dilutes the fixed forklift aisle width!</li>
        <li><strong>Crosswise storage:</strong> Long side (<strong>1,200 mm</strong>) faces the aisle; depth = <strong>800 mm</strong>. Better picking access to long side, lower aisle-relative utilization.</li>
        <li><strong>Required Accessory for Crosswise Storage (4 exam pts):</strong> <strong>Depth support bars</strong> — or closed decking (wire mesh, planks, boards) — are mandatory because the Euro pallet runners run <em>parallel</em> to the rack beams and could slip/fall through if shifted slightly.</li>
        <li><strong>Why not needed in Lengthwise Storage:</strong> The Euro pallet's 3 bottom runners rest <strong>perpendicular</strong> across both front and rear load beams, preventing fall-through.</li>
      </ul>
      <p><strong>Safety gear:</strong> Upright/corner collision guards, crash barriers, slide-through protection; always distinguish <em>shelf load</em> (per beam level) vs. <em>bay load</em> (total per bay).</p>
    `
  },
  {
    id: "ch4-06",
    chapter: 4,
    slides: "Ch. 4 · Slides 78–79",
    priority: "high",
    type: "diagram",
    diagramKey: "rackCrossVsLength",
    exams: ["SoSe2026"],
    examDetail: "SoSe 2026 Task 2 (17 pts)",
    question: "Worked Exam (SoSe 2026): Compare η_F of 1-bay crosswise vs. 3-bay lengthwise Euro pallet storage using PROPORTIONAL uprights (b_St = 100 mm, S_B = 50 mm, gap between LUs = 2·S_B). Then include a B_G = 3,000 mm forklift aisle (racks on both sides). Which wins?",
    answerHtml: `
      <p><strong>Key Rule — Proportional Uprights:</strong> Each bay shares its left and right uprights with neighbors → count <strong>1 × b_St = 100 mm</strong> per bay!</p>
      <ol>
        <li><strong>1-Bay Crosswise (1 pallet, 1200 mm wide, 800 mm deep):</strong><br>
          <code>L_RQ = 1·100 + 2·50 + 1·1200 = 1,400 mm</code> → <code>η_FQ = 1200 / 1400 = <strong>85.7%</strong></code>.<br>
          With 3,000 mm aisle (2 racks): <code>G_B = 2·800 + 3000 = 4,600 mm</code>.<br>
          <code>η_GQ = (2 × 1200 × 800) / (1400 × 4600) = <strong>29.8%</strong></code>.</li>
        <li><strong>3-Bay Lengthwise (3 pallets, 800 mm wide, 1200 mm deep):</strong><br>
          <code>L_RL = 1·100 + 6·50 + 3·800 = 2,800 mm</code> → <code>η_FL = 2400 / 2800 = <strong>85.7%</strong></code>.<br>
          With 3,000 mm aisle (2 racks): <code>G_B = 2·1200 + 3000 = 5,400 mm</code>.<br>
          <code>η_GL = (6 × 1200 × 800) / (2800 × 5400) = <strong>38.1%</strong></code>.</li>
        <li><strong>Decision:</strong> Choose <strong>Lengthwise storage</strong> (~8.3 percentage points higher space utilization: 38.1% vs. 29.8%).</li>
      </ol>
    `,
    tip: "READ CAREFULLY ON EXAM DAY! SoSe 2026 asked for PROPORTIONAL uprights (1·b_St), whereas SoSe 2023 asked to include ALL FOUR uprights (2·b_St)!"
  },
  {
    id: "ch4-07",
    chapter: 4,
    slides: "Ch. 4 · Slides 78–79",
    priority: "high",
    type: "formula",
    exams: ["SoSe2023"],
    examDetail: "SoSe 2023 Task 5 (20 pts)",
    question: "Worked Exam (SoSe 2023): Compare 2-bay crosswise vs. 3-bay lengthwise Euro pallet storage including ALL 4 uprights (2·b_St per bay; b_St = 100 mm, S_B = 50 mm, B_G = 3,000 mm).",
    answerHtml: `
      <ol>
        <li><strong>2-Bay Crosswise (all uprights = 2·b_St):</strong><br>
          <code>L_RQ = 2·100 + 4·50 + 2·1200 = 2,800 mm</code> → <code>η_FQ = 2400 / 2800 = <strong>85.7%</strong></code>.<br>
          With aisle (<code>G_B = 2·800 + 3000 = 4,600 mm</code>): <code>η_GQ = (4 × 1200 × 800) / (2800 × 4600) = <strong>29.8%</strong></code>.</li>
        <li><strong>3-Bay Lengthwise (all uprights = 2·b_St):</strong><br>
          <code>L_RL = 2·100 + 6·50 + 3·800 = 2,900 mm</code> → <code>η_FL = 2400 / 2900 = <strong>82.7%</strong></code>.<br>
          With aisle (<code>G_B = 2·1200 + 3000 = 5,400 mm</code>): <code>η_GL = (6 × 1200 × 800) / (2900 × 5400) = <strong>36.8%</strong></code>.</li>
      </ol>
      <p>Notice: Even though crosswise wins on bay-only utilization (85.7% vs. 82.7%), <strong>lengthwise still decisively wins once the forklift aisle is included</strong> (36.8% vs. 29.8%)!</p>
    `
  },
  {
    id: "ch4-08",
    chapter: 4,
    slides: "Ch. 4 · Slides 128–131, 138",
    priority: "tested",
    type: "formula",
    exams: ["WiSe2019", "SoSe2020"],
    examDetail: "WiSe 2019/20 Task 5 (14 pts) · SoSe 2020 Task 5 (14 pts — exact repeat)",
    question: "Worked Exam (WiSe 2019/20 & SoSe 2020): Dimension 1 aisle of a double-deep compact Euro pallet rack (2-slot bays, 40 slots/level, uprights 100×100 mm, reach truck with 2.30 m telescopic fork, working aisle A_ST = 1.90 m). Find total aisle dimensions and floor area.",
    answerHtml: `
      <ol>
        <li><strong>Layout:</strong> 40 slots/level ÷ (2 sides × 2 deep) = 10 lengthwise pallet columns → <strong>5 two-slot bays</strong> per rack row.</li>
        <li><strong>Bay (module) length along aisle:</strong><br>
          <code>RM_L = 100 + 50 + 800 + 100 + 800 + 50 = <strong>1,900 mm</strong></code></li>
        <li><strong>Total rack row length (5 modules + 1 closing upright):</strong><br>
          <code>RZ_L = 5 × 1,900 + 100 = <strong>9,600 mm (9.60 m)</strong></code></li>
        <li><strong>Double-deep module depth (2 pallets + inter-pallet gap + ½ back-to-back gap):</strong><br>
          <code>MT = 1200 + 100 + 1200 + 50 = <strong>2,550 mm</strong></code></li>
        <li><strong>Total aisle width &amp; area</strong> <em>(do NOT add extra truck clearance — already inside A_ST!)</em>:<br>
          <code>G_B = 2 × 2,550 + 1,900 = <strong>7,000 mm (7.00 m)</strong></code> → Area = <code>9.60 × 7.00 = <strong>67.20 m²</strong></code>.</li>
      </ol>
    `
  },
  {
    id: "ch4-09",
    chapter: 4,
    slides: "Ch. 4 · Slides 78–79",
    priority: "tested",
    type: "table",
    exams: ["SoSe2021", "SoSe2022"],
    examDetail: "SoSe 2021 Task 6 (23 pts) · SoSe 2022 Task 2 (25 pts)",
    question: "Worked Exam (SoSe 2022): How do area utilization (η_F) and space utilization (η_R) improve from 1-slot to 2-slot to 3-slot storage (240 Euro pallets, 12/row × 5 high, 2 aisles, h_T = 0.15 m, A_ST = 3.10 m)?",
    answerHtml: `
      <p>Fewer uprights along the rack row shorten total rack width (12.75 m → 11.85 m → 11.55 m) while system depth (11.20 m) and height (6.35 m; bottom level on floor without beam) stay constant:</p>
      <table class="card-table">
        <thead><tr><th>Parameter</th><th>1-Slot (12 bays)</th><th>2-Slot (6 bays)</th><th>3-Slot (4 bays)</th></tr></thead>
        <tbody>
          <tr><td>Module width [m]</td><td>1.05</td><td>1.95</td><td>2.85</td></tr>
          <tr><td>Total system width [m]</td><td>12.75</td><td>11.85</td><td>11.55</td></tr>
          <tr><td><strong>Area utilization η_F</strong></td><td><strong>32.3%</strong></td><td><strong>34.7%</strong></td><td><strong>35.6%</strong></td></tr>
          <tr><td><strong>Space utilization η_R</strong></td><td><strong>26.7%</strong></td><td><strong>28.7%</strong></td><td><strong>29.5%</strong></td></tr>
        </tbody>
      </table>
      <p><strong>Takeaway:</strong> Multi-slot bays eliminate intermediate uprights, improving both η_F and η_R (at the cost of stronger/thicker horizontal load beams).</p>
    `
  },
  {
    id: "ch4-10",
    chapter: 4,
    slides: "Ch. 4 · Slides 97–113",
    priority: "tested",
    type: "table",
    exams: ["SoSe2019"],
    examDetail: "SoSe 2019 Task 5 (14 pts — Satellite warehouse)",
    question: "Compare Static Block Rack Storage systems: Drive-In, Drive-Through, Push-Back, Semi-Automated Orbiter, Satellite Warehouse, and AutoStore (including LIFO vs. FIFO).",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>System</th><th>Strategy</th><th>Key Features &amp; Best Use</th></tr></thead>
        <tbody>
          <tr><td><strong>Drive-In Rack</strong></td><td><strong>LIFO</strong></td><td>Forklift drives into channel from 1 side; large qty/SKU, few SKUs, pressure-sensitive/non-stackable goods.</td></tr>
          <tr><td><strong>Drive-Through Rack</strong></td><td><strong>FIFO</strong></td><td>Open on both ends (load one side, pick other); e.g., shipping staging (1 truckload/channel).</td></tr>
          <tr><td><strong>Push-Back Rack</strong></td><td><strong>LIFO</strong></td><td>Nested wheeled trolleys on inclined rails; forklift pushes pallets back; <strong>each level usable independently</strong>.</td></tr>
          <tr><td><strong>Orbiter (Semi-Auto)</strong></td><td>LIFO/FIFO</td><td>Channel shuttle moved by standard forklift; Power Caps (6–24 s charge), up to 1,500 kg, deep-freeze capable.</td></tr>
          <tr><td><strong>Satellite Warehouse</strong></td><td><strong>LIFO</strong></td><td>SRM (or Lift + Shuttle + Orbiter) carries satellite into channel; very high space use, lower throughput than single-deep HBW.</td></tr>
          <tr><td><strong>AutoStore</strong></td><td>LIFO (dig)</td><td>Ultra-compact aluminum bin grid; robots on top grid retrieve stacked bins (small parts, e-commerce).</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch4-11",
    chapter: 4,
    slides: "Ch. 4 · Slides 115–124",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Dynamic Rack Storage",
    question: "Compare Dynamic Block Rack Storage systems: Gravity Flow Racks (large & small LUs), Roll Pallet Warehouse, and Mobile Rack Systems.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>System</th><th>Motion</th><th>Strategy &amp; Application</th></tr></thead>
        <tbody>
          <tr><td><strong>Gravity Flow Rack (Large LUs)</strong></td><td>Fixed rack, moving LU</td><td><strong>FIFO</strong>; inclined support rollers; heavy goods, medium–large qty/SKU, few SKUs, distribution/shipping.</td></tr>
          <tr><td><strong>Flow Rack (Small LUs)</strong></td><td>Fixed rack, moving LU</td><td><strong>FIFO</strong>; roller tracks for boxes/totes; ideal for fast-moving <strong>A-items</strong> in order picking (replenish rear, pick front).</td></tr>
          <tr><td><strong>Roll Pallet Warehouse</strong></td><td>Fixed rack, moving LU</td><td>Inclined rails or coupled carriers + Lift &amp; Shuttle; higher space use than HBW, independent of LU base shape.</td></tr>
          <tr><td><strong>Mobile Rack / Shelving</strong></td><td>Moving rack, fixed LU</td><td>Rows on floor rails open only 1 working aisle at a time; medium–high SKUs, <strong>low S/R throughput</strong> (e.g., deep-freeze stores).</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch4-12",
    chapter: 4,
    slides: "Ch. 4 · Slide 196",
    priority: "tested",
    type: "concept",
    exams: ["WiSe2022"],
    examDetail: "WiSe 2022/23 Task 6 (10 pts)",
    question: "Describe the structure, working principle, and key advantages of a Tower Rack / Vertical Lift Module (Lean Lift®).",
    answerHtml: `
      <p><strong>Structure &amp; Working Principle:</strong> Two opposing vertical single racks house self-supporting trays arranged on a fine vertical grid. A central vertical extractor/carriage (4-chain drive) automatically retrieves and stores trays to one or more ergonomic operator openings (with safety light barriers).</p>
      <p><strong>Key Advantages:</strong></p>
      <ul>
        <li><strong>Goods-to-person principle:</strong> Eliminates operator walking time; ergonomic waist-height presentation.</li>
        <li><strong>Height-optimized storage:</strong> Light barriers measure item height on every storage cycle and assign the tightest vertical slot → massive floor-space savings.</li>
        <li><strong>Removable trays:</strong> Entire trays can be removed as kits/buffers for production or assembly workstations.</li>
      </ul>
    `
  },
  {
    id: "ch4-13",
    chapter: 4,
    slides: "Ch. 4 · Slides 205–209",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Long-Goods Storage",
    question: "What specialized rack types and industrial trucks are used for long goods (bars, pipes, timber, sheet metal)?",
    answerHtml: `
      <ul>
        <li><strong>Honeycomb Shelf (Cassette Rack):</strong> Long goods stored longitudinally in pull-out cassettes/drawers; served by overhead crane or lift; small–medium qty &amp; SKUs.</li>
        <li><strong>Cantilever Rack:</strong> Open horizontal arms (often movable/adjustable) without front uprights → stores long profiles and sheet materials across small–large assortments.</li>
        <li><strong>Side Loader:</strong> Fork mounted laterally along the side; mainly used in <em>open/outdoor storage</em> and for side-loading trailers/railcars.</li>
        <li><strong>Four-Way Forklift:</strong> Wheels pivot 90° to travel sideways down narrow aisles with long loads; mainly used <em>inside warehouse buildings</em>.</li>
      </ul>
    `
  },
  {
    id: "ch4-14",
    chapter: 4,
    slides: "Ch. 4 · Slides 30–43, 128–135",
    priority: "tested",
    type: "table",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 6 · Core Industrial Trucks",
    question: "Compare Low-Lift Pallet Truck, Counterbalance Forklift, Reach Truck, and Narrow-Aisle Truck (Man-Down vs. Man-Up), plus the 4 forced guidance methods.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Truck Type</th><th>Lift Height / Payload</th><th>Aisle &amp; Key Design Principle</th></tr></thead>
        <tbody>
          <tr><td><strong>Low-Lift Truck</strong></td><td>Floor / ≤ 2 t</td><td>Optional initial lift for ramps &amp; double-deck pallet transport.</td></tr>
          <tr><td><strong>Counterbalance Forklift</strong></td><td>~8.5 m / ≤ 8 t (18 t spec.)</td><td>Aisle <strong>≥ 3.0 m</strong>; load outside wheelbase → battery counterweight; mast tilts <strong>3° fwd</strong> (pick) / <strong>6–10° back</strong> (drive).</td></tr>
          <tr><td><strong>Reach Truck</strong></td><td>~10–13 m / &lt; 2 t</td><td>Narrower aisle; mast/forks retract CoG <strong>inside wheelbase</strong> → smaller counterweight; optional telescopic forks for double-deep.</td></tr>
          <tr><td><strong>Narrow-Aisle Truck</strong></td><td>≤ 15.5 m / ≤ 1.6 t</td><td>Very narrow aisle (~1.6–1.9 m); <strong>Man-Down</strong> (swivel/telescopic fork) vs. <strong>Man-Up</strong> (cab lifts for picking).</td></tr>
        </tbody>
      </table>
      <p><strong>4 Mandatory Forced Guidance Methods (Narrow-Aisle):</strong> (1) Mechanical (rail/roller), (2) Inductive (floor wire), (3) Optical (floor line), (4) Laser navigation (+ aisle-free detection &amp; end-of-aisle forced braking for simultaneous x/z travel).</p>
    `
  },
  {
    id: "ch4-15",
    chapter: 4,
    slides: "Ch. 4 · Slides 44–47 (VDI 2510 / ASR)",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2021"],
    examDetail: "SoSe 2021 Task 3 (5 pts)",
    question: "How are minimum traffic road/aisle widths for industrial trucks (v ≤ 20 km/h) calculated under VDI 2510 / ASR? Solve SoSe 2021 (two-way low traffic ≤ 10/h, vehicle 1,200 mm, load 1,139 mm).",
    answerHtml: `
      <div class="formula-box">
        One-way traffic:   B = a_L + 2·z₁        (2·z₁ = 2 × 0.50 m = 1.00 m)<br>
        Two-way traffic:   B = 2·a_L + 2·z₁ + z₂  (2·z₁ = 1.00 m, z₂ = 0.40 m → +1.40 m)<br>
        Low traffic volume: combined allowance reducible to 2·z₁ + z₂ = <strong>1.10 m</strong><br>
        Shared pedestrian:  z₁ = 0.75 m per side (+ pedestrian width a_P)
      </div>
      <p><strong>SoSe 2021 Worked Check:</strong> Maximum width <code>a_L = max(1.20 m, 1.139 m) = 1.20 m</code>. Two-way low traffic (≤ 10/h) → <code>B = 2 × 1.20 m + 1.10 m = <strong>3.50 m</strong></code> (standard two-way would be <code>2.40 + 1.40 = 3.80 m</code>).</p>
    `
  },
  {
    id: "ch4-16",
    chapter: 4,
    slides: "Ch. 4 · Slides 53, 159–161",
    priority: "high",
    type: "table",
    exams: ["SoSe2019", "WiSe2025", "SoSe2026"],
    examDetail: "SoSe 2019 Task 6 (9 pts) · Used in every throughput calculation",
    question: "Differentiate Continuous vs. Discontinuous Conveyors on key criteria and state the exact throughput formula for each.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Criterion</th><th>Continuous Conveyor</th><th>Discontinuous Conveyor</th></tr></thead>
        <tbody>
          <tr><td><strong>Material stream</strong></td><td>Steady, continuous flow</td><td>Cyclic / batch / intermittent</td></tr>
          <tr><td><strong>Loading / unloading</strong></td><td>During operation (no stop needed)</td><td>Must stop at source/sink for transfer</td></tr>
          <tr><td><strong>LHD availability</strong></td><td>Always (or almost always) ready</td><td>Must return empty after each trip</td></tr>
          <tr><td><strong>Flexibility / layout</strong></td><td>Fixed installation (obstacles, low flexibility)</td><td>High flexibility (forklifts, AGVs, shuttles)</td></tr>
          <tr><td><strong>Throughput formula</strong></td><td><code>Q = v / e</code> [pcs/s] (× 3600 for pcs/h)</td><td><code>Q = z · C · (3600 / T_c)</code> [pcs/h]</td></tr>
        </tbody>
      </table>
      <p><em>Symbols:</em> <code>v</code> = conveying speed [m/s], <code>e</code> = center-to-center unit spacing [m], <code>z</code> = number of vehicles, <code>C</code> = vehicle capacity [LU], <code>T_c</code> = mean cycle time [s].</p>
    `
  },
  {
    id: "ch4-17",
    chapter: 4,
    slides: "Ch. 4 · Slides 54–55 (On Exam Formula Sheet)",
    priority: "high",
    type: "formula",
    exams: ["SoSe2026", "SoSe2023", "WiSe2022", "SoSe2022", "SoSe2018"],
    examDetail: "Provided on Formula Sheet · Tested in 5+ exams (12–28 pts)",
    question: "State the Start-Stop Travel Duration formula T_travel(s) for discontinuous conveyors. What physical threshold separates the two cases?",
    answerHtml: `
      <div class="formula-box">
        Threshold distance:   s_crit = v_max² / a<br><br>
        Case 1 (Triangular — never reaches v_max):  if s &lt; v_max² / a  ⇒  T_travel(s) = 2 · √(s / a)<br>
        Case 2 (Trapezoidal — reaches v_max):       if s ≥ v_max² / a  ⇒  T_travel(s) = (s / v_max) + (v_max / a)
      </div>
      <ul>
        <li><strong>Physical meaning:</strong> Acceleration distance to reach <em>v_max</em> is <code>v_max²/(2a)</code>, and braking takes another <code>v_max²/(2a)</code> → total minimum distance to touch <em>v_max</em> is <code>v_max²/a</code>.</li>
        <li><strong>Always check <code>v_max² / a</code> FIRST</strong> before plugging into the formula!</li>
        <li>If acceleration and braking differ, <em>a</em> is their harmonic mean: <code>2 / (1/a_accel + 1/a_brake)</code>.</li>
      </ul>
    `
  },
  {
    id: "ch4-18",
    chapter: 4,
    slides: "Ch. 4 · Slides 163, 182–187",
    priority: "high",
    type: "table",
    exams: ["WiSe2025", "SoSe2026"],
    examDetail: "Core Branching & Sorting Matrix (WiSe 2025 T5, SoSe 2026 T4)",
    question: "Which conveyor branching/sorting elements operate CONTINUOUSLY vs. DISCONTINUOUSLY in the straight and turning directions?",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Element</th><th>Straight Direction</th><th>Turning / Branching Direction</th></tr></thead>
        <tbody>
          <tr><td><strong>Turntable</strong></td><td>Continuous (high throughput)</td><td><strong>Discontinuous</strong> (low throughput)</td></tr>
          <tr><td><strong>90° Converter / Corner Transfer</strong></td><td>Continuous (high throughput)</td><td><strong>Discontinuous</strong> (low throughput)</td></tr>
          <tr><td><strong>Pusher</strong></td><td>Continuous</td><td><strong>Discontinuous</strong></td></tr>
          <tr><td><strong>90° Carrier Chain Ejector</strong></td><td>Continuous</td><td><strong>Discontinuous</strong> (wait for chains to lower)</td></tr>
          <tr><td><strong>45° Carrier / Swivel Switch</strong></td><td>Continuous</td><td><strong>Continuous</strong></td></tr>
          <tr><td><strong>Sorting Switch / Belt Transfer / Swivel-Roller Sorter</strong></td><td>Continuous</td><td><strong>Continuous</strong> (all directions!)</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch4-19",
    chapter: 4,
    slides: "Ch. 4 · Slide 182",
    priority: "high",
    type: "diagram",
    diagramKey: "converter90",
    exams: ["WiSe2025"],
    examDetail: "WiSe 2025 Task 5 (20 pts)",
    question: "Worked Exam (WiSe 2025): Compare a 90° corner transfer unit (converter) for Euro pallets (≤1000 kg; v=0.33 m/s, SA=200 mm, TU=2 s) vs. small containers (400×300 mm, ≤25 kg; v=1.2 m/s, SA=100 mm, TU=0.5 s). Sketch conveyor combos & compute max throughput [1/h].",
    answerHtml: `
      <p><strong>Design Difference:</strong> Euro pallets <em>must change conveyor type</em> (lengthwise on <strong>roller conveyor</strong> → liftable <strong>chain conveyor</strong> inside corner → crosswise onto chain conveyor). Small containers do <em>not</em> require a conveyor-type change (e.g., belt conveyor + liftable stopper).</p>
      <table class="card-table">
        <thead><tr><th>Step</th><th>Euro Pallet (1200×800)</th><th>Small Container (400×300)</th></tr></thead>
        <tbody>
          <tr><td>Move in (<code>L + SA</code>)</td><td>1.4 m / 0.33 = 4.24 s</td><td>0.5 m / 1.2 = 0.42 s</td></tr>
          <tr><td>Switch 1 (lift/stop)</td><td>2.00 s</td><td>0.50 s</td></tr>
          <tr><td>Move out (<code>W + SA</code>)</td><td>1.0 m / 0.33 = 3.03 s</td><td>0.4 m / 1.2 = 0.34 s</td></tr>
          <tr><td>Switch 2 (lower)</td><td>2.00 s</td><td>0.50 s</td></tr>
          <tr><td><strong>Cycle time T_c</strong></td><td><strong>11.27 s</strong></td><td><strong>1.76 s</strong></td></tr>
          <tr><td><strong>Max Throughput Θ</strong></td><td><code>3600/11.27 = <strong>319.43 1/h</strong></code></td><td><code>3600/1.76 = <strong>2,045.45 1/h</strong></code></td></tr>
        </tbody>
      </table>
    `,
    tip: "Key trap: Move-in distance = LU length + safety distance (SA), while move-out distance (after 90° turn!) = LU WIDTH + SA!"
  },
  {
    id: "ch4-20",
    chapter: 4,
    slides: "Ch. 4 · Slides 163–166",
    priority: "high",
    type: "diagram",
    diagramKey: "turntableLimit",
    exams: ["WiSe2022", "SoSe2023", "WiSe2023", "SoSe2026"],
    examDetail: "Asked in 4 of last 6 exams! (12–17 pts every time)",
    question: "Explain the General Law of Material Flow for a conflict area and how to calculate and plot a Turntable Limit Performance Diagram.",
    answerHtml: `
      <div class="formula-box">
        Conflict-area law:   λ₁ / μ₁ + λ₂ / μ₂ ≤ 1<br>
        Straight flow (cont.):  μ₁ = (v_R / e_s) · 3600   [LU/h]<br>
        Turning flow (discont.): t_ges(λ₂) = t_in + t_rot + t_out + t_rot   ⇒   μ₂ = 3600 / t_ges(λ₂)
      </div>
      <ul>
        <li><strong>Axes:</strong> Plot straight flow <code>λ₁</code> [LU/h] on the horizontal axis (intercept at <code>(μ₁, 0)</code>) and turning flow <code>λ₂</code> [LU/h] on the vertical axis (intercept at <code>(0, μ₂)</code>).</li>
        <li><strong>Boundary line:</strong> Connect <code>(μ₁, 0)</code> and <code>(0, μ₂)</code> with a straight line. Every operating point <em>on or below</em> this line is feasible!</li>
        <li><strong>Why μ₂ ≪ μ₁:</strong> Straight passage is continuous, whereas every 90°-diverted unit must stop, rotate 90° loaded, exit completely, and wait for the turntable to rotate 90° back unloaded.</li>
      </ul>
    `
  },
  {
    id: "ch4-21",
    chapter: 4,
    slides: "Ch. 4 · Slides 163–166",
    priority: "high",
    type: "formula",
    exams: ["SoSe2026", "WiSe2023", "SoSe2023", "WiSe2022"],
    examDetail: "SoSe 2026 Task 4 (12 pts) · Repeats with new numbers almost every year",
    question: "Worked Exam (SoSe 2026): Roller conveyor turntable runs at v_R = 24 m/min. Straight flow λ₁ spacing e_s = 1,300 mm. Turning flow λ₂ moves s_e = 1,360 mm in, rotates 90° in 5 s (loaded & unloaded), and exits s_a = 1,400 mm. Compute μ₁ and μ₂ [LU/h].",
    answerHtml: `
      <p>Convert speed first: <code>v_R = 24 m/min = 0.40 m/s</code>.</p>
      <ol>
        <li><strong>Stream λ₁ (continuous):</strong><br>
          <code>μ₁ = (24 m/min) / 1.30 m = 18.46 LU/min = <strong>1,107.69 LU/h</strong></code></li>
        <li><strong>Stream λ₂ (discontinuous):</strong>
          <ul>
            <li>Entry time: <code>t_in = 1.36 m / 0.40 m/s = 3.40 s</code></li>
            <li>Exit time: <code>t_out = 1.40 m / 0.40 m/s = 3.50 s</code></li>
            <li>Total cycle (2 rotations!): <code>t_ges = 3.40 + 5.0 + 3.50 + 5.0 = <strong>16.90 s</strong></code></li>
            <li>Limit throughput: <code>μ₂ = 3600 / 16.90 = <strong>213.0 LU/h</strong></code></li>
          </ul>
        </li>
      </ol>
      <p><strong>Other past exam results for self-check:</strong> SoSe 2023 (v=15, e=1.3, s_e=1.5, s_a=1.3, rot=5) → <code>692.3 / 169.8</code>; WiSe 2023/24 (v=18, e=1.4, s_e=1.6, s_a=1.3, rot=6) → <code>771.4 / 166.1</code>.</p>
    `,
    tip: "Turntable diameter + safety margin are context details — ALWAYS use the exact given move-in distance (s_e) and move-out distance (s_a)!"
  },
  {
    id: "ch4-22",
    chapter: 4,
    slides: "Ch. 4 · Slides 137–142, 179–180",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core HBW / ASPW Variants & Specs",
    question: "Name the 3 High-Bay Warehouse (HBW) rack-to-aisle variants (2:1, 4:1, 4:2) and compare typical Pallet SRM vs. Small-Parts Mini-Load (ASPW) SRM kinematics.",
    answerHtml: `
      <p><strong>3 HBW Layouts:</strong> <strong>Variant I (2:1)</strong> = single-deep (2 racks per aisle, direct access); <strong>Variant II Compact (4:1)</strong> = double-deep (4 racks per aisle, high density); <strong>Variant III Throughput (4:2)</strong> = 4 racks, 2 aisles (high throughput). Silo construction is considered around H ≈ 10–15 m+.</p>
      <table class="card-table">
        <thead><tr><th>Parameter</th><th>Pallet SRM (e.g., MSingle/MTwin)</th><th>Mini-Load / ASPW SRM (e.g., MMini)</th></tr></thead>
        <tbody>
          <tr><td><strong>Height</strong></td><td>18–46 m</td><td>12–24 m</td></tr>
          <tr><td><strong>Payload</strong></td><td>1,200–4,000 kg (up to 7 t)</td><td>50–300 kg</td></tr>
          <tr><td><strong>Horizontal v_x / a_x</strong></td><td>~4.0 m/s (240 m/min) / 0.5–1.2 m/s²</td><td>5.0–6.0 m/s (300–360 m/min) / 2–3 m/s²</td></tr>
          <tr><td><strong>Vertical v_z / a_z</strong></td><td>1.0–1.5 m/s (60–90 m/min) / 1.5 m/s²</td><td>3.0 m/s (180 m/min) / 3.0 m/s²</td></tr>
          <tr><td><strong>Min. aisle width</strong></td><td>1,400–1,600 mm</td><td>850 mm</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch4-23",
    chapter: 4,
    slides: "Ch. 4 · Slides 156–174 (VDI 4480)",
    priority: "high",
    type: "table",
    exams: ["SoSe2018", "WiSe2023"],
    examDetail: "SoSe 2018 Task 6 (21 pts) · WiSe 2023/24 Task 4 (21 pts)",
    question: "Name the 5 automated conveyor variants for connecting a multi-aisle HBW pre-zone to Goods Issue, and compare them qualitatively on Space Requirement, Throughput, and Flexibility.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Automated Pre-Zone Variant</th><th>Space Req.</th><th>Throughput</th><th>Flexibility</th></tr></thead>
        <tbody>
          <tr><td><strong>Transfer / Distribution Car</strong></td><td>low</td><td>low</td><td>low</td></tr>
          <tr><td><strong>AGV System</strong></td><td>low</td><td>low</td><td><strong>high</strong></td></tr>
          <tr><td><strong>Electric Monorail / Overhead (EOC)</strong></td><td>high</td><td><strong>high</strong></td><td>low</td></tr>
          <tr><td><strong>Electric Floor / Pallet Track</strong></td><td>high</td><td><strong>high</strong></td><td>low</td></tr>
          <tr><td><strong>Driven Roller &amp; Chain Conveyors</strong></td><td>medium</td><td><strong>high</strong></td><td>low</td></tr>
        </tbody>
      </table>
      <p><strong>Exam Sketch Reminder (6 pts each for 3 variants):</strong> Always draw the 4 HBW aisles, AS/RM handover stations (infeed/outfeed), your chosen pre-zone system, and the connection to the parallel Goods Issue chain conveyors!</p>
    `
  },
  {
    id: "ch4-24",
    chapter: 4,
    slides: "Ch. 4 · Slides 167–168",
    priority: "high",
    type: "diagram",
    diagramKey: "hbwLoop",
    exams: ["SoSe2024"],
    examDetail: "SoSe 2024 Task 4 (20 pts)",
    question: "Worked Exam (SoSe 2024): Describe and sketch a 3-aisle double-deep HBW for Euro pallets with a pre-zone conveyor loop (roller + lifting chain conveyors), including movement arrows and rough dimensions.",
    answerHtml: `
      <ul>
        <li><strong>3 Double-Deep Lengthwise Aisles:</strong> Working aisle width <strong>~1.50 m</strong>; aisle-to-aisle module pitch <strong>~6.57 m</strong> (each aisle has 2 pallets deep on left + 1.50 m aisle + 2 pallets deep on right); bidirectional AS/RMs inside each aisle.</li>
        <li><strong>Pre-Zone Loop:</strong> Two parallel main <strong>roller conveyors</strong> (width ~<strong>1.05 m</strong> each, ~1.00 m gap) running in opposite directions (Euro pallets lengthwise), connected at top &amp; bottom ends by driven <strong>(lifting) chain conveyors</strong>.</li>
        <li><strong>Aisle Handover Spurs:</strong> Driven <strong>(lifting) chain conveyors</strong> (~2.60 m + 1.00 m I/O handover) branch perpendicularly from the loop into each AS/RM I/O point (separate infeed &amp; outfeed spurs, Euro pallets moving crosswise).</li>
      </ul>
    `
  },
  {
    id: "ch4-25",
    chapter: 4,
    slides: "Ch. 4 · Slides 143–153",
    priority: "high",
    type: "diagram",
    diagramKey: "asrmRackWall",
    exams: ["WiSe2023", "SoSe2024", "WiSe2025"],
    examDetail: "30–32 pts in THREE consecutive recent exams! (#1 highest-point task)",
    question: "State the complete set of AS/RM cycle time and throughput equations for a rack wall with w = 1 (Single Command Cycle Θ_ES and Dual Command Cycle Θ_DS).",
    answerHtml: `
      <div class="formula-box">
        1. Dimensions:  H = n_z · h_bay,   L = n_x · l_bay<br>
        2. Rack wall w = 1:  w = (v_x / v_z) · (H / L) = 1  ⇒  v_z = v_x · (H / L)<br>
        3. Mean I/O ↔ Slot:  E(t_l) = ½·(v_x/a_x + v_z/a_z) + (2/3)·(L/v_x)<br>
        4. Single Cycle:     E_ES = 2·t_y + 2·E(t_l)  ⇒  Θ_ES = 3600 / E_ES  [LU/h]<br>
        5. Mean Slot P → P': E(t_PP') = ½·(v_x/a_x + v_z/a_z) + (14/30)·(L/v_x)<br>
        6. Dual Cycle:       E_DS = 4·t_y + 2·E(t_l) + E(t_PP')  ⇒  Θ_DS = 2 · 3600 / E_DS  [LU/h]<br>
        7. Relative Gain:    Δ% = (Θ_DS − Θ_ES) / Θ_ES
      </div>
      <p><strong>Why Dual Cycle wins (~23–25% boost):</strong> Combining 1 storage + 1 retrieval replaces <em>two</em> full returns to I/O with a single shorter inter-slot move <code>E(t_PP')</code> (using 14/30 instead of 20/30 = 2/3)!</p>
    `,
    tip: "BIGGEST EXAM MISTAKE: Forgetting the factor of 2 in Θ_DS! One dual command cycle handles TWO loading units (1 store + 1 retrieve), so divide E_DS by 2 (Θ_DS = 3600 / (0.5 · E_DS))."
  },
  {
    id: "ch4-26",
    chapter: 4,
    slides: "Ch. 4 · Slides 143–153",
    priority: "high",
    type: "formula",
    exams: ["WiSe2025", "SoSe2024", "WiSe2023"],
    examDetail: "WiSe 2025 Task 6 (30 pts)",
    question: "Worked Exam (WiSe 2025): Mini-load AS/RM with a_x = 2.0 m/s², a_z = 3.0 m/s², v_x = 6.0 m/s, t_y = 4.5 s; single-space shelf 0.60 × 0.50 m, 80 horiz. × 48 vert. compartments, w = 1. Calculate H, L, v_z, Θ_ES, Θ_DS, and % performance gain.",
    answerHtml: `
      <ol>
        <li><strong>H &amp; L:</strong> <code>H = 48 × 0.50 = <strong>24.0 m</strong></code>; <code>L = 80 × 0.60 = <strong>48.0 m</strong></code>.</li>
        <li><strong>Max vertical speed v_z:</strong> <code>v_z = 6.0 × (24.0 / 48.0) = <strong>3.00 m/s</strong></code>.</li>
        <li><strong>Accel term:</strong> <code>½·(6/2 + 3/3) = ½·(3 + 1) = 2.00 s</code>.</li>
        <li><strong>Single Command Cycle:</strong><br>
          <code>E(t_l) = 2.00 + (2/3)·(48/6) = 2.00 + 5.333 = 7.333 s</code><br>
          <code>E_ES = 2(4.5) + 2(7.333) = 23.67 s</code> → <code>Θ_ES = 3600 / 23.67 = <strong>152.11 LU/h</strong></code>.</li>
        <li><strong>Dual Command Cycle:</strong><br>
          <code>E(t_PP') = 2.00 + (14/30)·(48/6) = 2.00 + 3.733 = 5.733 s</code><br>
          <code>E_DS = 4(4.5) + 2(7.333) + 5.733 = 38.40 s</code> → <code>Θ_DS = 3600 / (0.5 × 38.40) = <strong>187.50 LU/h</strong></code>.</li>
        <li><strong>Relative increase:</strong> <code>(187.50 − 152.11) / 152.11 = <strong>+23.3% (23%)</strong></code>.</li>
      </ol>
    `,
    tip: "Self-check with other exams: WiSe 2023/24 → Θ_ES = 72.5, Θ_DS = 90.67 (+25%); SoSe 2024 → Θ_ES = 61.86, Θ_DS = 77.39 (+25%)."
  },
  {
    id: "ch4-27",
    chapter: 4,
    slides: "Ch. 4 · Slides 21–22",
    priority: "high",
    type: "formula",
    exams: ["WiSe2023", "SoSe2024"],
    examDetail: "WiSe 2023/24 Task 2 (14 pts) · SoSe 2024 Task 3 (14 pts)",
    question: "Worked Exam (WiSe 2023/24): An HBW aisle (L = 71.25 m, H = 24.0 m, 25 three-space bays × 12 levels, bay depth 1.25 m, aisle width 1.50 m) stores Euro pallets (1.2 × 0.8 × 1.6 m) on both sides. Calculate area utilization η_F and space utilization η_V.",
    answerHtml: `
      <ol>
        <li><strong>LU Footprint &amp; Volume:</strong> <code>F_LE = 1.2 × 0.8 = 0.96 m²</code>; <code>V_LE = 0.96 × 1.6 = 1.536 m³</code>.</li>
        <li><strong>Slot Counts:</strong>
          <ul>
            <li>Slots/level/rack = <code>3 × 25 = 75</code> → both racks/level = <code>150</code>.</li>
            <li>Total slots/aisle = <code>2 × 75 × 12 = 1,800 LUs</code>.</li>
          </ul>
        </li>
        <li><strong>Total Aisle Width:</strong> <code>G_B = 2 × 1.25 m + 1.50 m = 4.00 m</code>.</li>
        <li><strong>Area Utilization η_F:</strong><br>
          <code>η_F = (150 × 0.96 m²) / (4.00 m × 71.25 m) = 144 / 285 = <strong>0.505 (50.5%)</strong></code>.</li>
        <li><strong>Space Utilization η_V:</strong><br>
          <code>η_V = (1,800 × 1.536 m³) / (4.00 × 71.25 × 24.0 m³) = 2,764.8 / 6,840 = <strong>0.404 (40.4%)</strong></code>.</li>
      </ol>
    `
  },
  {
    id: "ch4-28",
    chapter: 4,
    slides: "Ch. 4 · Slides 194–195",
    priority: "high",
    type: "diagram",
    diagramKey: "shuttleLift",
    exams: ["SoSe2026", "SoSe2020"],
    examDetail: "SoSe 2026 Task 5a (8 pts) · SoSe 2020 Task 4 (10 pts)",
    question: "Name the main components of a Shuttle-Lift storage system and list all 16 process steps for storing and immediately retrieving a load unit (assuming vehicles are NOT pre-positioned).",
    answerHtml: `
      <p><strong>Key Components:</strong> I/O roller conveyors, <strong>Lifts</strong> (vertical), tier <strong>Transfer Buffers</strong> (input &amp; output), horizontal <strong>Shuttles</strong> (per tier or via shuttle lift), and storage slots (1 … n_x).</p>
      <p><strong>All 16 Process Steps (SoSe 2026 — 0.5 pts each):</strong></p>
      <ol class="compact-list">
        <li>Lift travels to I-point → 2. LU transfers I-point → Lift</li>
        <li>Lift travels to target tier → 4. LU transfers Lift → input buffer</li>
        <li>Shuttle travels to input buffer → 6. LU transfers buffer → Shuttle</li>
        <li>Shuttle travels to storage slot → 8. LU transfers Shuttle → rack</li>
        <li>Shuttle travels to retrieval slot → 10. LU transfers rack → Shuttle</li>
        <li>Shuttle travels to output buffer → 12. LU transfers Shuttle → output buffer</li>
        <li>Lift travels to tier → 14. LU transfers output buffer → Lift</li>
        <li>Lift travels to O-point → 16. LU transfers Lift → O-point</li>
      </ol>
    `,
    tip: "Pattern makes memorizing all 16 steps effortless: every phase is an alternating pair of [Vehicle travels] → [LU transfers] — 4 pairs for Storage (1–8) + 4 pairs for Retrieval (9–16)!"
  },
  {
    id: "ch4-29",
    chapter: 4,
    slides: "Ch. 4 · Slides 54–55, 194–195",
    priority: "high",
    type: "formula",
    exams: ["SoSe2026"],
    examDetail: "SoSe 2026 Task 5b–f (20 pts)",
    question: "Worked Exam (SoSe 2026): Shuttle (v=4 m/s, a=2 m/s², t_lam=2.5 s, Δs_x=0.4 m) & Lift (v=2 m/s, a=2 m/s², Δs_z=0.5 m). Find (b–c) slots/levels to reach v_max, (d) avg. shuttle single cycle T_S,scc for n_x=8, (e) dual cycle T_S,dcc (store x=3, retrieve x=6), and (f) strategy saving.",
    answerHtml: `
      <ol>
        <li><strong>(b) Shuttle slots to reach v_max:</strong> <code>s ≥ 4²/2 = 8 m</code> → <code>8 / 0.4 = <strong>20 compartments</strong></code>.</li>
        <li><strong>(c) Lift tiers to reach v_max:</strong> <code>s ≥ 2²/2 = 2 m</code> → <code>2 / 0.5 = <strong>4 tiers</strong></code>.</li>
        <li><strong>(d) Avg. single cycle (n_x = 8 &lt; 20 → triangular <code>2√(s/a)</code> for all x=1..8):</strong><br>
          Times for s = 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8, 3.2 m:<br>
          <code>0.89 + 1.26 + 1.55 + 1.79 + 2.00 + 2.19 + 2.37 + 2.53 = 14.58 s</code> (mean = <code>1.8225 s</code>).<br>
          <code>T_S,scc = 2 · (t_lam + mean_travel) = 2 · (2.5 + 1.8225) = <strong>8.65 s</strong></code>.</li>
        <li><strong>(e) Dual cycle (store x=3 [1.2 m], move |6−3|=3 [1.2 m], return x=6 [2.4 m]):</strong><br>
          <code>T_S,dcc = 4(2.5) + 1.55 + 1.55 + 2.19 = <strong>15.29 s</strong></code>.</li>
        <li><strong>(f) Strategy choice:</strong> Per-LU time in dual cycle = <code>15.29 / 2 = <strong>7.64 s</strong></code> vs. 8.65 s single → saves ~1 s (<strong>~11–11.6%</strong>) → use <strong>dual command cycles</strong>!</li>
      </ol>
    `
  },
  {
    id: "ch4-30",
    chapter: 4,
    slides: "Ch. 4 · Slides 53–55",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2018", "SoSe2022", "SoSe2023"],
    examDetail: "SoSe 2018 T7 (12 pts) · SoSe 2022 T4 (14 pts) · SoSe 2023 T7 (12 pts)",
    question: "Worked Exam (SoSe 2023): Outline the method to compute AGV throughput with curved paths and non-uniform destination probabilities, and check the SoSe 2023 result (z=1, a=0.1 m/s², v=0.5 m/s, t_LAM=16 s, R=2 m).",
    answerHtml: `
      <ol>
        <li><strong>90° bend arc length:</strong> <code>s_arc = ¼ · 2πR = ½πR</code> (for R=2 m → <code>3.14 m</code> per 90° turn).</li>
        <li><strong>Check threshold:</strong> <code>v²/a = 0.25 / 0.1 = 2.5 m</code> (all legs ≥ 2.5 m → use trapezoidal <code>s/0.5 + 5</code>).</li>
        <li><strong>Cycle time per route i:</strong> <code>t_cycle,i = T_travel(S→Di) + T_travel(Di→S) + 2·t_LAM</code>.<br>
          SoSe 2023 legs: D1 cycle = <code>21.28 + 49.85 + 32 = 103.13 s</code>; D2 cycle = <code>33.57 + 49.57 + 32 = 115.13 s</code>.</li>
        <li><strong>Weighted mean cycle time &amp; throughput:</strong>
          <ul>
            <li>50% / 50% split: <code>T_c = 0.5(103.13) + 0.5(115.13) = 109.13 s</code> → <code>Q = 3600 / 109.13 = <strong>32.99 pcs/h</strong></code>.</li>
            <li>35% / 65% split: <code>T_c = 0.35(103.13) + 0.65(115.13) = 110.93 s</code> → <code>Q = 3600 / 110.93 = <strong>32.45 pcs/h</strong></code>.</li>
          </ul>
        </li>
      </ol>
    `,
    tip: "With z = 2 vehicles (like SoSe 2022 Task 4, ignoring blocking), multiply final throughput by z!"
  },
  {
    id: "ch4-31",
    chapter: 4,
    slides: "Ch. 4 · Slides 53–55",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2021", "WiSe2022"],
    examDetail: "SoSe 2021 Task 8 (20 pts) · WiSe 2022/23 Task 7 (17 pts)",
    question: "Worked Exam (WiSe 2022/23): A transfer car (z=1, a=0.3 m/s², v=1.7 m/s, t_load=12.4 s, t_unload=10.5 s) feeds 5 lanes (VB1–VB5 spaced X=4 m apart; handover opposite VB3). Find throughput for uniform (20% each) vs. outer lanes 10% each.",
    answerHtml: `
      <p>Threshold: <code>v²/a = 1.7² / 0.3 = 9.633 m</code> &gt; max distance 8 m → use triangular <code>T = 2√(s/0.3)</code>. Handling time per cycle = <code>12.4 + 10.5 = 22.9 s</code>.</p>
      <table class="card-table">
        <thead><tr><th>Lane</th><th>Dist. s [m]</th><th>One-Way [s]</th><th>Cycle = 2T + 22.9 [s]</th></tr></thead>
        <tbody>
          <tr><td>VB1 / VB5</td><td>8</td><td>10.33</td><td>43.56</td></tr>
          <tr><td>VB2 / VB4</td><td>4</td><td>7.30</td><td>37.51</td></tr>
          <tr><td>VB3 (opposite)</td><td>0</td><td>0.00</td><td>22.90</td></tr>
        </tbody>
      </table>
      <ul>
        <li><strong>Uniform (20% each):</strong> <code>T_Sp = 0.2(43.56+37.51+22.90+37.51+43.56) = 37.00 s</code> → <code>Q = 3600 / 37.00 = <strong>97.28 pcs/h</strong></code>.</li>
        <li><strong>Outer 10%, Middle 3 at 26.7%:</strong> <code>T_Sp' = 34.82 s</code> → <code>Q' = 3600 / 34.82 = <strong>103.39 pcs/h</strong></code> (faster when center lanes get more volume!).</li>
      </ul>
    `
  },
  {
    id: "ch4-32",
    chapter: 4,
    slides: "Ch. 4 · Slides 132–135",
    priority: "tested",
    type: "formula",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 6 (22 pts)",
    question: "Worked Exam (WiSe 2019/20): What safety prerequisites allow simultaneous horizontal & vertical travel by a narrow-aisle truck, and how do you compute its average single-cycle throughput?",
    answerHtml: `
      <p><strong>Safety Prerequisites (2 pts):</strong> Must guarantee no pedestrians are in the aisle via <strong>aisle-free detection</strong> at aisle ends, mobile protective scanners on the truck, and automatic <strong>forced braking</strong> at aisle ends.</p>
      <p><strong>Simultaneous Travel Matrix Method:</strong></p>
      <ol>
        <li>Compute horizontal travel time <code>t_x(col) = dist_x / v_x</code> for each column (e.g., 10 slots × 0.95 m at 3.0 m/s → 0.32 s to 3.17 s).</li>
        <li>Compute vertical travel time <code>t_z(lvl) = |z_lvl − z_head| / v_z</code> from head station height (e.g., 2.0 m at 0.4 m/s → L1: 4.0 s, L2: 0.5 s, L3: 5.0 s, L4: 9.5 s).</li>
        <li>For every rack slot (col, lvl), simultaneous one-way time is <code><strong>t = max(t_x, t_z)</strong></code>.</li>
        <li>Average across all 40 slots (<code>5.07 s</code>) → <code>T_AS = 2(5.07) + 12.0 + 13.0 = 35.13 s</code> → <code>Q = 3600 / 35.13 = <strong>102.5 LU/h</strong></code>.</li>
      </ol>
    `
  },
  {
    id: "ch4-33",
    chapter: 4,
    slides: "Ch. 4 · Slide 236 (*Sec. 4.9 excluded in WiSe 2025)",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2020", "SoSe2023"],
    examDetail: "SoSe 2020 T6–7 (28 pts) · SoSe 2023 T6a (15 pts) · Note: Sec. 4.9 was excluded in WiSe 2025",
    question: "Worked Exam (SoSe 2023): Explain a Power & Free conveyor (structure & use cases) and compute throughput for v_F = 0.1 m/s, dog spacing s_M = 4 m (then 2 m), carrier lengths s_G = 3.5 m vs. 4.5 m.",
    answerHtml: `
      <p><strong>Structure &amp; Use Cases:</strong> Two rails — upper <em>Power rail</em> (driven chain with pusher dogs) and lower <em>Free rail</em> (load trolleys/hangers that engage/disengage). Ideal for combining conveying + buffering and integrating into manufacturing processes (cooling, drying, painting).</p>
      <div class="formula-box">Rule: Number of pusher intervals per carrier = n = ⌈s_G / s_M⌉ (ALWAYS ROUND UP!)  ⇒  Q = v_F / (n · s_M)</div>
      <ul>
        <li><strong>s_M = 4 m, s_G = 3.5 m:</strong> <code>n = ⌈3.5/4⌉ = 1</code> → <code>Q = (0.1 / 4) × 3600 = <strong>90 pcs/h</strong></code>.</li>
        <li><strong>s_M = 4 m, s_G = 4.5 m:</strong> <code>n = ⌈4.5/4⌉ = 2</code> (every 2nd dog!) → <code>Q = (0.1 / 8) × 3600 = <strong>45 pcs/h</strong></code>.</li>
        <li><strong>Reduced s'_M = 2 m:</strong>
          <ul>
            <li>s_G = 3.5 m: <code>n = ⌈3.5/2⌉ = 2</code> → <code>0.1 / 4 = <strong>90 pcs/h</strong></code> (0% change).</li>
            <li>s_G = 4.5 m: <code>n = ⌈4.5/2⌉ = 3</code> → <code>0.1 / 6 = <strong>60 pcs/h</strong></code> (+33.3% gain!).</li>
          </ul>
        </li>
      </ul>
    `,
    tip: "Note: Lecture Slide 210 explicitly marked Section 4.9 ('Further conveying techniques', including Power & Free) as 'Not relevant for exam' in WiSe 2025 — still great to know the ceiling-rounding trick!"
  },
  {
    id: "ch4-34",
    chapter: 4,
    slides: "Ch. 4 · Slides 53, 159–160",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2019", "SoSe2023", "SoSe2024"],
    examDetail: "SoSe 2019 T7 (29 pts) · SoSe 2023 T6b (3 pts) · SoSe 2024 T1.5 (2 pts)",
    question: "Worked Exam: (1) A 20 m belt conveyor carries unit loads at 65 cm center-to-center spacing for Q = 1,900 pcs/h — find speed v. (2) How do you find the break-even distance between a single forklift and a forklift + 10-pallet trailer?",
    answerHtml: `
      <p><strong>1. Belt Conveyor Speed (SoSe 2023 T6b — 20 m length is irrelevant!):</strong></p>
      <div class="formula-box">v = Q · e = (1,900 / 3,600 pcs/s) × 0.65 m = <strong>0.343 m/s (20.58 m/min)</strong></div>
      <p><strong>2. Forklift vs. Forklift + Trailer Break-Even (SoSe 2019 T7):</strong></p>
      <ul>
        <li>Single forklift cycle time (1 pallet): <code>T_1(s) = t_pick + t_drop + 2·s/v</code>.</li>
        <li>Trailer cycle time (C = 10 pallets): <code>T_10(s) = 10·(load+unload trailer incl. short drives) + t_couple + t_uncouple + 2·(s − Δs)/v</code>.</li>
        <li>Set per-pallet cycle times equal: <code>T_1(s) = T_10(s) / 10</code> and solve for transport distance <strong>s</strong>! Below break-even → single forklift is faster; above break-even → tugger/trailer train wins.</li>
      </ul>
    `
  }
);
