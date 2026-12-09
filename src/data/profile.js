export const profile = {
  name: 'Aditya Vardhan',
  firstName: 'ADITYA',
  lastName: 'VARDHAN',
  initials: 'AV',
  role: 'AI/ML Engineer',
  email: 'vardhanaditya04.contact@gmail.com',
  phone: '+91-9334559166',
  location: 'Jamshedpur, Jharkhand, India',
  linkedin: 'https://linkedin.com/in/aditya-vardhan07',
  github: 'https://github.com/Aditya-Vardhan55',
  resume: '/assets/cv/Aditya_Vardhan_Resume.pdf',
  portrait: '/assets/img/portrait.webp',
  availability: 'Open for freelance AI work',
  responseTime: 'Reply within one business day',
};

export const education = {
  degree: 'B.Tech, Artificial Intelligence & Machine Learning',
  short: 'B.Tech AI & ML',
  school: 'Asansol Engineering College',
  period: 'Oct 2022 — Jun 2026',
  graduating: 'graduating 2026',
};

/* Sample interview questions for the OnePointPrep sticky. Not real interview data. */
export const questions = [
  'How would you find out why a RAG system gave a wrong answer?',
  'When would you choose XGBoost over ARIMA?',
  'What belongs in a JWT, and what should stay out?',
  'How would you cut the latency of an LLM endpoint?',
];

/* Sample chat shown in the CollegeTips frame. Illustrative, not a real transcript. */
export const chatScript = [
  { from: 'user', text: 'How do I apply?' },
  { from: 'bot', text: 'Here are the steps from the admissions FAQ.' },
  { from: 'user', text: 'What documents do I need?' },
  { from: 'bot', text: 'The FAQ lists them. I can share the list.' },
];

export const canvas = {
  world: { width: 2400, height: 1500 },

  hero: {
    tour: 'Hello',
    left: 100,
    top: 170,
    width: 880,
    line: 'AI/ML engineer in Jharkhand, India. I build chatbots, forecasting dashboards and LLM backends for small teams.',
    tags: ['Python', 'FastAPI', 'LLMs', 'ML'],
  },

  who: {
    tour: 'Who',
    left: 90,
    top: 1120,
    width: 530,
    tab: 'FRAME 06 · WHO',
    lines: [
      'Jamshedpur, Jharkhand',
      'B.Tech AI & ML · Asansol Engineering College · graduating 2026',
      'Open to freelance AI work',
    ],
  },

  frames: [
    {
      id: 'jarvis',
      tour: 'J.A.R.V.I.S',
      tab: 'FRAME 01 · ASSISTANT',
      accent: 'lemon',
      left: 1070,
      top: 150,
      width: 560,
      visual: 'jarvis',
      title: 'J.A.R.V.I.S',
      text: 'One model reads each request, then hands it to the module built for it.',
      tags: ['Cohere', 'Groq', 'ChromaDB'],
      placeholder: 'Add: demo recording and repo link',
      linkLabel: 'View demo',
      link: null,
      image: null,
      draggable: true,
    },
    {
      id: 'hca',
      tour: 'HCA Dashboard',
      tab: 'FRAME 02 · INTERNSHIP',
      accent: 'mint',
      left: 1720,
      top: 150,
      width: 520,
      visual: 'forecast',
      title: 'Demand forecasting dashboard',
      text: 'Built at Hari Chand Anand & Co. Forecasts, inventory and role-based access.',
      tags: ['ARIMA', 'XGBoost', 'JWT'],
      placeholder: 'Chart shows sample data only. Add: screenshot',
      linkLabel: 'View dashboard',
      link: null,
      image: null,
      draggable: true,
    },
    {
      id: 'onepointprep',
      tour: 'OnePointPrep',
      tab: 'FRAME 03 · HACKATHON',
      accent: 'pink',
      left: 120,
      top: 700,
      width: 440,
      visual: 'question',
      title: 'OnePointPrep',
      text: 'An LLM interview simulator. Finalist at Hacktonix, PHOENIX’25.',
      placeholder: 'Add: demo link',
      linkLabel: 'View demo',
      link: null,
      image: null,
      draggable: true,
    },
    {
      id: 'collegetips',
      tour: 'CollegeTips chatbot',
      tab: 'FRAME 04 · INTERNSHIP',
      accent: 'lilac',
      left: 660,
      top: 700,
      width: 420,
      visual: 'chat',
      title: 'CollegeTips chatbot',
      text: 'An AI chatbot built during an internship at CollegeTips.in. Sample chat shown.',
      placeholder: 'Add: what it did, and a result',
      linkLabel: 'View project',
      link: null,
      image: null,
      draggable: true,
    },
    {
      id: 'also-built',
      tour: 'Also built',
      tab: 'FRAME 05 · ALSO BUILT',
      accent: 'tomato',
      left: 1170,
      top: 740,
      width: 400,
      visual: 'stack',
      stack: [
        {
          title: 'Flight Fare Prediction',
          note: 'A pipeline from data preparation to a fare prediction model.',
          accent: 'lilac',
          rotate: 1.2,
        },
        {
          title: 'Spotify Recommender',
          note: 'A recommendation engine for songs.',
          accent: 'mint',
          rotate: -1,
        },
      ],
      draggable: true,
    },
  ],

  build: {
    tour: 'What I build',
    left: 1690,
    top: 700,
    width: 600,
    stickies: [
      {
        title: 'Chatbots on your docs',
        note: 'Answers drawn from your own FAQs and files.',
        accent: 'lemon',
        rotate: -2,
      },
      {
        title: 'Forecasting dashboards',
        note: 'See likely demand before you order stock.',
        accent: 'pink',
        rotate: 1.5,
        offset: 18,
      },
      {
        title: 'Assistants and LLM backends',
        note: 'Routing, tools and memory behind one API.',
        accent: 'mint',
        rotate: -1,
      },
    ],
  },

  cta: {
    tour: 'Contact',
    left: 640,
    top: 1150,
    width: 1010,
    headline: 'Got a problem?',
    emphasis: 'Tell me.',
    line: 'Include the deadline. I reply within one business day.',
  },

  notes: [
    { id: 'drag', text: 'drag the canvas. move the notes.', left: 120, top: 70, rotate: -3, accent: 'tomato' },
    { id: 'routes', text: 'routes every request', left: 1650, top: 560, rotate: 2, accent: 'cobalt', arrow: true },
    { id: 'finalist', text: 'hackathon finalist', left: 150, top: 1070, rotate: -2, accent: 'tomato' },
    { id: 'deck', text: 'no pitch deck needed', left: 1700, top: 1210, rotate: 3, accent: 'cobalt' },
  ],
};
