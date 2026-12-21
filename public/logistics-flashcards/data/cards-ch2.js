window.LS_DATA = window.LS_DATA || {};
window.LS_DATA.cards = window.LS_DATA.cards || [];

window.LS_DATA.cards.push(
  {
    id: "ch2-01",
    chapter: 2,
    slides: "Ch. 1 · Slide 66 · Ch. 2 · Slides 3, 70",
    priority: "high",
    type: "table",
    exams: ["SoSe2023"],
    examDetail: "SoSe 2023 Task 1 (3.5 pts)",
    question: "Classify the 14 standard loading aids into Supporting, Enclosing, and Closing categories (exact SoSe 2023 exam table).",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Category</th><th>Loading Aids</th><th>Protection Level (VDI 3968)</th></tr></thead>
        <tbody>
          <tr><td><strong>Supporting</strong></td><td>Euro pallet, Stake pallet, Slip sheet, Flat, Workpiece carrier, Tool carrier</td><td>None–low → additional load securing mandatory.</td></tr>
          <tr><td><strong>Enclosing</strong></td><td>Grid box pallet, Box pallet, Roll pallet, Pallet with foldable collapsible frame</td><td>Good mechanical → check form closure; secure if missing.</td></tr>
          <tr><td><strong>Closing</strong></td><td>ISO container, European/Inland container, Swap body, Pallet tank, Air cargo ULD</td><td>Good mechanical, climatic, chemical &amp; biological protection.</td></tr>
        </tbody>
      </table>
    `,
    tip: "Memory trick: Supporting = flat/open underneath; Enclosing = walls/frame around sides; Closing = fully sealed roof + walls + doors."
  },
  {
    id: "ch2-02",
    chapter: 2,
    slides: "Ch. 2 · Slides 2, 16, 20",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Lecture Comparison",
    question: "Compare One-Way vs. Reusable transport packaging systems (variants, advantages, disadvantages), and state the pros/cons of forming loading units.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Criterion</th><th>One-Way System</th><th>Reusable System</th></tr></thead>
        <tbody>
          <tr><td><strong>Variants</strong></td><td>Single-use packaging</td><td><em>Closed</em> (intra-company, sector like VDA) or <em>Open</em> (EPAL Euro pallets, grid boxes)</td></tr>
          <tr><td><strong>Advantages</strong></td><td>Low manufacturing cost, low weight, easy distribution, custom design, no cleaning</td><td>Reuse, complies with packaging law, pool sharing (&gt;625M EPAL pallets), standardized comparability</td></tr>
          <tr><td><strong>Disadvantages</strong></td><td>Environmental waste, disposable culture</td><td>Capital tied up, return/repair/cleaning/admin costs, possible modularization constraints</td></tr>
        </tbody>
      </table>
      <p><strong>Forming LUs:</strong> <em>Pros:</em> faster handling/transshipment, standardized equipment, lower total material flow cost. <em>Cons:</em> extra palletizing effort, slightly lower net space utilization vs. bare goods.</p>
    `
  },
  {
    id: "ch2-03",
    chapter: 2,
    slides: "Ch. 2 · Slides 21–26",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2018", "SoSe2019"],
    examDetail: "SoSe 2018 Task 2 (10 pts) · SoSe 2019 Task 4 (10 pts)",
    question: "Compare the pallet return / exchange models: Direct return, Cologne (step-by-step / changing locations), Bonn (subsequent / identical locations), and Pool operator.",
    answerHtml: `
      <ul>
        <li><strong>Direct Return:</strong> Empty pallets shipped directly back from recipient to supplier → high empty-transport cost &amp; administration.</li>
        <li><strong>Cologne Exchange (Changing Locations / Immediate 1:1 Swap):</strong> Carrier brings empty pallets (e.g., 34) to supplier → receives 34 loaded LUs → delivers to recipient → immediately receives 34 empties back. Best for <em>irregular / changing partners</em>.</li>
        <li><strong>Bonn Exchange (Identical Locations / Subsequent Return):</strong> Carrier delivers loaded LUs and collects empties from recipient without bringing empties to supplier first; accumulated empties are returned in bulk to supplier later (e.g., monthly). Best for <em>regular routes with identical partners</em>; requires clear client contract/tracking.</li>
        <li><strong>Pool Operator (e.g., CHEP / IPP):</strong> Third-party service provider owns, collects, repairs, and redistributes empty pallets across the network.</li>
      </ul>
    `
  },
  {
    id: "ch2-04",
    chapter: 2,
    slides: "Ch. 2 · Slides 27–32",
    priority: "tested",
    type: "concept",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 4 (10 pts)",
    question: "What is a slip sheet, how is it handled (step-by-step), and what are its advantages and disadvantages compared to wooden pallets?",
    answerHtml: `
      <p><strong>Definition:</strong> A thin, strong corrugated fiberboard or plastic sheet with gripping tabs placed under a unit load instead of a pallet.</p>
      <p><strong>Push-Pull Handling Procedure:</strong> (1) Forklift with <em>push-pull attachment</em> extends pantograph faceplate; (2) Hydraulic gripper jaws clamp the slip sheet tab; (3) Pantograph retracts, pulling the sheet and load onto thin wide platens; (4) To unload, faceplate pushes the load off the platens onto the destination surface.</p>
      <ul>
        <li><strong>Advantages:</strong> Only <strong>10–30%</strong> of pallet cost; only <strong>1–5%</strong> of pallet weight and volume (huge savings in export/ocean containers); no ISPM 15 wood pest issues or pallet return.</li>
        <li><strong>Disadvantages:</strong> Slower handling; higher risk of load damage inside warehouses; heavy attachment reduces forklift payload capacity.</li>
      </ul>
    `
  },
  {
    id: "ch2-05",
    chapter: 2,
    slides: "Ch. 2 · Slides 58–60",
    priority: "tested",
    type: "table",
    exams: ["SoSe2020"],
    examDetail: "SoSe 2020 Task 1 (10 pts)",
    question: "Compare Euro pallet (1200×800) and Industrial pallet (1200×1000) capacities across ISO containers, Inland containers, Swap bodies, and Semi-trailers.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Cargo Hold</th><th>Internal L × W [m]</th><th>Euro Pallets (Area %)</th><th>Ind. Pallets (Area %)</th></tr></thead>
        <tbody>
          <tr><td><strong>20' ISO Container</strong></td><td>5.898 × 2.352</td><td><strong>11</strong> (76.1%)</td><td><strong>10</strong> (86.5%)</td></tr>
          <tr><td><strong>40' ISO Container</strong></td><td>12.032 × 2.352</td><td><strong>24</strong> (81.4%)</td><td><strong>21</strong> (89.0%)</td></tr>
          <tr><td><strong>20' Inland B6</strong></td><td>5.900 × 2.440</td><td><strong>14</strong> (93.4%)</td><td><strong>10</strong> (83.4%)</td></tr>
          <tr><td><strong>40' Inland B12</strong></td><td>12.000 × 2.440</td><td><strong>28</strong> (91.8%)</td><td><strong>22</strong> (90.2%)</td></tr>
          <tr><td><strong>Swap Body C715</strong></td><td>7.050 × 2.425</td><td><strong>17</strong> (95.5%)</td><td><strong>14</strong> (98.3%)</td></tr>
          <tr><td><strong>Semi-trailer (13.62 m)</strong></td><td>13.620 × 2.440</td><td><strong>34</strong> (98.2%)</td><td><strong>26</strong> (93.9%)</td></tr>
        </tbody>
      </table>
      <p><strong>Key Insight:</strong> ISO containers are only 2.352 m wide internally (&lt; 2.40 m), preventing 3 Euro pallets side-by-side! Inland containers and swap bodies are ≥ 2.425 m wide, boosting Euro pallet area utilization from ~76–81% to &gt; 91–98%.</p>
    `
  },
  {
    id: "ch2-06",
    chapter: 2,
    slides: "Ch. 2 · Slides 57–60",
    priority: "tested",
    type: "diagram",
    diagramKey: "swapBodyC715",
    exams: ["SoSe2020"],
    examDetail: "SoSe 2020 Task 1 (10 pts)",
    question: "Worked Exam (SoSe 2020): A Swap Body C715 (inner 7.050 × 2.425 m) is loaded with Euro pallets. How many fit, how are they arranged, and how do you cheaply secure the residual gap?",
    answerHtml: `
      <ul>
        <li><strong>Arrangement:</strong> 5 rows of 3 Euro pallets placed <strong>lengthwise</strong> (5 × 1.20 = 6.00 m length; 3 × 0.80 = 2.40 m width → <strong>15 pallets</strong>) + 1 row of 2 pallets placed <strong>crosswise</strong> (0.80 m length; 2 × 1.20 = 2.40 m width → <strong>2 pallets</strong>).</li>
        <li><strong>Total Capacity:</strong> <code>15 + 2 = <strong>17 Euro pallets</strong></code> (6.80 m length used, leaving 0.25 m residual space).</li>
        <li><strong>Minimal-effort gap securing:</strong> Insert <strong>two empty Euro pallets standing vertically</strong> (2 × 0.144 m ≈ 0.25–0.29 m) to form-lock the remaining gap against shifting.</li>
      </ul>
    `
  },
  {
    id: "ch2-07",
    chapter: 2,
    slides: "Ch. 2 · Slides 54, 70–72",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Concepts",
    question: "Explain the 6-digit Bay-Row-Tier container ship addressing system and UIC 435-4 EUR pallet inspection criteria.",
    answerHtml: `
      <p><strong>Bay-Row-Tier System (6 digits: BB-RR-TT):</strong></p>
      <ul>
        <li><strong>Bay (lengthwise):</strong> <strong>Odd</strong> numbers = 20' container bays; <strong>Even</strong> numbers = 40' container bays spanning two 20' bays.</li>
        <li><strong>Row (crosswise, viewed from stern):</strong> Numbered outward from centerline — <strong>even to the left (port)</strong>, <strong>odd to the right (starboard)</strong>.</li>
        <li><strong>Tier (vertical):</strong> Stack level (below deck vs. on deck, e.g., 82, 84, 86, 88 on deck).</li>
      </ul>
      <p><strong>UIC 435-4 EUR Pallet Assessment:</strong> (1) Determination (reusable?), (2) Assessment (general condition → waste?), (3) Defects (user-remediable?), (4) Damage (must leave pool for repair).</p>
    `
  },
  {
    id: "ch2-08",
    chapter: 2,
    slides: "Ch. 2 · Slides 91–92",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Concepts",
    question: "Compare Column Stacking vs. Interlock (Composite) Stacking, and explain how pallet overhang vs. underhang affects load-bearing strength.",
    answerHtml: `
      <ul>
        <li><strong>Column Stacking:</strong> Boxes aligned directly corner-on-corner → <strong>maximum compressive strength utilization</strong> (highest vertical load transfer via box corners), but lower lateral stability.</li>
        <li><strong>Interlock (Composite) Stacking:</strong> Alternating layer patterns (brick-like) → <strong>higher overall load unit stability</strong> against falling apart, but reduced vertical compressive strength (up to ~40–50% lower).</li>
        <li><strong>Stacking Deviations:</strong> Column offset, inclined stacks, and <strong>pallet overhangs</strong> all significantly <em>reduce</em> load-carrying capacity. <strong>Pallet underhangs</strong> waste space but <em>do not reduce strength</em>.</li>
      </ul>
    `
  },
  {
    id: "ch2-09",
    chapter: 2,
    slides: "Ch. 1 · Slide 68 · Ch. 2 · Slide 95",
    priority: "tested",
    type: "table",
    exams: ["SoSe2019", "SoSe2026"],
    examDetail: "SoSe 2019 Task 3 (6 pts — list 12) · SoSe 2026 Task 1e",
    question: "List at least 12 load unit securing means, organized by One-Way vs. Reusable and contact type.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Contact Type</th><th>One-Way Securing Means</th><th>Reusable Securing Means</th></tr></thead>
        <tbody>
          <tr><td><strong>Line / Point</strong></td><td>Steel strap, plastic strap, cord, packing wire</td><td>Lashing / strapping band, rubber band, cuff, ropes &amp; chains</td></tr>
          <tr><td><strong>Flat / Area</strong></td><td>Shrink film, stretch film, intermediate layers (cardboard)</td><td>Nets, inverted hoods, pallet collars/frames, grid frames, folding box tops</td></tr>
          <tr><td><strong>Additional Safety</strong></td><td>Anti-slip adhesives / bonding agents, surface roughening</td><td>Edge protection, safety crosses &amp; beams, metal interlayers, clip-on corners</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch2-10",
    chapter: 2,
    slides: "Ch. 2 · Slides 110–115 (VDI 3968 Part 5)",
    priority: "high",
    type: "concept",
    exams: ["WiSe2025", "SoSe2020", "SoSe2018"],
    examDetail: "WiSe 2025 Task 3 (8 pts) · SoSe 2020 Task 2 (8 pts) · SoSe 2018 Task 3 (6 pts)",
    question: "Explain the physical principle behind 'stretching' as a load unit securing method, and describe the 3 main stretching methods (with film thicknesses & pros/cons).",
    answerHtml: `
      <p><strong>Principle:</strong> Plastic film is <strong>mechanically stretched</strong> (e.g., 250% stretch turns 1 m into 3.5 m), generating high internal tension. When wrapped around the loading unit in its stretched state, the restoring tension exerts holding forces onto the goods.</p>
      <ol>
        <li><strong>Spiral Stretching (17–50 μm):</strong> Film guided helically via rotary table + braking or pre-stretch rolls. <em>Advantage:</em> low material consumption (number of wraps adjustable; reefed foot winding anchors load to pallet).</li>
        <li><strong>Stretch Hooding (40–200 μm):</strong> Gusseted tube/hood is reefed and stretched above the LU, then inverted down over it without side friction. <em>Advantages:</em> waterproof/weatherproof, high pre-stretch → very stable LUs.</li>
        <li><strong>Banding / Curtain Stretching (up to 200 μm):</strong> Full-height film guided around LU and welded. <em>Advantage:</em> high machine throughput. <em>Disadvantage:</em> only suitable for LUs of <strong>constant height</strong>.</li>
      </ol>
    `,
    tip: "One of the most reliably recurring 8-point questions in the entire course — appeared in 2018, 2020, and WiSe 2025!"
  },
  {
    id: "ch2-11",
    chapter: 2,
    slides: "Ch. 2 · Slides 98–107, 116–120",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2026"],
    examDetail: "SoSe 2026 Task 1e · Core Lecture Securing Methods",
    question: "Compare Strapping, Shrinking, and Counter-Hood Stretching (Palletless Loading Units).",
    answerHtml: `
      <ul>
        <li><strong>Strapping:</strong> Tensile forces in horizontal/vertical plastic, steel, or textile straps act as compressive forces preventing slipping; often paired with edge protectors or inverted trays.</li>
        <li><strong>Shrinking:</strong> Film (<strong>25–150 μm</strong>) containing <em>"frozen stresses"</em> is placed over the LU and heated to <strong>110–130 °C</strong>, shrinking tightly around the contour. Waterproof; supports palletless LUs, but consumes thermal energy.</li>
        <li><strong>Counter-Hood Stretch (Palletless LUs):</strong> Secures cartons without a pallet (handled via adjustable fork tines). <em>Pros:</em> no empty pallet storage/return/repair/exchange/capital, no export wood rules, <strong>+5–10% higher</strong> truck/container utilization. <em>Cons:</em> special handling equipment &amp; longer loading/unloading times.</li>
      </ul>
    `
  },
  {
    id: "ch2-12",
    chapter: 2,
    slides: "Ch. 2 · Slides 78–80",
    priority: "high",
    type: "formula",
    exams: ["SoSe2024"],
    examDetail: "SoSe 2024 Task 1 (13 pts)",
    question: "Worked Exam (SoSe 2024): A palletizing robot takes 3.3 s to grip, 5.3 s to move to pallet, 2.1 s to place, and 5.3 s to return. (1) Single-gripper throughput & LU/h (4 layers × 12 boxes)? (2) 4-fold gripper adds +1.8 s to grip and +1.8 s to place: new throughput & % gain? (3) Min. speed of 35 cm wide conveyor if box pitch = 40 cm?",
    answerHtml: `
      <ol>
        <li><strong>Single gripper:</strong> <code>T_c = 3.3 + 5.3 + 2.1 + 5.3 = 16.0 s</code> → <code>Q = 3600 / 16.0 = <strong>225 boxes/h</strong></code>.<br>
          LUs/h: <code>225 / (4 × 12) = <strong>4.69 LU/h</strong></code>.</li>
        <li><strong>4-fold gripper:</strong> <code>T_c,4 = (3.3+1.8) + 5.3 + (2.1+1.8) + 5.3 = 19.6 s</code>.<br>
          <code>Q_4 = 4 × (3600 / 19.6) = <strong>734.7 boxes/h</strong></code> (0.2041 pcs/s).<br>
          Relative increase: <code>(734.7 − 225) / 225 = <strong>+227%</strong></code>.</li>
        <li><strong>Minimum infeed conveyor speed</strong> <em>(35 cm width is a distractor!)</em>:<br>
          <code>v_F = Q_4 · e = 0.2041 pcs/s × 0.40 m = <strong>0.082 m/s (4.9 m/min)</strong></code>.</li>
      </ol>
    `,
    tip: "Watch for distractors: conveyor width (35 cm) or conveyor length is irrelevant to Q = v / e!"
  },
  {
    id: "ch2-13",
    chapter: 2,
    slides: "Ch. 2 · Slides 127–133",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2018"],
    examDetail: "SoSe 2018 Task 4 (5 pts)",
    question: "Describe the goods-receiving process at the loading zone interface (external → internal material flow) and name the 7 components of a rear loading gate.",
    answerHtml: `
      <p><strong>Goods Receiving Interface (External → Internal):</strong> Cargo space identification (yard check-in) → Truck buffer / dock assignment → Cargo identification → Unloading &amp; unlocking cargo securing → Receiving buffer → Unstacking / depalletizing → Goods identification (quality &amp; quantity check into WMS).</p>
      <p><strong>7 Components of a Rear Loading Gate:</strong></p>
      <ol>
        <li>Sectional gate</li>
        <li>Stoplight (dock traffic light)</li>
        <li>Dock shelter / sealing</li>
        <li>Lorry / truck (with tail lift)</li>
        <li>Loading bridge (dock leveler)</li>
        <li>Cushioning dock bumpers / buffers</li>
        <li>Wheel chock / brake wedge with warning contact</li>
      </ol>
    `
  },
  {
    id: "ch2-14",
    chapter: 2,
    slides: "Ch. 2 · Slides 141–147 (VDI 2700)",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Legal & Safety Concepts",
    question: "Under VDI 2700, what are the objectives of vehicle cargo securing, the duties of vehicle owner vs. driver, and the purpose of a Load Distribution Plan (VDI 2700 Sheet 4)?",
    answerHtml: `
      <p><strong>Objectives:</strong> Protect cargo from damage/loss; protect road users and vehicles from injury/damage.</p>
      <ul>
        <li><strong>Vehicle Owner:</strong> Provide a suitable vehicle, ensure safe loading, maintain body/superstructure and securing accessories.</li>
        <li><strong>Driver:</strong> Check load securing &amp; distribution <strong>before departure</strong> (even if loaded by others — must refuse to drive if unsafe!), re-check during transport, adapt driving behavior.</li>
        <li><strong>Load Distribution Plan (VDI 2700 Sheet 4):</strong> Ensures the cargo's center of gravity stays within the permissible zone so axle loads are neither exceeded (damages tires/axles, impairs braking) nor underloaded (impairs steering). If outside the zone, payload must be reduced or shifted.</li>
      </ul>
    `
  }
);
