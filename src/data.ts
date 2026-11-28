// All personal content lives here so it is easy to edit.

export const profile = {
  firstName: 'siddhesh',
  fullName: 'Siddhesh Rajgure',
  hashtag: '#RaiseUpTheBar',
  tagline: 'a developer driven by building intelligent and impactful software',
  about:
    "I'm Siddhesh Rajgure, an engineering student who builds across the stack, from AI and machine learning pipelines to full-stack web, mobile apps and DevOps. i love turning real problems like street food hygiene, packaging compliance and sign language access into working products. Let's build something incredible together!",
  github: 'https://github.com/Rajguresiddhesh',
  email: 'siddhesh30505@gmail.com',
  linkedin: 'https://www.linkedin.com/in/siddhesh-rajgure-7012671a9/',
  resume: './Siddhesh_Rajgure_Resume.pdf',
  leetcode: 'https://leetcode.com/u/siddheshcoder/',
};

// Facts shown beside the 3D portrait in the hero
export const heroFacts = {
  left: [
    { label: 'Based in', value: 'Mumbai, India' },
    { label: 'Studying', value: 'B.Tech Computer Science, University of Mumbai' },
    { label: 'CGPA', value: '8.89 / 10' },
    { label: 'Open to', value: '6-month full-time internship' },
  ],
  right: [
    { label: 'HackNova 2026', value: '1st · Best Social Impact' },
    { label: 'AI Intern', value: 'Cloud Counselage' },
    { label: 'Vice Chairperson', value: 'IEEE VIT Student Branch' },
    { label: 'Joint Tech Secretary', value: 'Student Council' },
  ],
};

export const IMG = {
  portrait: './siddhesh-3d.webp',
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export type Achievement = { value: string; title: string; detail: string; tag: string; photo?: string; focus?: string };

// Scroll-driven slider under the hero. From the resume and the leadership notes.
export const achievements: Achievement[] = [
  { tag: 'Hackathon', value: '1st', title: 'HackNova 2026 winner', detail: 'Best Social Impact Solution and a ₹10,000 prize in the Food Safety category.', photo: './photos/hacknova-win.webp' },
  { tag: 'Hackathon', value: 'SIH', title: 'Smart India Hackathon 2026', detail: 'Built LabelLens, a Legal Metrology compliance app checking 26+ rules.', photo: './photos/sih-talk.webp', focus: 'center 15%' },
  { tag: 'Academics', value: '8.89', title: 'CGPA, B.Tech Computer Science', detail: 'University of Mumbai, with a 9.5 GPA in major subjects.' },
  { tag: 'AI / ML', value: '90%', title: 'Sign recognition accuracy', detail: 'Raised an LSTM + MobileNet ISL model from 70% to 90% accuracy.' },
  { tag: 'Entrance', value: '95.9', title: 'MHT-CET percentile', detail: 'Plus 89.9 percentile in JEE Main.' },
  { tag: 'Leadership', value: '+50%', title: 'IEEE VIT membership growth', detail: 'Grew branch membership by 50% over the previous year as Vice Chairperson.', photo: './photos/ieee-appointment.webp' },
  { tag: 'Leadership', value: '10+', title: 'IEEE events conducted', detail: 'Technical events organised for the IEEE VIT Student Branch.', photo: './photos/ieee-events.webp', focus: 'center 35%' },
  { tag: 'Techfest', value: '15+', title: "ALGORHYTHM events", detail: "Ran the college techfest's events as Joint Technical Secretary.", photo: './photos/algorhythm-team.webp', focus: 'center 70%' },
  { tag: 'Leadership', value: '100+', title: 'Student Council core team', detail: 'Led a core team of 100+ members.', photo: './photos/council-team.webp', focus: 'center 45%' },
  { tag: 'Internship', value: '3', title: 'Channels, one AI agent', detail: 'Shipped a LangGraph + RAG chatbot on Telegram, WhatsApp and web at Cloud Counselage.' },
  { tag: 'Testing', value: '60', title: 'Automated backend tests', detail: 'pytest suite for EcoSphere, containerised with Docker Compose.' },
  { tag: 'Data', value: '1,000+', title: 'Sign video dataset', detail: 'Hosted on Microsoft Azure Blob Storage for the ISL interpreter.' },
];

export type Internship = { role: string; company: string; period: string; stack: string[]; points: string[] };

export const internships: Internship[] = [
  {
    role: 'AI Intern',
    company: 'Cloud Counselage',
    period: 'Jun 2026 – Sep 2026',
    stack: ['LangGraph', 'RAG', 'FAISS', 'LLMs', 'Telegram & WhatsApp APIs'],
    points: [
      'Launched a multi-platform chatbot answering internship FAQs across 3 channels: Telegram, WhatsApp and a web interface.',
      'Designed the LangGraph agent logic and conversation flow, automating answers on all 3 channels from 1 shared workflow.',
      'Implemented a 2-stage RAG pipeline, FAISS semantic retrieval plus LLM generation, for accurate, context-grounded answers.',
    ],
  },
];

export const services = [
  {
    name: 'AI & Machine Learning',
    description:
      "I teach machines to read packaging labels, understand sign language and answer questions on their own. From an LSTM + MobileNet model pushed from 70% to 90% accuracy to LangGraph agents running RAG across three platforms, I build AI that ships, not AI that only demos.",
  },
  {
    name: 'Full-Stack Web',
    description:
      'React up front, FastAPI, Node or Spring Boot behind it, and a database designed to hold up. Locked down with JWT and role-based access, backed by automated tests, and quick enough that nobody waits.',
  },
  {
    name: 'Mobile Apps',
    description:
      "Apps that keep working when the network doesn't. Offline-first React Native and Flutter builds with on-device OCR, GPS geofencing and local storage, made for real streets, parks and shop shelves.",
  },
  {
    name: 'Data Engineering',
    description:
      "Hand me a million messy rows and I'll hand back answers. Apache Spark pipelines that clean, segment and predict churn and revenue, then serve the results to dashboards in milliseconds.",
  },
  {
    name: 'DevOps & Cloud',
    description:
      "Code isn't finished until it's running. Jenkins pipelines, Docker Compose, Ansible and Azure carry my projects from a laptop to production, automatically and the same way every time.",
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
      'AI-powered auditing of packaged goods under the Legal Metrology (Packaged Commodities) Rules, 2011. Scan a label or bar code in the React Native app and get a statutory compliance report, online through Gemini vision or fully offline through a local OCR and rulebook pipeline.',
    stack: ['React Native', 'FastAPI', 'Gemini Vision', 'EBM', 'Supabase'],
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
    highlights: ['JWT auth with role-based access for 3 roles', '60 automated pytest backend tests', 'Dockerised with Docker Compose'],
    stat: { value: '3', label: 'pillars scored live: E, S and G' },
    repo: gh('EcoSphere'),
    icon: 'leaf',
    gradient: 'linear-gradient(140deg, #18011F 0%, #7621B0 50%, #BE4C00 100%)',
  },
  {
    name: 'ISL Neutrino',
    category: 'Smart India Hackathon · Accessibility',
    summary:
      'A two-way Indian Sign Language translator: sign video to text, and text to sign video using NLP. Shaped by on-ground research at institutes including the Ali Yavar Jung Institute for Divyangjan.',
    stack: ['React', 'Python', 'TensorFlow', 'Azure'],
    highlights: ['LSTM + MobileNet on gesture sequences', '1,000+ video dataset on Azure Blob Storage', 'Responsive React frontend'],
    stat: { value: '90%', label: 'recognition accuracy, up from 70%' },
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

export type Activity = { role: string; org: string; period?: string; description: string; photo?: string; photoAlt?: string; focus?: string };

export const leadership: Activity[] = [
  {
    role: 'Vice Chairperson',
    org: 'IEEE VIT Student Branch',
    description:
      'Conducted 10+ events during the tenure and grew branch membership by 50% over the previous year.',
    photo: './photos/ieee-appointment.webp',
    photoAlt: 'Siddhesh receiving the IEEE VIT Student Branch certificate of appointment',
  },
  {
    role: 'Joint Technical Secretary',
    org: 'Student Council',
    description:
      "Led a core team of 100+ members and conducted ALGORHYTHM, the college's technical fest, with 15+ events during the tenure.",
    photo: './photos/algorhythm-team.webp',
    focus: 'center 70%',
    photoAlt: 'The ALGORHYTHM techfest core team',
  },
];
