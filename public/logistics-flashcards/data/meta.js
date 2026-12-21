window.LS_DATA = window.LS_DATA || {};

window.LS_DATA.course = {
  title: "Logistics Systems",
  code: "G1 (382001 / 382501)",
  instructor: "Prof. Dr. Markus Fittinghoff",
  institution: "Heilbronn University of Applied Sciences",
  examFormat: "90 minutes · 90 points (1 pt/min) · Non-wireless calculator allowed · Formula sheet on last page"
};

window.LS_DATA.chapters = [
  {
    id: 1,
    short: "Ch. 1",
    title: "Packaging & Fundamentals",
    subtitle: "Items, ERP data, DIN terms, functions, modularization, space utilization, stresses, cushioning & materials",
    color: "#4f46e5",
    sourceFile: "LS_engl_Chap01_2x1.pdf"
  },
  {
    id: 2,
    short: "Ch. 2",
    title: "Loading Units & Securing",
    subtitle: "Loading aids, pallet exchange, slip sheets, containers, palletizing robots, stretching/strapping/shrinking & dock management",
    color: "#0d9488",
    sourceFile: "LS_engl_Chap02_2x1.pdf"
  },
  {
    id: 3,
    short: "Ch. 3",
    title: "Auto-Identification",
    subtitle: "1D & 2D barcodes, module width, GS1 standards (GTIN/SSCC), RFID transponders, frequencies, bulk reading & Kanban",
    color: "#d97706",
    sourceFile: "LS_engl_Chap03_2x1.pdf"
  },
  {
    id: 4,
    short: "Ch. 4",
    title: "Storage Means & Conveyors",
    subtitle: "Rack types, lengthwise vs. crosswise utilization, industrial trucks, converters, turntables, AS/RM & shuttle cycle times",
    color: "#e11d48",
    sourceFile: "LS_engl_Chap04_2x1.pdf"
  },
  {
    id: 5,
    short: "Ch. 5",
    title: "Order Picking Systems",
    subtitle: "P2G vs. G2P, KPIs x & n, zoning & ABC, serial/parallel/batch picking, Station (Nest) principle & paperless aids",
    color: "#7c3aed",
    sourceFile: "BEL_LogisticsSystems_engl_Kap05_2x1.pdf"
  }
];

window.LS_DATA.exams = [
  { id: "SoSe2026", label: "SoSe 2026", date: "07/02/2026", lang: "EN", hasSolution: true, recent: true, topics: ["Building loading unit (19)", "Rack storage (17)", "Identification (6)", "Turntable (12)", "Shuttle cycle time (28)", "OPS Nest principle (8)"] },
  { id: "WiSe2025", label: "WiSe 2025", date: "02/05/2026", lang: "EN", hasSolution: true, recent: true, topics: ["Item & data (6)", "Modularization (9)", "Stretching (8)", "Identification (6)", "90° Converter (20)", "AS/RM cycle time (30)", "OPS Goods-to-Person (11)"] },
  { id: "SoSe2024", label: "SoSe 2024", date: "17/07/2024", lang: "DE→EN", hasSolution: true, recent: true, topics: ["Robot performance (13)", "AS/RM cycle time (32)", "Area & space utilization (14)", "HBW with loop (20)", "Items, batches & RFID (11)"] },
  { id: "WiSe2023", label: "WiSe 2023/24", date: "01/02/2024", lang: "DE→EN", hasSolution: true, recent: true, topics: ["AS/RM cycle time (32)", "Area & space utilization (14)", "Packaging dimensioning (11)", "HBW pre-zone variants (21)", "Turntable throughput (12)"] },
  { id: "SoSe2023", label: "SoSe 2023", date: "20/07/2023", lang: "EN/DE", hasSolution: true, recent: true, topics: ["Loading aids (3.5)", "Space utilization (4)", "Composite materials (6)", "Packaging dimensioning (11)", "Rack storage (20)", "Power&Free & belt (18)", "AGV throughput (12)", "Turntable (15.5)"] },
  { id: "WiSe2022", label: "WiSe 2022/23", date: "03/02/2023", lang: "EN/DE", hasSolution: true, recent: false, topics: ["Corrugated board (8)", "Rotary stacking container (6)", "Rack designations (5)", "Blank optimization cuboid (19)", "ABC analysis (8)", "Tower rack / Lean Lift (10)", "Transfer car (17)", "Turntable (17)"] },
  { id: "SoSe2022", label: "SoSe 2022", date: "08/07/2022", lang: "DE→EN", hasSolution: true, recent: false, topics: ["Cushioning EPS-25 (10)", "Rack 1/2/3-slot (25)", "Blank optimization cylinder (19)", "AGV throughput (14)", "ASPW G2P sketches (22)"] },
  { id: "SoSe2021", label: "SoSe 2021", date: "30/07/2021", lang: "DE→EN", hasSolution: false, recent: false, topics: ["Circular conveyor (10)", "OPS parallel sketch (10)", "Aisle width (5)", "Stacking pressure (7)", "Warehouse flows (5)", "Rack 1-slot (23)", "Blank opt. can (10)", "Transfer car (20)"] },
  { id: "SoSe2020", label: "SoSe 2020", date: "20/07/2020", lang: "DE→EN", hasSolution: true, recent: false, topics: ["Swap body C715 (10)", "Stretching (8)", "RFID & bulk reading (10)", "Shuttle warehouse (10)", "Double-deep rack (14)", "Power&Free sketch & calc (28)", "Corrugated board (10)"] },
  { id: "WiSe2019", label: "WiSe 2019/20", date: "06/02/2020", lang: "DE→EN", hasSolution: true, recent: false, topics: ["Packaging stages (6)", "Warehouse processes (5)", "Cushioning EPS-25 (11)", "Slip sheet (10)", "Double-deep rack (14)", "Narrow-aisle truck (22)", "OPS G2P & 2-stage (22)"] },
  { id: "SoSe2019", label: "SoSe 2019", date: "22/07/2019", lang: "DE→EN", hasSolution: false, recent: false, topics: ["Packaging Act (8)", "Stacking height (6)", "12 securing means (6)", "Pallet exchange (10)", "Satellite warehouse (14)", "Cont. vs discont. (9)", "Forklift+trailer break-even (29)", "OPS cycle (8)"] },
  { id: "SoSe2018", label: "SoSe 2018", date: "26/07/2018", lang: "DE→EN", hasSolution: false, recent: false, topics: ["EMK load cell (10)", "Bonn vs Cologne exchange (10)", "Stretching (6)", "Yard management (5)", "Laser scanner (7)", "HBW pre-zone variants (21)", "AGV throughput (12)", "OPS KPIs & Nest sketch (19)"] }
];

window.LS_DATA.crossRefMatrix = [
  {
    topic: "Rack Storage Dimensioning & Utilization",
    chapter: 4,
    slides: "Ch. 4 · Slides 21–22, 78–79, 138",
    avgPoints: "14–25 pts",
    priority: "high",
    filterQuery: "rack",
    appearances: { WiSe2019: 14, SoSe2020: 14, SoSe2021: 23, SoSe2022: 25, SoSe2023: 20, WiSe2023: 14, SoSe2024: 14, SoSe2026: 17 }
  },
  {
    topic: "AS/RM (HBW) Cycle Time & Throughput",
    chapter: 4,
    slides: "Ch. 4 · Slides 143–153",
    avgPoints: "30–32 pts",
    priority: "high",
    filterQuery: "AS/RM",
    appearances: { WiSe2023: 32, SoSe2024: 32, WiSe2025: 30 }
  },
  {
    topic: "Turntable Throughput & Limit Performance",
    chapter: 4,
    slides: "Ch. 4 · Slides 163–166",
    avgPoints: "12–17 pts",
    priority: "high",
    filterQuery: "turntable",
    appearances: { WiSe2022: 17, SoSe2023: 15.5, WiSe2023: 12, SoSe2026: 12 }
  },
  {
    topic: "Order Picking Systems (G2P, P2G, Nest, 2-Stage)",
    chapter: 5,
    slides: "Ch. 5 · Slides 7–61",
    avgPoints: "8–22 pts",
    priority: "high",
    filterQuery: "picking",
    appearances: { SoSe2018: 19, SoSe2019: 8, WiSe2019: 22, SoSe2021: 10, SoSe2022: 22, WiSe2025: 11, SoSe2026: 8 }
  },
  {
    topic: "1D Barcode vs. RFID & Bulk Reading",
    chapter: 3,
    slides: "Ch. 3 · Slides 23–31",
    avgPoints: "6–10 pts",
    priority: "high",
    filterQuery: "RFID",
    appearances: { SoSe2020: 10, SoSe2024: 3, WiSe2025: 6, SoSe2026: 6 }
  },
  {
    topic: "Space Utilization & Packaging Dimensioning",
    chapter: 1,
    slides: "Ch. 1 · Slides 83–94",
    avgPoints: "4–19 pts",
    priority: "high",
    filterQuery: "utilization",
    appearances: { SoSe2023: 15, WiSe2023: 11, SoSe2026: 19 }
  },
  {
    topic: "Load Securing: Stretching Methods",
    chapter: 2,
    slides: "Ch. 2 · Slides 110–115",
    avgPoints: "6–8 pts",
    priority: "high",
    filterQuery: "stretching",
    appearances: { SoSe2018: 6, SoSe2019: 6, SoSe2020: 8, WiSe2025: 8, SoSe2026: 1 }
  },
  {
    topic: "Shuttle-Lift Systems & Cycle Time",
    chapter: 4,
    slides: "Ch. 4 · Slides 54–55, 194–195",
    avgPoints: "10–28 pts",
    priority: "high",
    filterQuery: "shuttle",
    appearances: { SoSe2020: 10, SoSe2026: 28 }
  },
  {
    topic: "HBW Pre-Zone Conveyors & Loops",
    chapter: 4,
    slides: "Ch. 4 · Slides 156–174",
    avgPoints: "20–21 pts",
    priority: "high",
    filterQuery: "pre-zone",
    appearances: { SoSe2018: 21, WiSe2023: 21, SoSe2024: 20 }
  },
  {
    topic: "90° Converter / Corner Transfer Unit",
    chapter: 4,
    slides: "Ch. 4 · Slide 182",
    avgPoints: "20 pts",
    priority: "high",
    filterQuery: "converter",
    appearances: { WiSe2025: 20 }
  },
  {
    topic: "Item Master Data, Synonyms & Batches",
    chapter: 1,
    slides: "Ch. 1 · Slide 35",
    avgPoints: "6–11 pts",
    priority: "high",
    filterQuery: "item",
    appearances: { SoSe2024: 11, WiSe2025: 6 }
  },
  {
    topic: "Packaging Modularization (400×600 mm)",
    chapter: 1,
    slides: "Ch. 1 · Slides 73, 320–321",
    avgPoints: "9 pts",
    priority: "high",
    filterQuery: "modular",
    appearances: { WiSe2025: 9 }
  },
  {
    topic: "AGV & Transfer Car Throughput",
    chapter: 4,
    slides: "Ch. 4 · Slides 53–55",
    avgPoints: "12–20 pts",
    priority: "tested",
    filterQuery: "AGV",
    appearances: { SoSe2018: 12, SoSe2021: 20, SoSe2022: 14, WiSe2022: 17, SoSe2023: 12 }
  },
  {
    topic: "Blank Surface Optimization (Cylinder / Cuboid)",
    chapter: 1,
    slides: "Ch. 1 · Slides 322–330",
    avgPoints: "10–19 pts",
    priority: "tested",
    filterQuery: "blank",
    appearances: { SoSe2021: 10, SoSe2022: 19, WiSe2022: 19 }
  },
  {
    topic: "Power & Free / Continuous Conveyor Throughput",
    chapter: 4,
    slides: "Ch. 4 · Slides 159–160, 236*",
    avgPoints: "10–28 pts",
    priority: "tested",
    filterQuery: "Power & Free",
    appearances: { SoSe2019: 9, SoSe2020: 28, SoSe2021: 10, SoSe2023: 18 }
  },
  {
    topic: "Cushioning Dimensioning (EPS-25 / DIN 55471)",
    chapter: 1,
    slides: "Ch. 1 · Slides 155–168",
    avgPoints: "10–11 pts",
    priority: "tested",
    filterQuery: "cushion",
    appearances: { WiSe2019: 11, SoSe2022: 10 }
  },
  {
    topic: "Corrugated Board & Composite Materials",
    chapter: 1,
    slides: "Ch. 1 · Slides 215–221, 278–285",
    avgPoints: "6–10 pts",
    priority: "tested",
    filterQuery: "corrugated",
    appearances: { SoSe2020: 10, WiSe2022: 8, SoSe2023: 6 }
  },
  {
    topic: "Palletizing Robot Performance",
    chapter: 2,
    slides: "Ch. 2 · Slides 78–80",
    avgPoints: "13 pts",
    priority: "tested",
    filterQuery: "robot",
    appearances: { SoSe2024: 13 }
  }
];

window.LS_DATA.formulas = {
  provided: [
    {
      name: "Rack Wall Parameter (w)",
      chapter: 4,
      formula: "w = (H / L) / (v_z / v_x) = (v_x / v_z) · (H / L)",
      notes: "Dimensions the AS/RM rack geometry relative to horizontal (v_x) and vertical (v_z) speeds. For a square-in-time rack (w = 1): v_z = v_x · (H / L)."
    },
    {
      name: "AS/RM Mean Travel Time I/O ↔ Slot (w = 1)",
      chapter: 4,
      formula: "E(t_IP) = E(t_PO) = E(t_l) = ½ · (v_x / a_x + v_z / a_z) + (2/3) · (L / v_x)",
      notes: "Applies when w = 1 and acceleration is included. Used twice in single command cycle (E_ES) and twice in dual command cycle (E_DS)."
    },
    {
      name: "AS/RM Mean Travel Time Slot P → Slot P' (w = 1)",
      chapter: 4,
      formula: "E(t_PP') = ½ · (v_x / a_x + v_z / a_z) + (14/30) · (L / v_x)",
      notes: "Intermediate loaded-to-retrieval travel between two random slots inside a dual command cycle (14/30 = 7/15 ≈ 0.4667)."
    },
    {
      name: "Start-Stop Travel Duration (Discontinuous Conveyors)",
      chapter: 4,
      formula: "T_travel(s) = 2 · √(s / a)   if s < v_max² / a\nT_travel(s) = (s / v_max) + (v_max / a)   if s ≥ v_max² / a",
      notes: "Triangular speed profile when distance s is too short to reach v_max; trapezoidal profile once s ≥ v_max² / a. Used for shuttles, lifts, AGVs, and transfer cars."
    },
    {
      name: "General Law of Material Flow (Conflict Area)",
      chapter: 4,
      formula: "λ₁ / μ₁ + λ₂ / μ₂ + ... ≤ 1",
      notes: "Defines the linear limit-performance boundary for a shared resource (e.g., turntable straight flow λ₁ and 90°-turning flow λ₂)."
    }
  ],
  memorize: [
    {
      name: "Single & Dual Command Cycle Time & Throughput (AS/RM)",
      chapter: 4,
      formula: "E_ES(t_s) = t_0 + 2·t_y + 2·E(t_l)   ⇒   Θ_ES = 3600 / E_ES(t_s)  [LU/h]\nE_DS(t_s) = t_0 + 4·t_y + 2·E(t_l) + E(t_PP')   ⇒   Θ_DS = 2 · 3600 / E_DS(t_s)  [LU/h]",
      notes: "CRITICAL: Dual command cycle moves 2 loading units per cycle, so divide E_DS by 2 (or multiply 3600 by 2)! Relative increase = (Θ_DS − Θ_ES) / Θ_ES."
    },
    {
      name: "Continuous & Discontinuous Conveyor Throughput",
      chapter: 4,
      formula: "Continuous (piece goods):   Q = v / e   [pcs/s]  (× 3600 for pcs/h)\nDiscontinuous (cyclic):     Q = z · C · (3600 / T_c)   [pcs/h]",
      notes: "e = center-to-center spacing (pitch) [m]. z = number of vehicles, C = capacity per vehicle, T_c = average cycle time [s]. Conveyor total length is usually a distractor!"
    },
    {
      name: "Space & Area Utilization Ratios",
      chapter: 1,
      formula: "η_V = V_goods / V_total       η_F = A_goods / A_total       K_U = N_occupied / N_total",
      notes: "Watch out for wall thicknesses (subtract 2·W for inner volume, add 2·W for outer volume) and proportional (1·b_St) vs. full (2·b_St) uprights in rack bays!"
    },
    {
      name: "Standard Modular Dimensions (MUST KNOW)",
      chapter: 1,
      formula: "Basic Module: 400 × 600 mm\nEuro Pallet: 1200 × 800 × 144 mm (4 basic modules)\nIndustrial Pallet: 1200 × 1000 × 144 mm (5 basic modules)",
      notes: "Standard LU heights: CCG 1 = 1050 mm, EUL 1 = 1200 mm, CCG 2 = 1950 mm, EUL 2 / semi-trailer max = 2400 mm."
    },
    {
      name: "Stacking Pressure, Clamping Force & Free-Fall Shock",
      chapter: 1,
      formula: "p = F / A = (m·g) / A      F_N ≥ (m·g) / (2·μ)      a_b = g · (h / d_v)\nCushioning: A_req = (m·g) / σ_stat ≤ A_avail      d = h / (h/d)",
      notes: "Stacking factor z = total layers (bottom box carries z − 1 layers above it). Truck bed pressure force: F_D = m·g·(a/g − μ)."
    },
    {
      name: "Optimal Blank Surface Area (Minimal Material)",
      chapter: 1,
      formula: "Cylinder (fixed V):  r = ∛(V / 2π),  h = d = 2r\nCuboid (fixed V & h):  a = b = √(V / h)  (square base)",
      notes: "Tested repeatedly in 2021–2023 exams (10–19 pts). Always convert liters to cm³ (1 L = 1000 cm³)."
    },
    {
      name: "Order Picking Decision KPIs (P2G vs. G2P)",
      chapter: 5,
      formula: "x = (Parts per deployment unit) / (Avg. picks per order line)\nn = Avg. order lines (positions) per order",
      notes: "P2G favored when x > 5 and n > 10. G2P favored when x < 3 and n < 10."
    },
    {
      name: "Turntable Discontinuous Cycle Time (λ₂)",
      chapter: 4,
      formula: "t_ges(λ₂) = t_in + t_rot(loaded) + t_out + t_rot(unloaded)   ⇒   μ₂ = 3600 / t_ges(λ₂)",
      notes: "Don't forget BOTH 90° rotations (loaded + unloaded return)! Convert v_R from m/min to m/s (divide by 60) or work in minutes then × 60."
    }
  ]
};
