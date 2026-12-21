window.LS_DATA = window.LS_DATA || {};
window.LS_DATA.cards = window.LS_DATA.cards || [];

window.LS_DATA.cards.push(
  {
    id: "ch5-01",
    chapter: 5,
    slides: "Ch. 5 · Slides 1–5, 35 (VDI 3590)",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Order Picking Definition & Chain",
    question: "State the VDI 3590 definition of order picking, the 6-step order-picking information/process chain, and the key material flow units.",
    answerHtml: `
      <p><strong>Definition (VDI 3590):</strong> <em>"The aim of order picking is to assemble partial quantities (items) from a total quantity of goods (assortment) on the basis of requirements (orders)."</em></p>
      <p><strong>6-Step Sub-Process Chain:</strong> Receive orders → Generate picking orders → Assign picking orders → Set up devices → Process picking order (<strong>Collect → Remove → Drop</strong>) → Confirm picking order.</p>
      <p><strong>Key Units:</strong> Assortment, Order, Order line (<em>Position</em>), Picks per order line, Storage unit, <strong>Deployment unit</strong> (presented for picking), <strong>Picking unit</strong> (taken by picker), Collection unit, Shipping unit.</p>
    `
  },
  {
    id: "ch5-02",
    chapter: 5,
    slides: "Ch. 5 · Slides 7–8 (Schulte 2017)",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core OPS Taxonomy",
    question: "How are Order Picking Systems (OPS) classified according to Schulte (Human Picker: P2G vs. G2P, and Automatic Picking)?",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Category</th><th>Provision Principle</th><th>System Examples</th></tr></thead>
        <tbody>
          <tr><td><strong>Person-to-Goods (P2G)</strong></td><td>Static provision (human walks/drives)</td><td>Ground storage, shelving/containers, flow rack with manual S/RM, HBW with picker on man-up S/RM</td></tr>
          <tr><td><strong>Goods-to-Person (G2P)</strong></td><td>Dynamic provision (goods come to picker)</td><td>HBW / ASPW with automatic S/RM, Lean Lift, vertical carousel, flow rack with auto S/RM, 3D-robot / AutoStore</td></tr>
          <tr><td><strong>Automatic Picking</strong></td><td>No human picker</td><td>Picking robots (standalone / container-rack), automatic dispenser machines (<strong>A-Frame</strong>)</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch5-03",
    chapter: 5,
    slides: "Ch. 5 · Slide 29 (Schulte 2017)",
    priority: "high",
    type: "table",
    exams: ["WiSe2019", "WiSe2025"],
    examDetail: "WiSe 2019/20 Task 7 (22 pts) · WiSe 2025 Task 7 (11 pts)",
    question: "Compare Person-to-Goods (Static) vs. Goods-to-Person (Dynamic) Order Picking across advantages, disadvantages, and suitability criteria.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Criterion</th><th>Person-to-Goods (P2G / Static)</th><th>Goods-to-Person (G2P / Dynamic)</th></tr></thead>
        <tbody>
          <tr><td><strong>Advantages</strong></td><td>Direct access to all items; flexible for demand swings; shorter order throughput times; low capex; rush orders easy</td><td>High picks/picker (nearly zero walking); optimal ergonomic workstation; heavy lifting aids &amp; value-add (weighing/cutting); easy empty-LU removal</td></tr>
          <tr><td><strong>Disadvantages</strong></td><td>Poorer ergonomics; lower throughput on small orders (long travel); harder replenishment &amp; empty-LU removal</td><td>Few items accessible at once; low flexibility for peaks; high investment (conveyors/controls); longer order throughput time</td></tr>
          <tr><td><strong>Suitability</strong></td><td><strong>x &gt; 5</strong>, <strong>n &gt; 10</strong>, manual picks without aids, rush orders, low budget</td><td><strong>x &lt; 3</strong>, <strong>n &lt; 10</strong>, heavy items needing aids, steady high utilization, high labor cost savings</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch5-04",
    chapter: 5,
    slides: "Ch. 5 · Slides 26–29",
    priority: "tested",
    type: "formula",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 7c · Core P2G vs. G2P KPIs",
    question: "Define the decision KPIs x and n for selecting between P2G and G2P picking, and explain how the 'repack effect' can shift a system's suitability.",
    answerHtml: `
      <div class="formula-box">
        x = (Number of parts per deployment unit) / (Average picks per order line)<br>
        n = Average number of order lines (positions) per order
      </div>
      <ul>
        <li><strong>Example 1:</strong> 120 parts per deployment unit, 6 picks/line → <code>x = 120/6 = 20 (&gt; 5)</code>, <code>n &gt; 10</code> → choose <strong>P2G</strong> (otherwise you'd transport huge pallets just to take 5% of the goods!).</li>
        <li><strong>Example 2 (Repack Effect):</strong> Repack into smaller 12-part totes → <code>x = 12/6 = 2 (&lt; 3)</code>, <code>n &lt; 10</code> → now <strong>G2P</strong> becomes efficient because each delivered tote yields half its content per visit!</li>
      </ul>
    `
  },
  {
    id: "ch5-05",
    chapter: 5,
    slides: "Ch. 5 · Slides 18–19",
    priority: "high",
    type: "concept",
    exams: ["WiSe2025", "WiSe2019"],
    examDetail: "WiSe 2025 Task 7 (11 pts) · WiSe 2019/20 Task 7a–b (10 pts)",
    question: "Worked Exam (WiSe 2025): Name the key components of a Goods-to-Person (G2P) workstation, describe its process-oriented picking cycle, and list the explicit conveyor chain from storage to deployment.",
    answerHtml: `
      <p><strong>Diagram Components (4 pts):</strong> Storage compartment, Storage/Retrieval machine (S/RM), Converter, Belt conveyor, Roller conveyor, U-shaped Picker workstation (Picker-U), Picker, Shipping unit for order.</p>
      <p><strong>Process-Oriented Picking Cycle (4 pts):</strong></p>
      <ol>
        <li><em>Base (Info):</em> Create &amp; optimize picking list.</li>
        <li><em>Loop n times (per order line):</em> Automated transport to deployment area → Pick goods → Drop goods into shipping unit → Confirm position (Info) → <strong>Return transport of opened LU</strong> OR <strong>Discharge empty LU</strong>.</li>
        <li><em>Base closing:</em> Confirm picking order (Info) → Transport shipping unit to shipping.</li>
      </ol>
      <p><strong>Explicit Conveyor Chain (3 pts):</strong><br>
      <code>Storage compartment → S/RM → Roller conveyor → Belt conveyor → (Converter → Roller conveyor) → Deployment area</code></p>
    `
  },
  {
    id: "ch5-06",
    chapter: 5,
    slides: "Ch. 5 · Slide 10",
    priority: "core",
    type: "concept",
    exams: ["SoSe2019"],
    examDetail: "SoSe 2019 Task 8 (8 pts) · Core P2G Cycle",
    question: "Describe the process-oriented working cycle for a Person-to-Goods (P2G) picking system.",
    answerHtml: `
      <ol>
        <li><strong>Base Setup:</strong> Receive picking order → Create/optimize picking list → Select &amp; pick up empty collection unit (cart/tote/pallet).</li>
        <li><strong>Order Line Loop (repeat <em>n</em> times):</strong>
          <ul>
            <li>Walk/drive to storage location (<em>Collect</em>)</li>
            <li>Search &amp; remove required quantity (<em>Remove</em>)</li>
            <li>Place items into collection unit (<em>Drop</em>)</li>
            <li>Confirm picked position (paper tick / barcode scan / voice / light button)</li>
          </ul>
        </li>
        <li><strong>Base Closing:</strong> Travel back to base/shipping → Confirm complete picking order → Hand over filled collection unit for packing/dispatch.</li>
      </ol>
    `
  },
  {
    id: "ch5-07",
    chapter: 5,
    slides: "Ch. 5 · Slides 33, 117–119",
    priority: "tested",
    type: "diagram",
    diagramKey: "abcCurve",
    exams: ["WiSe2022"],
    examDetail: "WiSe 2022/23 Task 5 (8 pts)",
    question: "What are the 3 criteria for Structural Organisation (Zoning), what is the classic ABC access-frequency split, and how do the 4 ABC zoning layouts compare?",
    answerHtml: `
      <p><strong>3 Zoning Criteria (VDI 3590):</strong> (1) <em>Physical item properties</em> (size, volume, weight), (2) <em>Quantitative turnover</em> (access frequency / ABC — e.g., A-items in flow racks, B/C in shelving), (3) <em>Special properties</em> (temperature zones, security/hazmat, assortment size).</p>
      <p><strong>Typical ABC Split:</strong> <strong>A-items</strong> = 10% of SKUs / <strong>70%</strong> of accesses; <strong>B-items</strong> = 20% of SKUs / <strong>20%</strong> of accesses (cum. 90%); <strong>C-items</strong> = ~70% of SKUs / <strong>10%</strong> of accesses.</p>
      <p><strong>4 ABC Zoning Layouts:</strong> <em>Segment</em> (short paths, medium congestion, easy split) · <em>Radial</em> (short paths, high congestion, hard split) · <em>Strip</em> (short paths, high congestion, easy split) · <em>Edge/Perimeter</em> (very short paths, pairs with midpoint heuristic).</p>
    `
  },
  {
    id: "ch5-08",
    chapter: 5,
    slides: "Ch. 5 · Slides 35–46, 52",
    priority: "high",
    type: "table",
    exams: ["SoSe2018", "SoSe2021", "SoSe2026"],
    examDetail: "SoSe 2018 T8b (10 pts) · SoSe 2021 T2 (10 pts) · SoSe 2026 T6 (8 pts)",
    question: "Explain the 3 dimensions of Order-Picking Process Organisation: Collection (Serial vs. Parallel), Removal (Order vs. Item), and Drop (Order vs. Item).",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Process Step</th><th>Option A</th><th>Option B</th></tr></thead>
        <tbody>
          <tr><td><strong>1. Collection (Path)</strong></td><td><strong>Serial:</strong> 1 picker processes orders one-by-one, OR 1 tote passes sequentially through zones (e.g., cold → warm / Nest).</td><td><strong>Parallel:</strong> 1 picker pushes a multi-order cart for several orders at once, OR multiple pickers pick split parts of 1 order simultaneously across zones.</td></tr>
          <tr><td><strong>2. Removal (Pick)</strong></td><td><strong>Order-oriented:</strong> Picked for a specific order (best for <em>many lines/order</em>, simple IT).</td><td><strong>Item-oriented (Batch):</strong> Picked in bulk for a batch of orders (best for <em>few lines/order</em>, complex IT, requires 2nd sorting stage).</td></tr>
          <tr><td><strong>3. Drop (Put)</strong></td><td><strong>Order-oriented:</strong> Placed directly into the order's collection/shipping container (single-stage).</td><td><strong>Item-oriented:</strong> Placed on a conveyor → identified and sorted into individual orders in Stage 2 (two-stage).</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch5-09",
    chapter: 5,
    slides: "Ch. 5 · Slides 39–42",
    priority: "tested",
    type: "concept",
    exams: ["WiSe2019"],
    examDetail: "WiSe 2019/20 Task 7d (8 pts)",
    question: "Explain Single-Stage vs. Two-Stage (Batch) Order Picking, including the components of a 2-stage system and when each is preferred.",
    answerHtml: `
      <ul>
        <li><strong>Single-Stage Picking:</strong> Order-oriented removal &amp; order-oriented drop directly into each customer's shipping carton. Simple IT, no extra sorting step, ideal when orders have <strong>many order lines</strong>.</li>
        <li><strong>Two-Stage Picking (Item-Oriented / Batch Picking):</strong>
          <ul>
            <li><em>Stage 1:</em> Pickers consolidate identical SKUs across a batch of orders (minimizing walking distances!) and drop items onto a takeaway conveyor or batch tote.</li>
            <li><em>Stage 2:</em> An <strong>identification station + automated sorter</strong> (or put-wall) distributes the picked items into individual customer order chutes/cartons.</li>
            <li><em>Best for:</em> Many small orders with <strong>few order lines per order</strong> and high SKU overlap (e.g., e-commerce, books, apparel); requires complex WMS/IT.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: "ch5-10",
    chapter: 5,
    slides: "Ch. 5 · Slides 53–57, 60",
    priority: "high",
    type: "diagram",
    diagramKey: "opsNest",
    exams: ["SoSe2026", "SoSe2018"],
    examDetail: "SoSe 2026 Task 6 (8 pts) · SoSe 2018 Task 8b (10 pts)",
    question: "Worked Exam (SoSe 2026): Explain and sketch the 'Station' or 'Nest' picking principle in 2 variants — (1) Roller conveyors and (2) AMRs — and state its advantages over a single-zone system.",
    answerHtml: `
      <p><strong>Classification:</strong> <strong>Serial multi-zone collection</strong> + <strong>order-oriented removal</strong> + <strong>order-oriented drop</strong>.</p>
      <ul>
        <li><strong>Variant 1 (Roller Conveyors):</strong> Shelf/flow-rack zones line both sides of a central roller conveyor loop (e.g., Zones 1–6 top, 7–12 bottom). Order totes automatically travel from zone to zone (stopping only at zones with needed items).</li>
        <li><strong>Variant 2 (AMRs / Robot-to-Zone):</strong> Warehouse aisles are divided into picker "nests"; autonomous mobile robots automatically carry order totes between nests and the central base/dispatch.</li>
        <li><strong>Key Advantage vs. Single-Zone (2 pts):</strong> Automatic zone-to-zone transport means each picker walks <strong>only short distances inside their own zone</strong> — drastically cutting non-value-adding travel time and boosting pick performance!</li>
      </ul>
    `
  },
  {
    id: "ch5-11",
    chapter: 5,
    slides: "Ch. 5 · Slide 61 (Schulte 2017)",
    priority: "tested",
    type: "table",
    exams: ["SoSe2018"],
    examDetail: "SoSe 2018 Task 8a (9 pts)",
    question: "Complete the Schulte Order Picking Selection Matrix: how should Assortment Size (number of SKUs) and Order Lines per Order be configured (High/Low) for each OPS type?",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Order Picking System</th><th>Number of SKUs (Assortment)</th><th>Order Lines per Order</th></tr></thead>
        <tbody>
          <tr><td><strong>Dynamic G2P — Serial</strong></td><td><strong>Low</strong></td><td><strong>Low</strong></td></tr>
          <tr><td><strong>Static P2G — Parallel</strong></td><td><strong>High</strong></td><td><strong>Low</strong></td></tr>
          <tr><td><strong>Static P2G — Serial</strong></td><td><strong>Low or High</strong></td><td><strong>High</strong></td></tr>
        </tbody>
      </table>
      <p><strong>Intuition:</strong> Few order lines + small assortment → G2P is fast and affordable. Few order lines + huge assortment → batch/parallel P2G (multi-order cart) shares the long walk across many orders! Many order lines → serial P2G already achieves high pick density per walk.</p>
    `
  },
  {
    id: "ch5-12",
    chapter: 5,
    slides: "Ch. 5 · Slides 48–50",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Rack-to-Person & Parallel Cart Strategies",
    question: "What are the 5 operational strategies for Rack-to-Person (AMR pod) systems, and how does a Multi-Order Cart save travel time?",
    answerHtml: `
      <p><strong>5 Rack-to-Person Strategies:</strong></p>
      <ol>
        <li>Store <strong>part families</strong> together on one shelf pod (fewer pods needed per order).</li>
        <li><strong>Batch orders</strong> sharing identical SKUs (higher hit rate per delivered pod).</li>
        <li><strong>1:1 item-to-shelf</strong> mapping (simplifies replenishment).</li>
        <li><strong>1:n cross-distribution</strong> (spread an item across multiple pods → increases probability any pod serves an order).</li>
        <li>Dispatch pods with the <strong>highest hit count first</strong>.</li>
      </ol>
      <p><strong>Multi-Order Cart (Parallel Picking):</strong> One picker pushes a cart carrying 4–12 order totes simultaneously (often assisted by <em>Pick-by-Point / Put-to-Light</em>), sharing a single walking tour across multiple orders.</p>
    `
  },
  {
    id: "ch5-13",
    chapter: 5,
    slides: "Ch. 4 · Slides 177–181 · Ch. 5 · Slides 18–19",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2022"],
    examDetail: "SoSe 2022 Task 5 (22 pts)",
    question: "Worked Exam (SoSe 2022): Describe the two pre-zone variants for a 4-aisle Automated Mini-Load Warehouse (ASPW) feeding two Goods-to-Person picking U-stations.",
    answerHtml: `
      <p><strong>Shared Warehouse Core:</strong> 4 rack aisles with tote slots, 1 mini-load SRM per aisle with <strong>double LHD</strong> (2 totes carried at once), and 2 U-shaped G2P picking stations (1 picker each) with lateral order-tote supply and roller conveyor takeaway to packing.</p>
      <ul>
        <li><strong>Pre-Zone Variant 1 — Continuous Conveyor Loop:</strong> Roller conveyor loop with 90° belt transfers connects all 4 aisle I/O points to both picking U-stations (high continuous throughput, fixed path, good buffering).</li>
        <li><strong>Pre-Zone Variant 2 — Transfer Car (4× LHD in 2×2):</strong> A rail-guided transfer car carrying 4 totes (2×2) shuttles totes between the 4 aisles and the 2 U-stations (lower space requirement, lower investment, lower max throughput than a full conveyor loop).</li>
      </ul>
    `
  },
  {
    id: "ch5-14",
    chapter: 5,
    slides: "Ch. 5 · Slides 59, 72, 101, 121–123",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Paperless Picking Aids & Dead-Time Savings",
    question: "Compare paper-based vs. paperless picking aids (Pick-by-Light, Pick-by-Voice, RF/MDE, Pick-by-Point) and quantify the dead-time savings.",
    answerHtml: `
      <ul>
        <li><strong>Pick-by-Light:</strong> Display + confirmation button directly on each rack slot (ideal for high-velocity flow racks → <strong>350–480 picks/h</strong>!).</li>
        <li><strong>Pick-by-Voice:</strong> Headset gives spoken aisle/slot/qty commands; picker confirms via spoken check-digits → <em>hands-free &amp; eyes-free</em>.</li>
        <li><strong>RF / MDE (Mobile Data Terminal):</strong> Handheld/cart scanner with wireless WMS link.</li>
        <li><strong>Pick-by-Point / Put-to-Light:</strong> Light beam or cart indicator shows which order tote receives the picked item.</li>
      </ul>
      <p><strong>Dead-Time Savings (Ch. 5 Slide 122):</strong> Paper-based dead time = <strong>7.4 s/line</strong> (reading list, gaze shifts, ticking paper, handling clipboard) vs. Paperless = <strong>0.9 s/line</strong> → <strong>88% reduction in dead time</strong> + far fewer picking errors!</p>
    `
  },
  {
    id: "ch5-15",
    chapter: 5,
    slides: "Ch. 5 · Slides 76–85",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Special Picking Systems",
    question: "Briefly describe 5 special/automated picking systems covered in Section 5.2: Picking Tunnel, Glove Remote Control, Picking Robots, Inverse Picking (Carousel), and A-Frame.",
    answerHtml: `
      <ul>
        <li><strong>Order Picking Tunnel:</strong> Pallets/boxes picked at floor level along a tunnel while reserve stock sits directly above in automated/gravity flow-rack levels (separates replenishment from picking).</li>
        <li><strong>Glove Remote Control (e.g., Crown QuickPick Remote):</strong> Picker wears a wireless button on their glove to advance the low-level order picker truck down the aisle without walking back to the cab.</li>
        <li><strong>Picking Robots:</strong> Vision-guided robotic arms (standalone or integrated into container racks) pick individual items automatically.</li>
        <li><strong>Inverse Picking / Pallet Carousel (Gudehus):</strong> Order pallets circulate continuously past stationary supply/replenishment points (reversing who moves).</li>
        <li><strong>Automatic A-Frame Dispenser:</strong> Inclined product channels automatically eject small cuboid items (pharma, cosmetics) directly onto a central fast belt conveyor → <strong>5,000–10,000 picks/h</strong>!</li>
      </ul>
    `
  },
  {
    id: "ch5-16",
    chapter: 5,
    slides: "Ch. 5 · Slides 87–124 (*Sec. 5.3 excluded in WiSe 2025/2026)",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Note: Sec. 5.3 was marked 'not relevant in WiSe 2025/2026'",
    question: "How is picking time decomposed (t_B and t_Z), what are the two classic routing strategies, and what are typical empirical picking rates (picks/h/person)?",
    answerHtml: `
      <p><strong>Time Decomposition per Order Line:</strong></p>
      <ul>
        <li><strong>Processing Time (t_B):</strong> <code>t_basis / n</code> (order setup/closing) + <code>t_greif</code> (grab &amp; drop) + <code>t_tot</code> (dead/search/confirm time).</li>
        <li><strong>Merging Time (t_Z):</strong> Travel time per line (P2G), OR max inter-arrival time of storage/conveyor system (G2P).</li>
      </ul>
      <p><strong>Routing Strategies:</strong> <em>Return (dead-end)</em> strategy (enter &amp; exit same end — best below critical order size) vs. <em>Traversal (S-shape / loop)</em> strategy (walk entire aisle — best above critical order size) + <em>Midpoint heuristic</em>.</p>
      <table class="card-table">
        <thead><tr><th>System (Martin 2014)</th><th>Picks / h / person</th></tr></thead>
        <tbody>
          <tr><td>Pallet rack (1D / 2D)</td><td>30–50 / 40–90</td></tr>
          <tr><td>Shelving rack (1D / 2D)</td><td>35–90 / 40–90</td></tr>
          <tr><td>Flow rack (manual / paperless)</td><td>140–250 / <strong>350–480</strong></td></tr>
          <tr><td>Automated container warehouse (ASPW) / Robot-assisted shelving</td><td>40–250 / 100–350</td></tr>
          <tr><td>A-Frame automatic dispenser</td><td><strong>5,000–10,000</strong></td></tr>
        </tbody>
      </table>
    `
  }
);
