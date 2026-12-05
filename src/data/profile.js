export const profile = {
  name: 'Aditya Vardhan',
  initials: 'AV',
  tagline: 'AI/ML Engineer',
  subtitle: 'LLMOps & MLOps · Production GenAI Systems',
  location: 'Jamshedpur, Jharkhand, India',
  email: 'vardhanaditya04.contact@gmail.com',
  phone: '+91-9334559166',
  linkedin: 'https://linkedin.com/in/aditya-vardhan07',
  github: 'https://github.com/Aditya-Vardhan55',
  resume: '/assets/cv/Aditya_Vardhan_Resume.pdf',
  portrait: '/assets/img/portrait.webp',
  availability: 'Available for freelance projects',
  engagements:
    'I take on freelance AI/ML work: RAG assistants, evaluation harnesses, model-backed dashboards and the deployment plumbing underneath them.',
  lede: 'I build the unglamorous half of AI: retrieval pipelines that stay accurate, evaluation loops that catch regressions, and inference paths that answer in under a second. Models are the easy part — shipping them is the work.',
  aboutHeadline: 'I take GenAI from a notebook to something people can rely on.',
  aboutBody: [
    'Most of my work sits at the seam between machine learning and engineering. I care about what happens after the demo: latency budgets, context windows that overflow, prompts that quietly drift, and the logs that tell you why an answer was wrong.',
    'That means LLMOps and MLOps done properly — versioned prompts, evaluation harnesses, retrieval quality checks, containerised services, and dashboards that show whether the system is actually getting better. I have shipped that stack inside production support flows and internal admin tooling.',
  ],
  focus: 'LLMOps · RAG · Evaluation · Inference',
  currently: 'Building evaluation tooling for production RAG systems',
  responseTime: 'Reply within one business day',
};

export const education = {
  degree: 'B.Tech, Artificial Intelligence & Machine Learning',
  school: 'Asansol Engineering College',
  period: 'Oct 2022 — Jun 2026',
  note: 'Coursework across deep learning, NLP, distributed systems and data engineering.',
};

export const stats = [
  { value: '50%', label: 'Latency reduction', note: 'inference path, production chatbot' },
  { value: '85%', label: 'Accuracy boost', note: 'retrieval + evaluation loop' },
  { value: '100%', label: 'FAQ automation', note: 'CollegeTips support flow' },
  { value: '02', label: 'Internships', note: 'production ML and full-stack' },
];

export const experience = [
  {
    period: 'Jan 2026 — Jul 2026',
    role: 'AI/ML Engineer — HCA Admin Dashboard',
    org: 'HCA',
    text: 'Shipped the analytics and operations dashboard used by the internal team: model-backed insights served through a FastAPI layer, role-aware views, and containerised deployments with a repeatable release path.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    period: 'Apr 2025 — May 2025',
    role: 'Chatbot Engineer — CollegeTips',
    org: 'CollegeTips',
    text: 'Built a retrieval-augmented support assistant covering the full FAQ surface, cutting the manual reply load to zero. Added a prompt/eval loop so answers could be graded before they reached users.',
    tags: ['RAG', 'LangChain', 'Vector search', 'Redis'],
  },
  {
    period: 'Apr 2025',
    role: 'Hackathon Finalist — PHOENIX’25',
    org: 'PHOENIX’25',
    text: 'Finalist with OnePointPrep, a study companion that turns scattered notes into structured revision material. Owned the retrieval and summarisation pipeline under a 36-hour build constraint.',
    tags: ['FastAPI', 'LLMs', 'React'],
  },
  {
    period: '2025',
    role: 'Independent Project — J.A.R.V.I.S',
    org: 'Self-directed',
    text: 'A voice-first assistant end to end: speech capture, intent routing, tool calls and spoken replies. The project became my sandbox for LLMOps patterns — tracing, golden-set evals and latency budgets.',
    tags: ['Whisper', 'LangGraph', 'FastAPI', 'TTS'],
  },
];

export const projects = [
  {
    index: '01',
    title: 'J.A.R.V.I.S',
    category: 'LLMOps',
    year: '2025',
    blurb:
      'A voice-driven assistant that runs the full loop: speech in, intent routing, tool execution, speech out. Built around an evaluation harness so every routing change is measured rather than guessed.',
    metric: 'Sub-second turn latency on local inference',
    tags: ['LangGraph', 'Whisper', 'FastAPI', 'TTS'],
    image: null,
    link: null,
  },
  {
    index: '02',
    title: 'Flight Fare Prediction',
    category: 'Machine Learning',
    year: '2025',
    blurb:
      'An end-to-end regression pipeline over airline itinerary data — feature engineering on route and timing, model comparison, and a served prediction endpoint with an interactive front end.',
    metric: '85% improvement over the baseline model',
    tags: ['Python', 'scikit-learn', 'Pandas', 'Streamlit'],
    image: null,
    link: null,
  },
  {
    index: '03',
    title: 'OnePointPrep',
    category: 'Hackathon',
    year: '2025',
    blurb:
      'PHOENIX’25 finalist. Turns unstructured study notes into concise revision cards and generated practice questions, with retrieval grounded in the uploaded material so answers stay on-topic.',
    metric: 'Finalist, 36-hour build',
    tags: ['FastAPI', 'LLMs', 'React', 'RAG'],
    image: null,
    link: null,
  },
  {
    index: '04',
    title: 'HCA Admin Dashboard',
    category: 'Production',
    year: '2026',
    blurb:
      'Production dashboard for internal operations: model-backed reporting, role-based access, and a deployment flow that survives a release on a Friday. Currently the primary surface for the team.',
    metric: 'Live in production',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker'],
    image: null,
    link: null,
  },
  {
    index: '05',
    title: 'CollegeTips Chatbot',
    category: 'Production',
    year: '2025',
    blurb:
      'Retrieval-augmented support assistant that answers the full FAQ set from indexed documentation. Prompt and retrieval changes are graded against a fixed question set before shipping.',
    metric: '100% of FAQ volume automated',
    tags: ['RAG', 'LangChain', 'Vector DB', 'Redis'],
    image: null,
    link: null,
  },
];

export const skills = [
  {
    title: 'LLMOps & MLOps',
    items: ['RAG pipelines', 'Prompt versioning', 'Evals & guardrails', 'Experiment tracking', 'Model registry', 'ML CI/CD'],
  },
  {
    title: 'AI & Machine Learning',
    items: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'Transformers', 'NLP', 'Fine-tuning'],
  },
  {
    title: 'Frameworks',
    items: ['LangChain', 'LangGraph', 'FastAPI', 'Flask', 'Streamlit', 'React', 'REST APIs'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS', 'GCP', 'Docker', 'GitHub Actions', 'Linux', 'Nginx'],
  },
  {
    title: 'Tools',
    items: ['Git', 'Jupyter', 'MLflow', 'Weights & Biases', 'Postman', 'Figma'],
  },
];
