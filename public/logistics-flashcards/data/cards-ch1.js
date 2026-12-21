window.LS_DATA = window.LS_DATA || {};
window.LS_DATA.cards = window.LS_DATA.cards || [];

window.LS_DATA.cards.push(
  {
    id: "ch1-01",
    chapter: 1,
    slides: "Ch. 1 · Slide 35 (VDI 3601)",
    priority: "high",
    type: "concept",
    exams: ["WiSe2025", "SoSe2024"],
    examDetail: "WiSe 2025 Task 1 (6 pts) · SoSe 2024 Task 5 (11 pts)",
    question: "How is an item defined in an ERP / data management system? List at least 5 key pieces of item master data and state the industry synonyms for 'item'.",
    answerHtml: `
      <p>An item is uniquely identified by a <strong>unique item number (Stock Keeping Unit / SKU)</strong> from the ERP system.</p>
      <p><strong>Key Item Master Data (name ≥ 5):</strong></p>
      <ul>
        <li>Item / product / material <strong>description</strong></li>
        <li><strong>Dimensions, gross weight, and volume</strong></li>
        <li><strong>Units of measure</strong> (base unit, sales unit, order unit)</li>
        <li><strong>Batch tracking</strong> requirement</li>
        <li><strong>Serial number</strong> profile</li>
        <li><strong>Shelf-life</strong> data</li>
        <li><strong>Hazardous substance / dangerous goods</strong> data</li>
        <li>ABC classification (fast vs. slow mover), replenishment quantity &amp; preferred storage area</li>
      </ul>
      <p><strong>Industry synonyms:</strong> <em>Material</em>, <em>Product</em>, <em>Article</em>.</p>
    `,
    tip: "WiSe 2025 graded the unique item number / SKU alone for 2 pts, 5 master data attributes for 3 pts, and synonyms for 1 pt."
  },
  {
    id: "ch1-02",
    chapter: 1,
    slides: "Ch. 1 · Slide 35",
    priority: "high",
    type: "concept",
    exams: ["SoSe2024"],
    examDetail: "SoSe 2024 Task 5 (11 pts)",
    question: "Define 'base unit of measure' (with 3 examples) and 'production lot / batch'. Explain what a batch means in wine bottling.",
    answerHtml: `
      <p><strong>Base Unit of Measure:</strong> The fundamental unit in which an item is always managed in ERP/WMS — e.g., <strong>piece, meter, liter, gram, kilogram</strong>. Items may also have alternative units (sales unit, order unit).</p>
      <p><strong>Production Lot / Batch:</strong> A subset of a product or item processed <strong>simultaneously under identical conditions</strong> in a process (or series of related processes) to achieve identical quality.</p>
      <p><strong>Wine Bottling Example:</strong> All bottles filled from a single grape pressing (must) form one batch and carry the same <strong>batch number</strong> to enable traceability (e.g., for food safety recalls under EU Reg. 178/2002).</p>
    `,
    tip: "In SoSe 2024, students also had to count unique items vs. total physical bottles in a photo (5 unique items across 7 bottles)."
  },
  {
    id: "ch1-03",
    chapter: 1,
    slides: "Ch. 1 · Slides 19, 21",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Lecture Foundation",
    question: "What are the 5 state dimensions changed in a logistics transformation process, and what priority state changes correspond to key material flow operations?",
    answerHtml: `
      <p>A logistics transformation changes objects across <strong>Time, Location, Quantity, Composition, and Quality</strong> using operators (material/info flow means, production means, infrastructure, people, energy).</p>
      <table class="card-table">
        <thead><tr><th>Operation</th><th>Priority State Change</th><th>Technical Resources</th></tr></thead>
        <tbody>
          <tr><td>Pack, assemble, edit</td><td>Composition, value, form</td><td>Packing / production means</td></tr>
          <tr><td>Check</td><td>None (—)</td><td>Inspection equipment</td></tr>
          <tr><td>Store, buffer</td><td>Time</td><td>Storages, conveyors</td></tr>
          <tr><td>Convey, transport</td><td>Location</td><td>Conveyors, transport means</td></tr>
          <tr><td>Handle / Transship</td><td>Place, location (, composition)</td><td>Handling equipment</td></tr>
          <tr><td>Build loading units</td><td>Quantity</td><td>Handling &amp; packing means</td></tr>
          <tr><td>Order picking</td><td>Variety, quantity, location</td><td>Storages, conveyors, handling</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch1-04",
    chapter: 1,
    slides: "Ch. 1 · Slide 17 · Ch. 5 · Slide 5",
    priority: "tested",
    type: "concept",
    exams: ["WiSe2019", "SoSe2021"],
    examDetail: "WiSe 2019/20 Task 2 (5 pts) · SoSe 2021 Task 5 (5 pts)",
    question: "List the core physical processes and material flows inside a distribution warehouse (Tompkins / De Koster / VDI 4490).",
    answerHtml: `
      <ol>
        <li><strong>Receiving (Goods Receipt):</strong> Unload goods, quality check, handle returns.</li>
        <li><strong>Put-away / Reserve Storage</strong> — OR direct <strong>Cross-Docking</strong> straight to shipping.</li>
        <li><strong>Replenishment / Relocation:</strong> Move stock from reserve storage to forward picking areas.</li>
        <li><strong>Order Picking:</strong>
          <ul>
            <li><em>Case picking</em> (full cartons/boxes)</li>
            <li><em>Broken-case / piece picking</em> (individual items from opened boxes)</li>
          </ul>
        </li>
        <li><strong>Shipping (Goods Issue):</strong> Consolidate, sort, pack, stage, and dispatch.</li>
      </ol>
    `
  },
  {
    id: "ch1-05",
    chapter: 1,
    slides: "Ch. 1 · Slides 46–52 (DIN 55405 & DIN 30781)",
    priority: "core",
    type: "table",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 1 (6 pts)",
    question: "Distinguish the official DIN 55405 / DIN 30781 terms: Packaging material, Packaging container, Packaging aids, Package, Parcel, Loading unit, and Cargo.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Term</th><th>DIN Definition</th></tr></thead>
        <tbody>
          <tr><td><strong>Packaging material</strong></td><td>Raw materials/fibers used to manufacture containers &amp; aids (wood, paper, glass, plastic, metal).</td></tr>
          <tr><td><strong>Packaging container</strong></td><td>Main packaging part that holds, encloses, or bundles the goods (box, bottle, bag, can).</td></tr>
          <tr><td><strong>Packaging aids</strong></td><td>Supplementary parts for sealing, labeling, protecting, or cushioning (tape, labels, silica gel, EPS).</td></tr>
          <tr><td><strong>Package</strong></td><td>Product of the packaging process: <em>Packaged content + Packaging</em>.</td></tr>
          <tr><td><strong>Parcel</strong></td><td>A package particularly suitable for transport.</td></tr>
          <tr><td><strong>Loading unit (LU)</strong></td><td>Goods grouped together for transshipment via a loading aid or load securing device.</td></tr>
          <tr><td><strong>Cargo / Load</strong></td><td>Quantity of goods or loading units per transport unit (e.g., full truckload).</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch1-06",
    chapter: 1,
    slides: "Ch. 1 · Slides 54–59 (Gudehus)",
    priority: "tested",
    type: "concept",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 1 (6 pts)",
    question: "Describe the 4-stage packaging and unitization hierarchy from a single item up to a full truckload.",
    answerHtml: `
      <ol>
        <li><strong>Item Unit → Primary Package (Sales Package):</strong> Direct contact with product (e.g., plastic toothpaste tube, 500 g coffee foil pouch).</li>
        <li><strong>Packaging Unit (PU) → Secondary Package (Outer Package):</strong> Groups multiple sales units (e.g., folding carton or corrugated cardboard box holding 12 coffee packs).</li>
        <li><strong>Loading Unit (LU / HU) → Tertiary / Shipping Package:</strong> Groups cartons onto a loading aid (e.g., Euro pallet) + load securing means (stretch film, strapping).</li>
        <li><strong>Transport Unit (TU) → Cargo / Load:</strong> Loading units loaded into a truck, swap body, or container and secured with cargo securing equipment (lashing straps, blocking bars).</li>
      </ol>
    `
  },
  {
    id: "ch1-07",
    chapter: 1,
    slides: "Ch. 1 · Slide 63",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Classification",
    question: "What are the 4 categories of Packaging Aids? Give 2–3 examples for each.",
    answerHtml: `
      <ol>
        <li><strong>Sealing / Closing aids:</strong> Adhesive tape, staples, clips, sealing rings, strapping tape, clamp rings, closure membranes.</li>
        <li><strong>Equipment, ID &amp; safety devices:</strong> Labels, edge protection, warning labels, seals / lead seals, coding markers, RFID transponders.</li>
        <li><strong>Protective aids:</strong> Silica gel / drying gel, corrosion inhibitors, antioxidants, absorbents, flame retardants.</li>
        <li><strong>Cushioning materials:</strong> EPS foam, air pillows/cushions, wood wool, paper wool, packaging chips, corner/edge cushions, bottle sleeves.</li>
      </ol>
    `
  },
  {
    id: "ch1-08",
    chapter: 1,
    slides: "Ch. 1 · Slides 70–76",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Lecture Foundation",
    question: "What are the 7 functions of packaging, and how are they grouped into Primary, Secondary, and Tertiary functions?",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Level</th><th>Packaging Functions</th><th>Key Aspects</th></tr></thead>
        <tbody>
          <tr><td><strong>Primary</strong></td><td>1. Protective function<br>2. TTS function</td><td>Mutual shielding: <em>inward</em> (damage/theft) &amp; <em>outward</em> (hazards).<br>Modular dimensions, low weight, stackable, handleable.</td></tr>
          <tr><td><strong>Secondary</strong></td><td>3. Marketing &amp; sales<br>4. ID &amp; information<br>5. Warranty / guarantee</td><td>Sales appeal &amp; convenience (opening, resealing).<br>Barcodes, RFID, nutrition, handling symbols, origin.<br>Durability, hygiene, integrity.</td></tr>
          <tr><td><strong>Tertiary</strong></td><td>6. Production function<br>7. Environmental &amp; use</td><td>Dimensional accuracy, stability, grippability in production.<br>Reuse, recycling, minimal material ("as much as necessary, as little as possible").</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch1-09",
    chapter: 1,
    slides: "Ch. 1 · Slides 73, 320–321",
    priority: "high",
    type: "concept",
    exams: ["WiSe2025"],
    examDetail: "WiSe 2025 Task 2 (9 pts)",
    question: "What is meant by modularization of packaging? Why is it crucial in logistics, and what advantages does it offer for automation?",
    answerHtml: `
      <p><strong>Definition:</strong> Modularization aims for a seamless, stable, protrusion-free arrangement and stacking of products, packaging, and loading units. External packaging dimensions should be an <strong>integer multiple or integer divisor</strong> of the internationally standardized basic module (<strong>400 × 600 mm</strong>).</p>
      <p><strong>Importance &amp; Automation Benefits:</strong></p>
      <ul>
        <li>Maximizes utilization of loading aids, storage space, and transport vehicles.</li>
        <li>Enables standardized handling, transshipment, conveyor, and automated storage equipment.</li>
        <li><strong>Prevents overhangs:</strong> Protrusions beyond standardized loading unit footprints cause malfunctions in automated conveyors and HBW/AS-RS systems (checked by contour controls at I-points).</li>
      </ul>
    `
  },
  {
    id: "ch1-10",
    chapter: 1,
    slides: "Ch. 1 · Slide 73 · Ch. 2 · Slide 7",
    priority: "high",
    type: "diagram",
    diagramKey: "modularPallets",
    exams: ["WiSe2025"],
    examDetail: "WiSe 2025 Task 2 (9 pts)",
    question: "Give the nominal dimensions (L × W) of the internationally standardized basic module, Euro pallet, and Industrial pallet, and sketch how the basic module fits on each pallet.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Unit</th><th>Length [mm]</th><th>Width [mm]</th><th>Height [mm]</th></tr></thead>
        <tbody>
          <tr><td><strong>Basic module</strong></td><td>600 (or 400)</td><td>400 (or 600)</td><td>—</td></tr>
          <tr><td><strong>Euro pallet</strong></td><td>1200</td><td>800</td><td>144</td></tr>
          <tr><td><strong>Industrial pallet</strong></td><td>1200</td><td>1000</td><td>144</td></tr>
        </tbody>
      </table>
      <p><strong>Euro pallet:</strong> 2 × 2 = <strong>4 basic modules</strong>. <strong>Industrial pallet:</strong> 3 upright (3×400 = 1200) + 2 rotated 90° (2×600 = 1200; depth 600+400 = 1000) = <strong>5 basic modules</strong>.</p>
    `
  },
  {
    id: "ch1-11",
    chapter: 1,
    slides: "Ch. 1 · Slides 89, 321 · Ch. 4 · Slides 80, 92",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Standard Heights",
    question: "What are the standardized optimal total stacking heights (CCG 1, CCG 2, EUL 1, EUL 2) including the 144–150 mm Euro pallet?",
    answerHtml: `
      <ul>
        <li><strong>CCG 1:</strong> <strong>1,050 mm</strong> total height (usable load height ~90 cm)</li>
        <li><strong>EUL 1 (Efficient Unit Load, Austria):</strong> <strong>1,200 mm</strong></li>
        <li><strong>CCG 2:</strong> <strong>1,950 mm</strong> total height (also 1,600–1,950 mm; usable height ~180 cm)</li>
        <li><strong>EUL 2 / Max semi-trailer LU height:</strong> <strong>2,400 mm</strong></li>
      </ul>
      <p><strong>Rule:</strong> Avoid overhangs (e.g., 50 mm) — they ruin container filling and trigger conveyor/HBW faults.</p>
    `
  },
  {
    id: "ch1-12",
    chapter: 1,
    slides: "Ch. 1 · Slides 83–94",
    priority: "high",
    type: "formula",
    exams: ["SoSe2023"],
    examDetail: "SoSe 2023 Task 2 (4 pts)",
    question: "Worked Exam (SoSe 2023): A beverage crate measuring 29.5 × 39.5 × 32.7 cm holds 12 bottles of 1 liter cola each. Calculate its space utilization factor η.",
    answerHtml: `
      <div class="formula-box">η = V_goods / V_crate</div>
      <ol>
        <li><strong>Total cola volume:</strong><br><code>V_cola = 12 × 1 L = 12 L = 12,000 cm³</code></li>
        <li><strong>Crate volume:</strong><br><code>V_crate = 29.5 × 39.5 × 32.7 = 38,103.68 cm³</code></li>
        <li><strong>Space utilization factor:</strong><br><code>η = 12,000 / 38,103.68 = <strong>0.315 (31.5%)</strong></code></li>
      </ol>
    `,
    tip: "Always convert liters immediately: 1 L = 1 dm³ = 1,000 cm³."
  },
  {
    id: "ch1-13",
    chapter: 1,
    slides: "Ch. 1 · Slides 83–94",
    priority: "high",
    type: "formula",
    exams: ["SoSe2026"],
    examDetail: "SoSe 2026 Task 1 (19 pts)",
    question: "Worked Exam (SoSe 2026): A 500 g coffee pack has external dimensions 9 × 6.1 × 17.3 cm and wall thickness W_K = 0.5 mm. 12 packs go in a 2(L)×6(W) carton with wall thickness W_U = 3 mm, stacked z = 5 high on a Euro pallet (vertical orientation fixed). Find (a) V_K, (b) V_U, (c) η_U, (d) η_LE, and (e) 3 securing methods.",
    answerHtml: `
      <ol>
        <li><strong>(a) Coffee volume V_K (subtract 2·W_K = 0.1 cm per axis):</strong><br><code>V_K = (9 − 0.1)(6.1 − 0.1)(17.3 − 0.1) = 8.9 × 6.0 × 17.2 = <strong>918.48 cm³</strong></code></li>
        <li><strong>(b) Outer carton volume V_U (add 2·W_U = 0.6 cm per axis):</strong><br><code>L_U = 2×9 + 0.6 = 18.6 cm; W_U = 6×6.1 + 0.6 = 37.2 cm; H_U = 17.3 + 0.6 = 17.9 cm</code><br><code>V_U = 18.6 × 37.2 × 17.9 = <strong>12,385.37 cm³</strong></code></li>
        <li><strong>(c) Carton space utilization η_U:</strong><br><code>η_U = (12 × 918.48) / 12,385.37 = 11,021.76 / 12,385.37 = <strong>0.89 (89%)</strong></code></li>
        <li><strong>(d) Loading unit efficiency η_LE (Euro pallet 120 × 80 × 14.4 cm):</strong><br>
          Cartons/layer: <code>⌊120/18.6⌋×⌊80/37.2⌋ = 6×2 = 12</code> (or rotated <code>3×4 = 12</code>).<br>
          Total cartons (z = 5): <code>12 × 5 = 60 cartons</code> → <code>V_K,LE = 60 × 11,021.76 = 661,305.6 cm³</code>.<br>
          Total LU height: <code>5 × 17.9 + 14.4 = 103.9 cm</code> → <code>V_LE = 120 × 80 × 103.9 = 997,440 cm³</code>.<br>
          <code>η_LE = 661,305.6 / 997,440 = <strong>0.663 (66.3%)</strong></code>
        </li>
        <li><strong>(e) Three securing methods:</strong> Strapping, stretching, shrinking.</li>
      </ol>
    `,
    tip: "Don't forget to include the Euro pallet height (14.4 cm) in V_LE — and always check BOTH pallet layer orientations using floor/INT!"
  },
  {
    id: "ch1-14",
    chapter: 1,
    slides: "Ch. 1 · Slides 83–94",
    priority: "high",
    type: "formula",
    exams: ["SoSe2023", "WiSe2023"],
    examDetail: "SoSe 2023 Task 4 (11 pts) · WiSe 2023/24 Task 3 (11 pts)",
    question: "Worked Exam (SoSe 2023 & WiSe 2023/24): A cylinder (R = 4.5 cm, H = 19 cm) is cushioned with min. padding T_P = 2 cm on all sides inside a corrugated box (wall thickness T_W = 5 mm). Find the minimum external box dimensions and space utilization η.",
    answerHtml: `
      <ol>
        <li><strong>Cylinder volume:</strong> <code>V_Z = π · R² · H = π · 4.5² · 19 = <strong>1,208.7 cm³</strong></code></li>
        <li><strong>Minimum internal box dimensions:</strong><br>
          <code>W_in = 2 · (R + T_P) = 2 · (4.5 + 2) = 13 cm</code><br>
          <code>L_in = H + 2 · T_P = 19 + 4 = 23 cm</code></li>
        <li><strong>External box dimensions (T_W = 0.5 cm):</strong><br>
          <code>W_out = 13 + 2(0.5) = <strong>14 cm</strong></code>; <code>L_out = 23 + 2(0.5) = <strong>24 cm</strong></code> → Box is <strong>14 × 14 × 24 cm</strong>.</li>
        <li><strong>External volume &amp; utilization:</strong><br>
          <code>V_out = 14² × 24 = 4,704 cm³</code> → <code>η = 1,208.7 / 4,704 = <strong>0.257 (25.7%)</strong></code></li>
      </ol>
    `,
    tip: "In WiSe 2023/24 the exact same problem ran with R = 7 cm, H = 20 cm, T_P = 2 cm, T_W = 5 mm → 19 × 19 × 25 cm, V_out = 9,025 cm³, η = 34.1%."
  },
  {
    id: "ch1-15",
    chapter: 1,
    slides: "Ch. 1 · Slides 98–107, 128–138",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Lecture Concepts",
    question: "What are the 5 stress categories on packaging, and what are the maximum transport shock accelerations (in g) by transport mode?",
    answerHtml: `
      <p><strong>5 Stress Categories:</strong> (1) <strong>Climatic</strong> (humidity, temp, UV, dust, precipitation), (2) <strong>Chemical</strong> (gases, oxygen), (3) <strong>Mechanical</strong> (static: stacking/bending; dynamic: impacts in <em>G</em> &amp; vibrations in <em>s⁻¹</em>), (4) <strong>Electrical</strong> (static charge), (5) <strong>Biotic</strong> (microbes, mold, insects, rodents).</p>
      <table class="card-table">
        <thead><tr><th>Mode</th><th>Longitudinal</th><th>Lateral</th><th>Vertical</th></tr></thead>
        <tbody>
          <tr><td><strong>Road</strong></td><td>&lt; 0.8g (brake) / &lt; 0.5g (accel)</td><td>&lt; 0.5g</td><td>&lt; 1.0g</td></tr>
          <tr><td><strong>Rail</strong></td><td>&lt; 4.0g (1.0g block train)</td><td>&lt; 0.5g</td><td>&lt; 0.3–0.5g</td></tr>
          <tr><td><strong>Sea</strong></td><td>&lt; 0.8g</td><td>&lt; 0.8g</td><td>&lt; 2.2g</td></tr>
          <tr><td><strong>Air</strong></td><td>up to &lt; 3.0g</td><td>—</td><td>up to &lt; 3.0g</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch1-16",
    chapter: 1,
    slides: "Ch. 1 · Slides 110–126, 132–133",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2019", "SoSe2021"],
    examDetail: "SoSe 2019 Task 2 (6 pts) · SoSe 2021 Task 4 (7 pts)",
    question: "State the formulas for stacking pressure, lashing force components, lateral clamping force, and truck-bed sliding pressure force. What does stacking factor z mean?",
    answerHtml: `
      <div class="formula-box">
        Stacking pressure:  p = F / A = (m · g) / A   (bottom unit carries z − 1 units above it)<br>
        Lashing forces:     F_Vv = F_V · sin(α),   F_Vh = F_V · cos(α)<br>
        Lateral clamping:   F_N ≥ (m · g) / (2 · μ)<br>
        Truck-bed pressure: F_D = m · g · (a/g − μ)
      </div>
      <p><strong>Stacking factor z:</strong> Total number of layers stacked vertically (z = 1 single layer, z = 4 four-fold stack). Bottom box supports the weight of <strong>(z − 1)</strong> boxes above it.</p>
      <p><strong>SoSe 2021 Check (Paper rolls, 4 stacked, d = 15 dm, h = 16 dm, ρ = 0.90 g/cm³):</strong> Mass of 1 roll = π·(0.75 m)²·1.6 m · 900 kg/m³ = 2,544.7 kg. Bottom roll supports 3 rolls above → <code>3 × 2,544.7 / (π·0.75²) = <strong>4,320 kg/m²</strong></code> (or 4 rolls on floor = 5,760 kg/m²).</p>
    `
  },
  {
    id: "ch1-17",
    chapter: 1,
    slides: "Ch. 1 · Slides 141–150",
    priority: "tested",
    type: "formula",
    exams: ["WiSe2019", "SoSe2022"],
    examDetail: "WiSe 2019/20 Task 3 · SoSe 2022 Task 1",
    question: "How do cushioning materials protect goods physically, and what is the idealized free-fall shock acceleration formula a_b?",
    answerHtml: `
      <div class="formula-box">v = √(2 · g · h)   ⇒   a_b = g · (h / d_v)   ⇒   G = a_b / g = h / d_v</div>
      <p><strong>Physical Principle:</strong> Cushioning works by <strong>extending the duration of the shock pulse</strong> via deformation path <em>d_v</em> (combining spring elasticity and energy-absorbing internal friction).</p>
      <ul>
        <li>Small deformation <em>d_v</em> → short shock pulse → very high deceleration <em>G</em> → damage!</li>
        <li>Large deformation <em>d_v</em> → long shock pulse → low deceleration <em>G</em> → product survives.</li>
        <li>Example (h = 1 m): <em>d_v</em> = 0.10 m → 10g; <em>d_v</em> = 0.01 m → 100g; <em>d_v</em> = 0.001 m → 1,000g.</li>
      </ul>
      <p>Cushioning performance is experimentally tested via a <strong>drop hammer apparatus (DIN ISO 4651)</strong>.</p>
    `
  },
  {
    id: "ch1-18",
    chapter: 1,
    slides: "Ch. 1 · Slides 155–168",
    priority: "tested",
    type: "formula",
    exams: ["WiSe2019", "SoSe2022"],
    examDetail: "WiSe 2019/20 Task 3 (11 pts) · SoSe 2022 Task 1 (10 pts)",
    question: "Worked Exam (WiSe 2019/20): Outline the 5-step procedure to dimension an EPS cushion (DIN 55471-2 & DIN ISO 4180) and solve for a 0.6 kg coffee pot (20 × 23 cm base, road transport, EPS-25).",
    answerHtml: `
      <ol>
        <li><strong>Shock sensitivity G (DIN 55471-2):</strong> Glass/porcelain (85–110g) → choose conservative lower bound <code>G = <strong>85g</strong></code>.</li>
        <li><strong>Drop height h (DIN ISO 4180):</strong> Road transport (≤ 10 kg in lecture table) → <code>h = <strong>0.80 m (80 cm)</strong></code>.</li>
        <li><strong>Read EPS-25 diagram:</strong> Select curve whose minimum sits near 85–90g → <code>h/d = <strong>35</strong></code>, static load <code>σ_stat ≈ <strong>5,500 N/m²</strong></code>.</li>
        <li><strong>Required cushion area &amp; thickness:</strong><br>
          <code>A_req = (m · g) / σ_stat = (0.6 × 10 N) / 5,500 N/m² = 0.001091 m² = <strong>10.91 cm²</strong></code><br>
          <code>d = h / (h/d) = 80 cm / 35 = <strong>2.29 cm</strong></code></li>
        <li><strong>Area check:</strong> <code>A_req = 10.91 cm² ≤ A_avail = 20 × 23 = 460 cm²</code> → <strong>Sufficient!</strong></li>
      </ol>
    `
  },
  {
    id: "ch1-19",
    chapter: 1,
    slides: "Ch. 1 · Slides 278–285",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2023"],
    examDetail: "SoSe 2023 Task 3 (6 pts)",
    question: "Define composite materials (fill-in-the-blank exam wording), name the 3 composite types, and list the layers of a beverage carton.",
    answerHtml: `
      <p><strong>Exam Definition (SoSe 2023):</strong> Composite materials are multilayer packaging materials consisting of a combination of two or more <strong>materials of different types</strong>, which are firmly bonded together and <strong>cannot be separated by hand</strong>. They unite typical mechanical, <strong>physical, and chemical properties</strong> so that negative properties are <strong>covered by positive properties</strong>.</p>
      <p><strong>3 Types:</strong> (1) <em>Fiber composites</em> (e.g., fiber-reinforced tape), (2) <em>Particle composites</em> (e.g., glass bottle strengthening), (3) <em>Laminated composites</em> (multi-layer films via laminating, coextrusion, coating).</p>
      <p><strong>Beverage Carton Layers (outer → inner):</strong> PE (moisture) / Cardboard (stability) / PE (moisture) / Aluminum (light &amp; aroma barrier) / PE (liquid barrier &amp; sealing).</p>
    `
  },
  {
    id: "ch1-20",
    chapter: 1,
    slides: "Ch. 1 · Slides 215–221",
    priority: "tested",
    type: "diagram",
    diagramKey: "corrugatedBoard",
    exams: ["SoSe2020", "WiSe2022"],
    examDetail: "SoSe 2020 Task 8 (10 pts) · WiSe 2022/23 Task 1 (8 pts)",
    question: "How is corrugated board manufactured, what are its main advantages, and what are its structural types (with layer names)?",
    answerHtml: `
      <p><strong>Manufacturing:</strong> Gluing one or more layers of fluted/corrugated paper to flat liner sheets of paper or cardboard on one or both sides.</p>
      <p><strong>Main Advantages:</strong> Cover liners, flutes, and intermediate papers create a lightweight, stable <strong>sandwich structure</strong> with a superior <strong>strength-to-weight ratio</strong> and good <strong>shock-damping</strong> properties.</p>
      <p><strong>Types:</strong> Single-faced (1 flute + 1 liner), Single-wall (2 liners + 1 flute), Double-wall (outer liner + flute + intermediate paper + flute + inner liner; e.g. BC or EB flutes for 10–45 kg loads).</p>
    `
  },
  {
    id: "ch1-21",
    chapter: 1,
    slides: "Ch. 1 · Slides 183–276",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Lecture Material Facts",
    question: "Summarize the key technical facts & numbers for the 5 main packaging materials: Wood (ISPM 15), Paper/Board, Glass, Aluminum/Tinplate, and Plastics.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Material (DE Sales Share)</th><th>Key Exam-Worthy Facts</th></tr></thead>
        <tbody>
          <tr><td><strong>Paper &amp; Board (46.6%)</strong></td><td>Paper &lt; 220 g/m²; Cardboard 150–600 g/m²; Solid board &gt; 225 g/m² (glued or couched). Waste paper loses long fiber strength.</td></tr>
          <tr><td><strong>Plastics (34.6%)</strong></td><td>Top 6: <strong>PE, PP, PVC, PS, PUR, PET</strong> (all thermoplastics). Density 0.9–2.0 g/cm³; low heat resistance (&lt; 100 °C).</td></tr>
          <tr><td><strong>Glass (9.2%)</strong></td><td>Amorphous melt (1600 °C), 100% gas/liquid tight, ~2.5 g/cm³. Cullet saves ~25% energy (max cullet: green 95%, white 70%, brown 60%).</td></tr>
          <tr><td><strong>Metals (7.0%)</strong></td><td><strong>Al:</strong> bauxite electrolysis (10–15 kWh/kg), 2.7 g/cm³, tight ≥ 26 μm, must coat internally against acid/salt.<br><strong>Tinplate:</strong> steel &lt; 0.5 mm + tin &gt; 99.75% purity; heat-proof, non-flammable.</td></tr>
          <tr><td><strong>Wood (2.6%)</strong></td><td>Cellulose/hemicellulose/lignin; hygroscopic. <strong>ISPM 15</strong> applies to solid wood ≥ 6 mm: <strong>Heat Treatment 56 °C core for ≥ 30 min</strong>.</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch1-22",
    chapter: 1,
    slides: "Ch. 1 · Slides 303–330",
    priority: "tested",
    type: "formula",
    exams: ["SoSe2021", "SoSe2022", "WiSe2022"],
    examDetail: "SoSe 2021 T7 (10 pts) · SoSe 2022 T3 (19 pts) · WiSe 2022/23 T2 (6 pts) & T4 (19 pts)",
    question: "Worked Exam: (1) What is the main advantage of a rotary stacking container? (2) Derive minimal blank surface area for a 0.75 L cylinder and a 1 L cuboid (fixed h = 20 cm).",
    answerHtml: `
      <p><strong>1. Rotary Stacking Container:</strong> Rotating empty containers by <strong>180°</strong> lets them nest inside one another, drastically saving empty return transport/storage volume.</p>
      <p><strong>2a. Optimal Cylinder (V = 0.75 L = 750 cm³, SoSe 2022):</strong><br>
      <code>F(r) = 2πr² + 2V/r</code> → set <code>F'(r) = 4πr − 2V/r² = 0</code> → <code>r = ∛(V / 2π) = ∛(750 / 2π) = <strong>4.9 cm</strong></code>.<br>
      Diameter <code>d = <strong>9.8 cm</strong></code>, Height <code>h = V/(πr²) = <strong>9.8 cm</strong></code> (always <strong>h = d</strong>!). Area <code>F = <strong>456.97 cm²</strong></code>.</p>
      <p><strong>2b. Optimal Cuboid (V = 1 L = 1,000 cm³, fixed h = 20 cm, WiSe 2022/23):</strong><br>
      <code>F(b) = 2V/h + 2V/b + 2hb</code> → set <code>F'(b) = −2V/b² + 2h = 0</code> → <code>b = √(V / h) = √(1000/20) = <strong>7.07 cm</strong></code>.<br>
      Length <code>a = <strong>7.07 cm</strong></code> (square base <strong>a = b</strong>!). Area <code>F = <strong>665.69 cm²</strong></code>.</p>
    `
  }
);
