// Single source of truth for all portfolio and CV content.
// Edit text here; both the portfolio (/) and the CV page (/resume/) render from it.

export interface Entry {
  title: string;
  org?: string;
  dates?: string;
  badge?: string;
  /** High-contrast metric callouts shown above the bullets. Only verified figures. */
  highlights?: string[];
  bullets?: string[];
}


export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: 'John Kenneth S. Paco',
  shortName: 'Ken Paco',
  headline: 'Electrical Engineering Undergraduate | OJT / Cadet Engineer Applicant',
  summary: [
    'I build embedded and IoT systems, from sensor interfacing and power design to firmware and on-device signal processing.',
    "I'm currently leading my undergraduate thesis at St. Peter's College: an RP2040 acoustic sensor that detects chainsaws with TinyML and sends alerts over LoRa.",
  ],
  location: 'Iligan City, Philippines',
  email: 'johnkennethpax@gmail.com',
  github: 'https://github.com/johnkennethpax',
  linkedin: 'https://www.linkedin.com/in/johnkennethpaco/',
  linkedinLabel: 'linkedin.com/in/johnkennethpaco',
  cvPdf: '/John_Kenneth_Paco_Resume.pdf',
  cvPdfPhoto: '/John_Kenneth_Paco_Resume_Photo.pdf',
  headshot: '/img/headshot.webp',
  availability: 'OJT / Cadet Engineer Available',
  school: "St. Peter's College",
};

export const about = {
  text:
    "I am an Electrical Engineering undergraduate at St. Peter's College, Iligan City, expected to graduate in 2027. I build embedded and IoT projects, including an edge-based acoustic system that detects chainsaw activity and sends alerts over LoRa. I also serve in my engineering student organization and as an SK Councilor in Barangay Acmac.",
  // Key strengths, shown as a compact row in About (not a resume list).
  strengths: [
    'Embedded hardware',
    'Microcontroller programming',
    'Sensor interfacing & instrumentation',
    'Circuit assembly & troubleshooting',
    'Signal processing & TinyML',
    'LoRa wireless',
    'DOLE COSH Safety Officer 2',
    'Project leadership & documentation',
  ],
  facts: [
    { label: 'Based in', value: 'Iligan City, PH' },
    { label: 'Focus', value: 'Embedded · IoT · DSP' },
    { label: 'Safety', value: 'DOLE COSH SO2' },
    { label: 'Next', value: 'OJT · Dec 2026' },
  ],
};

export const education: Entry[] = [
  { title: 'BS Electrical Engineering', org: "St. Peter's College, Iligan City", dates: '2024 – Expected 2027' },
  { title: 'BS Electronics Engineering (Transferred)', org: 'Mindanao State University – Iligan Institute of Technology', dates: '2022 – 2024' },
];

export const thesis = {
  slug: 'acoustic-logging',
  id: 'PR-001',
  category: 'Embedded / Edge AI',
  type: 'Undergraduate thesis (group project)',
  statusLabel: 'IN PROGRESS',
  teamSize: '3 members',
  myRole: 'Thesis lead: hardware design, firmware, system integration',
  // One honest result for the card. The test set has no rain recordings.
  result: '98.99% model accuracy on held-out test clips (no rain clips in the test set)',
  // Firmware and software facts for the case study (from the thesis README).
  firmware: [
    'Samples the MAX4466 output at 16 kHz on the RP2040 ADC (GP26 / ADC0).',
    'Computes MFE features over a 1 s window and runs the Edge Impulse int8 CNN on the node every 250 ms.',
    'Edge Impulse estimates the model at 19.8 KB RAM and 31.4 KB flash on the RP2040.',
    'Sends a LoRa alert only after two chainsaw scores of 0.80 or more in a row, then waits a 5 s cooldown.',
    'The receiver Pico passes alerts over USB to a browser dashboard that reads the serial port through Web Serial (AI-assisted development).',
  ],
  // Stated plainly on the case study so nothing reads as finished when it is not.
  limitations: [
    'The 98.99% accuracy excludes rain recordings.',
    'Rain-induced false alerts are under investigation.',
    'Field accuracy is not yet established.',
    'Communication range and current consumption are not yet measured.',
    'PCB design, enclosure and field deployment are still planned.',
  ],
  dates: '2026 – Present',
  // Compact home-page card: what it does and the one measured result, in about 40 words.
  cardSummary:
    'A battery-powered RP2040 node that hears 2-stroke chainsaws, classifies the sound on the device, and sends a LoRa alert without cellular or internet service. It is a working prototype, now in final validation.',
  cardTags: ['RP2040', '923 MHz LoRa P2P', 'TinyML', 'Edge Impulse'],
  // "What I Did" on the case-study page. Restates facts from this file and the thesis README only.
  work: [
    {
      title: 'Hardware design',
      text: "Built both nodes around the Raspberry Pi Pico. An 18650 cell charged by a TP4056 feeds VSYS through a 1N4007 diode, the MAX4466 microphone feeds GP26 (ADC0), and the SX1276 LoRa module connects over SPI (GP16 to GP19) with DIO0 and RST on GP20 and GP21. Schematics for both nodes are drawn in EasyEDA.",
    },
    {
      title: 'Firmware and on-device ML',
      text: 'Deployed an Edge Impulse int8 CNN on MFE features of 16 kHz audio that labels each 1 s window as chainsaw, noise, or unknown. The node gives a new result every 250 ms and sends an alert only after two chainsaw scores of 0.80 or more in a row, followed by a 5 s cooldown.',
    },
    {
      title: 'System integration',
      text: 'Built the LoRa point-to-point alert link (SX1276, 923 MHz, SF9) to a second Pico that acts as the base station, plus a browser dashboard that reads it over Web Serial and shows alerts and heartbeats (AI-assisted development).',
    },
    {
      title: 'Testing so far',
      text: 'The model scored 98.99% on held-out clips from the training sessions, and both nodes have been bench-tested. Rain caused false alerts on the transmitter, so rain audio is being recorded through the node for retraining. Field accuracy, range, and current draw are not measured yet.',
    },
  ],
  // Two-sentence lead on the case-study page.
  lead:
    'A battery-powered Raspberry Pi Pico (RP2040) sensor node listens for 2-stroke chainsaws, classifies the sound on the device, and sends an alert over LoRa without cellular or internet service. The int8 model scored 98.99% on held-out test clips; field validation is in progress.',
  // High-contrast callouts on the card. Verified design facts only (no unmeasured performance numbers).
  callouts: ['923 MHz LoRa P2P', 'int8 CNN · 3 classes', '16 kHz on-device audio', '18650 off-grid power'],
  // System-level reasoning behind the design. Performance has not been measured yet.
  decisions: [
    {
      title: 'Classify on the node, send only the result',
      text: 'LoRa carries small, low-rate payloads, so streaming raw audio is not practical. Running the int8 CNN on the RP2040 means the radio only transmits a short alert. Edge Impulse estimates the model at 19.8 KB RAM and 31.4 KB flash on the RP2040.',
    },
    {
      title: 'LoRa point-to-point instead of LoRaWAN',
      text: 'P2P needs no gateway, network server, or internet at the site. A second Pico with an SX1276 acts as the base station and connects to a laptop over USB.',
    },
    {
      title: 'Two consecutive hits before an alert',
      text: 'The model gives a new result every 250 ms. An alert goes out only when the chainsaw score is 0.80 or higher on two results in a row, followed by a 5 s cooldown, so one noisy window does not trigger it.',
    },
    {
      title: 'Battery-first power path',
      text: 'An 18650 cell charged by a TP4056 feeds VSYS through a 1N4007 diode, with the Pico\'s 3.3 V rail supplying the microphone and radio. Current draw and runtime are still to be measured.',
    },
  ],
  systemName: 'RP2040 + LoRa Acoustic Telemetry System',
  // Signal flow shown in the pipeline diagram. The mic is a GY-MAX4466 electret module (not MEMS).
  signalFlow: [
    { title: 'Mic / ADC', sub: 'MAX4466 → GP26' },
    { title: 'RP2040 Sampling', sub: '16 kHz · MFE features' },
    { title: 'TinyML Classifier', sub: 'int8 CNN · 3 classes', emphasis: true },
    { title: 'LoRa 923 MHz', sub: 'SX1276 · P2P' },
    { title: 'Base Station', sub: 'Pico + dashboard' },
  ],
  // Datasheet rows on the thesis card. basis: 'spec' (design choice), 'target' (design goal, not yet
  // tested), 'measured', or 'pending'. Replace the 'pending' row with real numbers after field testing.
  metrics: [
    { label: 'MCU', value: 'RP2040 (Raspberry Pi Pico)', basis: 'spec' },
    { label: 'Classifier', value: 'int8 CNN · chainsaw / noise / unknown', basis: 'spec' },
    { label: 'Sampling', value: '16 kHz · 12-bit ADC · 1 s window', basis: 'spec' },
    { label: 'Radio', value: 'SX1276 LoRa P2P · 923 MHz · SF9', basis: 'spec' },
    { label: 'Model test accuracy', value: '98.99% on held-out clips from the training sessions (no rain clips)', basis: 'measured' },
    { label: 'Power', value: '18650 Li-ion · TP4056 USB-C', basis: 'spec' },
    { label: 'Detection radius', value: '80–150 m per node', basis: 'target' },
    { label: 'Link range', value: '≤ 1 km', basis: 'target' },
    { label: 'Field accuracy / range / current draw', value: 'Not yet tested', basis: 'pending' },
  ] as { label: string; value: string; basis: 'spec' | 'target' | 'measured' | 'pending' }[],
  title: 'Edge-Based Real-Time Acoustic Event Detection for Illegal Logging Prevention',
  subtitle: 'On-device TinyML with LoRa alerts',
  status: 'In progress',
  role: 'Undergraduate thesis · Thesis lead, 3-member team',
  team: 'Paco (thesis lead), Cabatino, Dador',
  summary:
    'A battery-powered Raspberry Pi Pico (RP2040) sensor node listens for 2-stroke chainsaws, classifies the sound on the device, and sends an alert over LoRa without cellular or internet service. Working prototype; I lead the project and handle the hardware design, firmware development, and system integration.',
  cvBullets: [
    'Led a three-member team, handling hardware design, firmware, and system integration of a Raspberry Pi Pico (RP2040) sensor node that detects chainsaw sounds on the device.',
    'Deployed an Edge Impulse int8 CNN on MFE features of 16 kHz audio that classifies chainsaw, noise, and unknown sounds, scoring 98.99% on held-out test clips; field validation is in progress.',
    'Built a LoRa point-to-point alert link (SX1276, 923 MHz) to a receiver and a browser dashboard (AI-assisted development).',
  ],
  tags: ['RP2040', 'C++', 'MFE', 'Edge Impulse', 'TinyML', 'int8 CNN', 'LoRa 923 MHz', 'SX1276 · SPI', 'Web Serial', 'Li-ion power'],
  problem: 'Remote forests often lack cellular coverage, and satellite monitoring detects forest loss only after it happens.',
  solution:
    'A sensor node listens for 2-stroke chainsaws, classifies the sound on the device, and sends an alert over LoRa without cellular or internet service.',
  steps: [
    'A GY-MAX4466 microphone captures ambient sound.',
    'A Raspberry Pi Pico (RP2040) samples it at 16 kHz.',
    'MFE features are computed over a 1 s window, every 250 ms.',
    'An int8 CNN from Edge Impulse labels it chainsaw, noise, or unknown.',
    'Two chainsaw scores of 0.80 or more in a row send a LoRa alert at 923 MHz.',
    'The receiver passes alerts over USB to a browser dashboard.',
  ],
  hardware: [
    {
      label: 'Power',
      text: "Each node runs from an 18650 Li-ion cell charged through a TP4056 USB-C module. The TP4056 output feeds the Pico's VSYS input through a 1N4007 diode, and the Pico's 3.3 V output powers the microphone and LoRa modules.",
    },
    { label: 'Audio', text: "The MAX4466 output feeds the RP2040's ADC (GP26 / ADC0)." },
    { label: 'Radio', text: 'The SX1276 connects over SPI (GP16 to GP19), with DIO0 and RST on GP20 and GP21.' },
    { label: 'Dashboard', text: "I built the receiver's browser dashboard with AI-assisted coding. It connects to the receiver's serial port through Web Serial and shows alerts and heartbeats." },
  ],
  targets: ['Detection radius of 80–150 m per node', 'LoRa link of up to 1 km'],
  challenge:
    "The transmitter gave false alerts in rain, and the current test set has no rain recordings. The fix in progress is to record rain audio through the node itself and add it to the classifier's training data.",
  nextSteps: ['Rain false-alert fix', 'PCB design', 'Enclosure', 'Chapter 4 testing', 'Field validation in Barangay Acmac'],
  schematics: [
    { src: '/img/thesis/schematic-transmitter.png', alt: 'Transmitter node schematic drawn in EasyEDA', caption: 'Transmitter' },
    { src: '/img/thesis/schematic-receiver.png', alt: 'Receiver node schematic drawn in EasyEDA', caption: 'Receiver' },
  ],
  cover: {
    src: '/img/thesis/nodes-side-by-side-sm.webp',
    srcSet: '/img/thesis/nodes-side-by-side-sm.webp 635w, /img/thesis/nodes-side-by-side.webp 1412w',
    alt: 'Transmitter and receiver nodes on breadboards: Raspberry Pi Pico boards, SX1276 LoRa modules with coil antennas, and TP4056 charging modules',
  },
  gallery: [
    { name: 'transmitter-node', w: 540, h: 720, alt: 'Transmitter node on breadboard with microphone module, LoRa module and charger' },
    { name: 'receiver-node', w: 540, h: 720, alt: 'Receiver node on breadboard with Raspberry Pi Pico H and LoRa module' },
    { name: 'transmitter-breadboard', w: 540, h: 720, alt: 'Early transmitter breadboard prototype' },
    { name: 'lora-module-soldered', w: 443, h: 720, alt: 'Close-up of hand-soldered leads on the SX1276 LoRa module' },
    { name: 'bench-testing', w: 692, h: 720, alt: 'Bench testing both nodes with a multimeter and an 18650 battery' },
  ],
};

export const experience: Entry[] = [
  { title: 'On-the-Job Trainee', badge: 'Upcoming', dates: 'Dec 2026 – Jan 2027' },
  {
    title: 'Vice President – External and Technical',
    highlights: ['200+ EE students reached', 'Review center partnership'],
    org: "IIEE-CSC SPC Chapter, St. Peter's College",
    dates: 'AY 2025 – 2027',
    bullets: [
      "Secured a partnership with Macapagal Review and Training Center, bringing a licensure exam review orientation to the department's 200+ EE students at the general assembly.",
      'Spearheaded hands-on hardware interfacing workshops for EE students, leading planning, logistics, and execution from proposal to delivery.',
      "Built the chapter's visual identity by designing its new logo, and led publicity and social media, producing pubmats and tarpaulins for every chapter event.",
    ],
  },
  {
    title: 'SK Councilor and Budget Monitoring Officer',
    highlights: ['≈ PHP 1.2M budget monitored', '≈ 600 youth constituents'],
    org: 'Barangay Acmac, Iligan City',
    dates: 'Oct 2023 – Present',
    bullets: [
      'Chaired multiple SK committees, including the Committee on Economic Empowerment, where I initiated and organized a job fair forum with an invited resource speaker to connect local youth with employment opportunities.',
      'Monitored a PHP 1.2M annual youth council fund serving about 600 youth constituents, reviewing project proposals and procurement requests for cost-efficiency.',
      'Led end-to-end delivery of youth programs, from proposal and budgeting to procurement and execution, including financial assistance for high school and college students and study kits and meals for MSU-SASE examinees.',
    ],
  },
];

export const skills: SkillGroup[] = [
  { label: 'Electrical & Hardware', items: ['Wiring', 'Circuit assembly', 'Soldering', 'Troubleshooting', 'Multimeter', 'PEC'] },
  { label: 'Embedded Systems', items: ['Arduino', 'Raspberry Pi Pico', 'C++', 'Sensor interfacing', 'LoRa'] },
  { label: 'Machine Learning', items: ['Edge Impulse', 'TinyML'] },
  { label: 'Software & Tools', items: ['Python', 'Git', 'Excel'] },
  { label: 'Safety', items: ['DOLE COSH SO2'] },
  { label: 'Creative', items: ['Canva', 'Publicity material design', 'Logo design'] },
];

// Wording used on the CV page (kept identical to the resume PDF).
export const cvSkills: { label: string; items: string }[] = [
  { label: 'Electrical and Hardware', items: 'Wiring, Circuit Assembly, Soldering, Troubleshooting, Multimeter' },
  { label: 'Embedded Systems', items: 'Arduino, Raspberry Pi Pico, C++, Sensor Interfacing, LoRa' },
  { label: 'Machine Learning', items: 'Edge Impulse, TinyML' },
  { label: 'Software and Tools', items: 'Python, Git, Microsoft Excel' },
  { label: 'Safety', items: 'Construction Occupational Safety and Health (COSH) SO2' },
];

export const certifications: Entry[] = [
  { title: 'Electrical Installation and Maintenance (EIM) NC II', org: 'TESDA (In Progress)', dates: 'Expected Jan 2027' },
  { title: '40-Hour COSH Training with 2-Hour Training of Trainers (Safety Officer 2)', org: 'Serendipity MPC (DOLE-Accredited)', dates: 'Oct 2026' },
  { title: 'Procore Construction Management Professional Certificate', org: 'Procore Technologies', dates: 'Feb 2026' },
  { title: 'Become an Arduino Developer Learning Path', org: 'LinkedIn Learning', dates: 'Feb 2026' },
  { title: 'Excel for Engineering Professionals', org: 'LinkedIn Learning', dates: 'Jan 2026' },
];

export const awards: Entry[] = [
  { title: 'Quizzer, 39th Regional Quiz Show', org: '21st RSCON', dates: 'Oct 2026' },
  { title: 'Second Runner-up, 24th Regional Math Wizard', org: '20th RSCON', dates: 'Oct 2025' },
];

export const sections = [
  { id: 'about', label: 'About', code: 'EE-01' },
  { id: 'projects', label: 'Projects', code: 'PR-03' },
  { id: 'experience', label: 'Experience', code: 'EX-04' },
  { id: 'skills', label: 'Skills', code: 'SK-05' },
  { id: 'credentials', label: 'Certifications', code: 'CE-06' },
  { id: 'contact', label: 'Contact', code: 'CT-07' },
] as const;

/** Small engineering-style record codes shown above section headings. */
export const sectionCode = (id: string) => sections.find((s) => s.id === id)?.code ?? '';

/** Every project with its own case-study page at /projects/<slug>.html. */
export const projectSlugs = [thesis.slug];
export const projectHref = (slug: string) => `/projects/${slug}.html`;
