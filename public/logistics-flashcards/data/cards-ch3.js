window.LS_DATA = window.LS_DATA || {};
window.LS_DATA.cards = window.LS_DATA.cards || [];

window.LS_DATA.cards.push(
  {
    id: "ch3-01",
    chapter: 3,
    slides: "Ch. 3 · Slide 3 (Jünemann)",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Taxonomy",
    question: "How are Auto-Identification techniques classified into Tactile vs. Contactless methods?",
    answerHtml: `
      <ul>
        <li><strong>Tactile (physical contact required):</strong>
          <ul>
            <li><em>Mechanical:</em> cams, flags, hole codes</li>
            <li><em>Electrical:</em> contact smart cards</li>
          </ul>
        </li>
        <li><strong>Contactless (no physical contact):</strong>
          <ul>
            <li><em>Visual / Optical:</em> 1D/2D barcodes, OCR, color codes</li>
            <li><em>Magnetic:</em> magnetic strips, magnetic rods</li>
            <li><em>Electromagnetic (Programmable data carriers / RFID):</em> inductive coupling, radio waves, microwaves</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: "ch3-02",
    chapter: 3,
    slides: "Ch. 3 · Slides 7–8",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Barcode Parameters",
    question: "Name the structural elements of a 1D barcode (e.g., 2/5 Interleaved), define 'module width X', and state the typical minimum module width for material flow control.",
    answerHtml: `
      <p><strong>Barcode Structure:</strong> Left <strong>quiet zone</strong> → <strong>Start sign</strong> → alternating <strong>lines (bars)</strong> and <strong>gaps (spaces)</strong> → <strong>Stop sign</strong> → Right <strong>quiet zone</strong>, plus human-readable <strong>plain text line</strong> below.</p>
      <p><strong>Module Width (X):</strong> Width of the <strong>narrowest element</strong> (bar or gap) in mm; determines the required optical resolution of the scanner. In English-speaking countries measured in <code>1 Mil = 0.001 inch = 0.0254 mm</code>.</p>
      <ul>
        <li>Ultra-high density: X ≤ 0.19 mm | High: 0.19–0.24 mm | Medium: 0.24–0.30 mm | Low: 0.30–0.50 mm | Short-range: X &gt; 0.50 mm.</li>
        <li><strong>Material flow control standard:</strong> Normally select <strong>X ≥ 0.5 mm</strong> for reliable automated scanning at distance.</li>
      </ul>
    `
  },
  {
    id: "ch3-03",
    chapter: 3,
    slides: "Ch. 3 · Slides 5–6",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2018"],
    examDetail: "SoSe 2018 Task 5 (7 pts)",
    question: "How does a laser-based barcode scanner work (key components), how does it differ from an image-based reader, and what 3 scanner form factors are used in logistics?",
    answerHtml: `
      <p><strong>Laser Scanner Operating Principle:</strong> A <strong>laser diode</strong> emits a beam onto an oscillating/rotating <strong>polygon mirror</strong>, sweeping the beam across the barcode. Light reflects strongly off white gaps and is absorbed by dark bars. A <strong>collecting lens/mirror</strong> focuses reflected light onto a <strong>photodiode (detector)</strong>, converting intensity changes into an electrical signal decoded by the <strong>decoder</strong>.</p>
      <p><strong>Image-Based Reader:</strong> Uses a camera sensor (CCD/CMOS) + LED illumination to capture a 2D image — can read <strong>both 1D and 2D codes</strong> in any orientation and handles damaged labels better.</p>
      <p><strong>3 Form Factors:</strong> (1) Handheld scanner, (2) Stationary / swivelling conveyor scanner, (3) Wearable ring scanner (hands-free picking).</p>
    `
  },
  {
    id: "ch3-04",
    chapter: 3,
    slides: "Ch. 3 · Slides 13–18",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core GS1 Standards",
    question: "Explain the 4 GS1 identification numbers (GLN, GTIN, SSCC, GRAI) and the purpose of an over-corner shipping label.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>GS1 ID</th><th>Full Name</th><th>What It Identifies</th></tr></thead>
        <tbody>
          <tr><td><strong>GLN</strong></td><td>Global Location Number</td><td>Companies, legal entities, and physical business locations/ramps.</td></tr>
          <tr><td><strong>GTIN</strong></td><td>Global Trade Item Number</td><td>Items, sales units, and trade units (formerly <em>EAN</em>).</td></tr>
          <tr><td><strong>SSCC</strong></td><td>Serial Shipping Container Code</td><td>Unique individual logistic/shipping units for tracking, recalls &amp; QM (formerly German <em>NVE</em>).</td></tr>
          <tr><td><strong>GRAI</strong></td><td>Global Returnable Asset Identifier</td><td>Reusable packaging, returnable transport containers &amp; load carriers (company assets).</td></tr>
        </tbody>
      </table>
      <p><strong>Over-corner label:</strong> Wraps around the corner of a pallet/carton so stationary scanners can read the barcode from <strong>two adjacent sides</strong>.</p>
    `
  },
  {
    id: "ch3-05",
    chapter: 3,
    slides: "Ch. 3 · Slides 11, 19–20",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture Barcode Types",
    question: "Give examples of common 1D barcodes vs. 2D/stacked codes, and state the main advantages of 2D codes over 1D barcodes.",
    answerHtml: `
      <ul>
        <li><strong>Common 1D Barcodes:</strong> 2/5 Interleaved, Code 39, Code 128, EAN-13, Codabar, GS1-128 (EAN-128).</li>
        <li><strong>Common 2D / Stacked Codes:</strong> Data Matrix, QR-Code, PDF 417, Micro PDF, MaxiCode, Aztec, CodaBlock, Code 49.</li>
        <li><strong>Advantages of 2D over 1D:</strong> Much higher <strong>data density</strong> (stores full text/batch/serial data on tiny areas, not just a lookup ID), built-in <strong>error correction</strong> (readable even when partially damaged/dirty), and omnidirectional reading with camera imagers.</li>
      </ul>
    `
  },
  {
    id: "ch3-06",
    chapter: 3,
    slides: "Ch. 3 · Slides 23–26",
    priority: "tested",
    type: "concept",
    exams: ["SoSe2020"],
    examDetail: "SoSe 2020 Task 3 (10 pts)",
    question: "Describe the components of an RFID transponder system and classify Mobile Data Storage (MDS) tags by power supply and memory programmability.",
    answerHtml: `
      <p><strong>System Components:</strong> (1) <strong>Reader / Interrogator</strong> (RF module, control unit, antenna) connected to host IT/WMS; (2) <strong>Transponder / RFID Tag</strong> consisting of a microchip + <strong>coupling element (antenna)</strong> inside a housing — either an <em>antenna coil</em> (inductively coupled) or a <em>dipole antenna</em> (microwave).</p>
      <p><strong>Classification of Mobile Data Storage (MDS):</strong></p>
      <ul>
        <li><strong>By Power Supply:</strong> <em>Passive</em> (no battery — powered by reader's RF field), <em>Semi-passive</em> (battery powers chip, not RF transmission), <em>Active</em> (battery powers both chip &amp; transmitter → long range).</li>
        <li><strong>By Memory:</strong> <em>Hard-coded / Read-only</em> (ROM) vs. <em>Programmable / Read-Write</em> (PROM, RAM, EEPROM).</li>
      </ul>
    `
  },
  {
    id: "ch3-07",
    chapter: 3,
    slides: "Ch. 3 · Slide 29",
    priority: "core",
    type: "table",
    exams: [],
    examDetail: "Core Lecture Frequency Ranges",
    question: "List the RFID coupling types, typical frequency bands, and approximate reading ranges.",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Coupling / Class</th><th>Frequency Band</th><th>Typical Range</th></tr></thead>
        <tbody>
          <tr><td><strong>Close-Coupling</strong></td><td>LF up to 30 MHz</td><td>up to 0.02 m (2 cm)</td></tr>
          <tr><td><strong>Remote-Coupling (LF)</strong></td><td>&lt; 135 kHz</td><td>up to 1.5 m</td></tr>
          <tr><td><strong>Remote-Coupling (HF)</strong></td><td>13.56 MHz (Proximity / Vicinity)</td><td>0.1 m (Prox.) / 0.5–3 m (Vic.)</td></tr>
          <tr><td><strong>Long-Range (UHF)</strong></td><td>433 / 868 (EU) / 915 (US) MHz</td><td>0.5 to 50 m</td></tr>
          <tr><td><strong>Long-Range (Microwave)</strong></td><td>2.45 GHz / 5.8 GHz</td><td>10–100 m / 10–1,000 m</td></tr>
        </tbody>
      </table>
    `
  },
  {
    id: "ch3-08",
    chapter: 3,
    slides: "Ch. 3 · Slides 30–31 (Finkenzeller)",
    priority: "high",
    type: "table",
    exams: ["WiSe2025", "SoSe2026"],
    examDetail: "WiSe 2025 Task 4 (6 pts) · SoSe 2026 Task 3 (6 pts)",
    question: "Compare 1D Barcodes and RFID qualitatively across the 6 standard exam criteria (low ↔ high; possible ↔ impossible).",
    answerHtml: `
      <table class="card-table">
        <thead><tr><th>Criterion</th><th>1D Barcode</th><th>RFID</th></tr></thead>
        <tbody>
          <tr><td><strong>Data density</strong></td><td>low</td><td>high</td></tr>
          <tr><td><strong>Influence of dirt</strong></td><td>high</td><td>low</td></tr>
          <tr><td><strong>Bulk recording of palletised goods</strong></td><td><strong>impossible</strong></td><td><strong>possible</strong></td></tr>
          <tr><td><strong>Cost per package</strong></td><td>low (~€0.001)</td><td>high (~€0.05–€1.00)</td></tr>
          <tr><td><strong>Reading through packaging</strong></td><td>impossible</td><td>(usually) possible*</td></tr>
          <tr><td><strong>Unauthorised modification</strong></td><td>possible (easy to photocopy/reprint)</td><td>impossible (encrypted/locked chip)</td></tr>
        </tbody>
      </table>
      <p><em>*Note: Metal / aluminum-coated packaging and liquids still disturb RFID signals!</em></p>
    `,
    tip: "ERRATUM ALERT: The official SoSe 2026 sample solution PDF accidentally swapped row 3 (printing Barcode=possible, RFID=impossible). The true answer — confirmed by WiSe 2025 T4, SoSe 2024 T5, and Ch. 3 Slide 30 — is 1D Barcode = IMPOSSIBLE, RFID = POSSIBLE!"
  },
  {
    id: "ch3-09",
    chapter: 3,
    slides: "Ch. 3 · Slides 30–31",
    priority: "high",
    type: "concept",
    exams: ["SoSe2020", "SoSe2024", "WiSe2025", "SoSe2026"],
    examDetail: "SoSe 2020 T3 (4 pts) · SoSe 2024 T5 (3 pts) · WiSe 2025 T4 · SoSe 2026 T3",
    question: "Why can goods tagged with RFID be captured in bulk (and counted automatically), whereas 1D barcodes cannot?",
    answerHtml: `
      <ul>
        <li><strong>Unique ID per Tag:</strong> Every RFID tag stores an <strong>individual, unique serial/identification number</strong> in addition to the item number, allowing the reader (via anti-collision protocols) to distinguish and count multiple identical items simultaneously inside the RF field.</li>
        <li><strong>No Line-of-Sight Needed:</strong> Radio waves penetrate cardboard/plastic packaging, enabling an entire pallet to be scanned in seconds.</li>
        <li><strong>Why 1D Barcodes Fail:</strong> Standard 1D barcodes only encode the generic item number (not a unique unit ID) and require direct optical line-of-sight one label at a time.</li>
      </ul>
    `
  },
  {
    id: "ch3-10",
    chapter: 3,
    slides: "Ch. 3 · Slides 32–38",
    priority: "core",
    type: "concept",
    exams: [],
    examDetail: "Core Lecture IoT & Kanban Applications",
    question: "Explain RFID Kanban (e.g., Würth iSHELF / iBOX), Electronic Product Code (EPC), and how RFID enables decentralized logistics control.",
    answerHtml: `
      <ul>
        <li><strong>RFID Kanban:</strong> Each C-parts bin has an RFID tag storing container type, item no., description, fill quantity, and batch. Placing an empty bin on an <strong>iSHELF®</strong> or into an <strong>iBOX®</strong> automatically triggers replenishment orders to the supplier — without connecting to the customer's internal IT network.</li>
        <li><strong>EPC (Electronic Product Code):</strong> RF-based unique object identification built on proven GS1/EAN standards.</li>
        <li><strong>Decentralized Control (IoT):</strong> Because RFID tags carry rich data directly on the physical object and can be read/written in near real time, logistics can shift from rigid <em>centralized</em> control to <em>decentralized</em> systems characterized by <strong>high dynamics, reliability, autonomy, and self-organization</strong>.</li>
      </ul>
    `
  }
);
