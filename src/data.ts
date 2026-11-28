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
  portrait:
    'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png',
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
  icon: 'utensils' | 'scale' | 'hand' | 'chart' | 'map' | 'bot';
  gradient: string;
};

const gh = (r: string) => `https://github.com/Rajguresiddhesh/${r}`;

export const featuredProjects: Featured[] = [
  {
    name: 'HYGIEAT',
    category: 'AI · Public Health',
    summary:
      'An AI screening layer for street food hygiene. A low-cost camera scores seven hygiene indicators every fifteen minutes so one food safety officer can cover hundreds of carts. The model flags, a human decides.',
    stack: ['JavaScript', 'Computer Vision', 'HTML / CSS'],
    highlights: ['Vendor, officer and consumer personas', 'Runs fully offline in the browser', 'Human-in-the-loop review'],
    stat: { value: '800', label: 'carts per officer it helps cover' },
    repo: gh('SAAFTHELA'),
    icon: 'utensils',
    gradient: 'linear-gradient(140deg, #18011F 0%, #B600A8 45%, #BE4C00 100%)',
  },
  {
    name: 'Legal Metrology ML',
    category: 'Smart India Hackathon 2026',
    summary:
      'Checks packaged products against the Legal Metrology (Packaged Commodities) Rules, 2011 from a bar code or label photo. Five layers: OCR and symbol detection, normalisation, an explainable model, a deterministic rulebook and reports.',
    stack: ['Python', 'YOLOv8', 'EBM', 'Flutter'],
    highlights: ['GS1 bar code audit', 'Offline Flutter port with ML Kit OCR', 'JSON and PDF compliance reports'],
    stat: { value: '5', label: 'layer compliance pipeline' },
    repo: gh('SIH2026'),
    icon: 'scale',
    gradient: 'linear-gradient(140deg, #0B1F4B 0%, #7621B0 55%, #B600A8 100%)',
  },
  {
    name: 'SignConnect',
    category: 'AI · Accessibility',
    summary:
      'A two-way Indian Sign Language interpreter. Speech or text becomes ISL-grammar gloss and a sign video, and signing from a video, webcam or photo becomes an English sentence.',
    stack: ['Python', 'spaCy', 'Streamlit', 'OpenCV'],
    highlights: ['Speech, text and webcam input', 'ISL grammar gloss generation', 'CLI plus web app, 43 tests'],
    stat: { value: '2', label: 'way translation' },
    repo: gh('isl'),
    icon: 'hand',
    gradient: 'linear-gradient(140deg, #0C0C0C 0%, #3A3F4A 40%, #BBCCD7 100%)',
  },
  {
    name: 'E-Commerce Behaviour Analytics',
    category: 'Big Data',
    summary:
      'Processes over a million real retail transactions with Apache Spark, models churn, next-period spend and revenue with MLlib, and serves a SQLite data mart through an Express API to a React dashboard.',
    stack: ['Apache Spark', 'MLlib', 'Node / Express', 'React'],
    highlights: ['RFM, K-Means and FP-Growth', 'Churn and revenue prediction', 'Millisecond serving layer'],
    stat: { value: '1.07M', label: 'transactions processed' },
    repo: gh('SCALABLE_ECOMPREDIC'),
    icon: 'chart',
    gradient: 'linear-gradient(140deg, #BE4C00 0%, #7621B0 60%, #18011F 100%)',
  },
  {
    name: 'Audio Checkpoints',
    category: 'Mobile · Android',
    summary:
      'Offline GPS-triggered audio for Android. Walk up to a saved checkpoint in a park and its audio plays automatically, once per visit, with no internet connection.',
    stack: ['React Native', 'Expo', 'MapLibre', 'SQLite'],
    highlights: ['Geofence engine in pure TypeScript', 'Location foreground service', 'Creator mode for new checkpoints'],
    stat: { value: '0', label: 'internet needed' },
    repo: gh('AudioCheckpoint'),
    icon: 'map',
    gradient: 'linear-gradient(140deg, #18011F 0%, #7621B0 50%, #BBCCD7 100%)',
  },
  {
    name: 'Weather + GitHub MCP Server',
    category: 'AI Tools',
    summary:
      'A Model Context Protocol server built with FastMCP that gives AI assistants live weather and GitHub issue lookup, with audit logging of every tool call and cloud deployment.',
    stack: ['Python', 'FastMCP', 'httpx', 'Render'],
    highlights: ['Local stdio and remote HTTP modes', 'Audit log with latency per call', 'Works with Claude Desktop'],
    stat: { value: '2', label: 'tools for AI assistants' },
    repo: gh('weather-github-mcp-server'),
    icon: 'bot',
    gradient: 'linear-gradient(140deg, #0B1F4B 0%, #B600A8 60%, #BE4C00 100%)',
  },
];

export type Repo = { name: string; description: string; language: string; repo: string; live?: string };

export const moreProjects: Repo[] = [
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

// PLACEHOLDERS: send your real roles, dates and descriptions to replace these.
export type Activity = { role: string; org: string; period: string; description: string; placeholder?: boolean };

export const leadership: Activity[] = [
  {
    role: 'Team member',
    org: 'Smart India Hackathon 2026',
    period: '2026',
    description: 'Built the Legal Metrology compliance pipeline and its offline Flutter port with the team. Add your exact role, round and result here.',
    placeholder: true,
  },
  {
    role: 'Your role here',
    org: 'CESA',
    period: 'Year',
    description: 'You built the CESA event website. Add your position in the association and what you led or organised.',
    placeholder: true,
  },
  {
    role: 'Leadership role',
    org: 'Club, society or committee',
    period: 'Year',
    description: 'Describe a position of responsibility, the team size, and one result you are proud of.',
    placeholder: true,
  },
  {
    role: 'Extracurricular activity',
    org: 'Sport, volunteering, arts, competitions',
    period: 'Year',
    description: 'Add hackathons, competitions, volunteering, sports or anything else outside the classroom.',
    placeholder: true,
  },
];
