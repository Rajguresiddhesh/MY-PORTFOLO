// All personal content lives here so it is easy to edit.

export const profile = {
  firstName: 'siddhesh',
  fullName: 'Siddhesh Rajgure',
  tagline: 'a developer driven by building intelligent and impactful software',
  about:
    "I'm Siddhesh Rajgure, an engineering student who builds across the stack, from AI and machine learning pipelines to full-stack web, mobile apps and DevOps. i love turning real problems like street food hygiene, packaging compliance and sign language access into working products. Let's build something incredible together!",
  github: 'https://github.com/Rajguresiddhesh',
  // TODO: replace these placeholders with your real details
  email: '', // e.g. 'you@example.com'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  resume: '', // e.g. link to a hosted PDF
};

export const IMG = {
  portrait: './siddhesh.webp',
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const marqueeImages = [
  'https://motionsites.org/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.org/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.org/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.org/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.org/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.org/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.org/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.org/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.org/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.org/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.org/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.org/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.org/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.org/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.org/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.org/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.org/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.org/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.org/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.org/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.org/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export const services = [
  {
    name: 'AI & Machine Learning',
    description:
      'Vision, NLP and RAG pipelines: YOLOv8 symbol detection, explainable boosting models, sign language translation and retrieval-augmented chat.',
  },
  {
    name: 'Full-Stack Web',
    description:
      'Fast, modern web apps with React, TypeScript, Node/Express and Spring Boot, from interactive simulators to scroll-driven 3D sites.',
  },
  {
    name: 'Mobile Apps',
    description:
      'Offline-first Flutter and React Native apps with on-device ML, GPS geofencing, SQLite storage and background services.',
  },
  {
    name: 'Data Engineering',
    description:
      'Big data processing with Apache Spark and MLlib: cleaning a million rows, RFM segmentation, churn and revenue prediction, served to dashboards.',
  },
  {
    name: 'DevOps & Cloud',
    description:
      'CI/CD with Jenkins, Docker and Ansible, automated Selenium testing, and deployments on Vercel and Render, plus MCP servers for AI tools.',
  },
];

export type Featured = {
  name: string;
  category: string;
  summary: string;
  stack: string[];
  highlights: string[];
  stat: { value: string; label: string };
  repo: string;
  live?: string;
  icon: 'scale' | 'leaf' | 'hand' | 'blocks';
  gradient: string;
};

const gh = (r: string) => `https://github.com/Rajguresiddhesh/${r}`;

// The four repositories pinned on github.com/Rajguresiddhesh
export const featuredProjects: Featured[] = [
  {
    name: 'LabelLens',
    category: 'Smart India Hackathon 2026',
    summary:
      'AI-powered auditing of packaged goods under the Legal Metrology (Packaged Commodities) Rules, 2011. Scan a label or bar code in the Flutter app and get a statutory compliance report, online through Gemini vision or fully offline through a local OCR and rulebook pipeline.',
    stack: ['Flutter', 'FastAPI', 'Gemini Vision', 'EBM', 'Supabase'],
    highlights: ['Hybrid cloud and air-gapped engines', '5-pass adaptive OCR with OpenCV', 'Barcode-first GS1 GTIN verification'],
    stat: { value: '26+', label: 'statutory rule checks' },
    repo: 'https://github.com/httpsaryxn/SIH_2026',
    icon: 'scale',
    gradient: 'linear-gradient(140deg, #0B1F4B 0%, #7621B0 55%, #B600A8 100%)',
  },
  {
    name: 'EcoSphere',
    category: 'ESG Platform · Hackathon',
    summary:
      'A full-stack Environmental, Social and Governance management platform for enterprise sustainability reporting, with a live ESG scoring engine, AI carbon forecasting, audit and compliance workflows, and gamified employee engagement.',
    stack: ['Python', 'FastAPI', 'React', 'MongoDB', 'LLaMA 3.3'],
    highlights: ['Scope 1, 2 and 3 emission tracking', 'AI ESG advisor and carbon forecasts', 'Challenges, XP, badges and leaderboards'],
    stat: { value: '3', label: 'pillars scored live: E, S and G' },
    repo: gh('EcoSphere'),
    icon: 'leaf',
    gradient: 'linear-gradient(140deg, #18011F 0%, #7621B0 50%, #BE4C00 100%)',
  },
  {
    name: 'ISL Neutrino',
    category: 'AI · Accessibility',
    summary:
      'Indian Sign Language translation in Python. An NLP pipeline and a trained text-to-ISL model turn English into sign language video, and a video-to-text module reads gestures back into words.',
    stack: ['Python', 'NLP', 'Computer Vision'],
    highlights: ['Text to ISL sign video', 'Gesture video to text', 'Custom ISL gesture dataset'],
    stat: { value: '2', label: 'way sign language translation' },
    repo: gh('isl_neutrino'),
    icon: 'hand',
    gradient: 'linear-gradient(140deg, #0C0C0C 0%, #3A3F4A 40%, #BBCCD7 100%)',
  },
  {
    name: 'CarbonChain',
    category: 'Final Year Project · Blockchain',
    summary:
      'A carbon-credit marketplace for Mumbai and Thane with landowner, company and admin portals. Land and carbon analysis is computed on the server, and every credit is backed by a local Hardhat blockchain audit layer.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Hardhat'],
    highlights: ['Three role-based portals', 'Server-side land and carbon analysis', 'On-chain audit trail'],
    stat: { value: '3', label: 'portals: landowner, company, admin' },
    repo: 'https://github.com/FinalYearProject-CarbonCredits/CarbonCredits',
    icon: 'blocks',
    gradient: 'linear-gradient(140deg, #BE4C00 0%, #B600A8 55%, #18011F 100%)',
  },
];

export type Repo = { name: string; description: string; language: string; repo: string; live?: string };

export const moreProjects: Repo[] = [
  { name: 'HYGIEAT', description: 'AI screening layer for street food hygiene so one officer can cover hundreds of carts.', language: 'JavaScript', repo: gh('SAAFTHELA') },
  { name: 'SignConnect', description: 'Two-way ISL interpreter: speech or text to sign video, and signing to English.', language: 'Python', repo: gh('isl') },
  { name: 'E-Commerce Behaviour Analytics', description: 'Spark and MLlib over 1.07M transactions, served to a React dashboard.', language: 'Python', repo: gh('SCALABLE_ECOMPREDIC') },
  { name: 'Audio Checkpoints', description: 'Offline GPS-triggered audio app for Android with React Native and Expo.', language: 'TypeScript', repo: gh('AudioCheckpoint') },
  { name: 'Weather + GitHub MCP Server', description: 'FastMCP server giving AI assistants live weather and GitHub issue lookup.', language: 'Python', repo: gh('weather-github-mcp-server') },
  { name: 'Legal Metrology ML Pipeline', description: 'Five-layer OCR, EBM and rulebook backend behind LabelLens.', language: 'Python', repo: gh('SIH2026') },
  { name: 'Event Registration DevOps', description: 'Spring Boot college event platform with a Jenkins pipeline, Docker, Ansible and Selenium tests.', language: 'Java', repo: gh('Event_Registration_Devops') },
  { name: 'MOCK-UP 3D Drink Site', description: 'Scroll-driven three.js can through five pinned scenes.', language: 'TypeScript', repo: gh('FrontendMock'), live: 'https://frontend-mock-theta.vercel.app' },
  { name: 'RAG Assistant', description: 'Retrieval-augmented generation app.', language: 'TypeScript', repo: gh('RAG'), live: 'https://rag-rouge.vercel.app' },
  { name: 'Memory Allocation Simulator', description: 'First, next, best and worst fit with live fragmentation stats.', language: 'TypeScript', repo: gh('memory-mosaic-optimizer'), live: 'https://memory-allocation-os.vercel.app' },
  { name: 'Memory Flow Visualizer', description: 'Visual walkthrough of OS memory management.', language: 'TypeScript', repo: gh('mem-flow-visualizer'), live: 'https://mem-flow-visualizer.vercel.app' },
  { name: 'Memory Craft Visualizer', description: 'Interactive memory allocation playground.', language: 'TypeScript', repo: gh('memory-craft-visualizer'), live: 'https://memory-craft-visualizer.vercel.app' },
  { name: 'Neon Battle Pong', description: 'Neon-styled two-player pong in the browser.', language: 'TypeScript', repo: gh('neon-battle-pong'), live: 'https://neon-battle-pong.vercel.app' },
  { name: 'CESA Event', description: 'Event website for CESA.', language: 'CSS', repo: gh('CESAevent'), live: 'https://ces-aevent.vercel.app' },
  { name: 'Power Consumption IoT', description: 'IoT power consumption monitoring.', language: 'Python', repo: gh('PowerConsumptionIoT') },
  { name: 'MediConnect', description: 'Healthcare connection web project.', language: 'HTML', repo: gh('MediConnectProject') },
  { name: 'MyHeart', description: 'Heart health website.', language: 'HTML', repo: gh('MyHeart') },
  { name: 'Odoo Apps', description: 'Odoo hackathon project.', language: 'JavaScript', repo: gh('odoo') },
];

export type Activity = { role: string; org: string; period?: string; description: string };

export const leadership: Activity[] = [
  {
    role: 'Vice Chairperson',
    org: 'IEEE VIT Student Branch',
    description:
      'Conducted 10+ events during the tenure and grew branch membership by 50% over the previous year.',
  },
  {
    role: 'Joint Technical Secretary',
    org: 'Student Council',
    description:
      "Led a core team of 100+ members and conducted ALGORHYTHM, the college's technical fest, with 15+ events during the tenure.",
  },
];
