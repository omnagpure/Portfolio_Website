// ─────────────────────────────────────────────────────────────
// Single place to edit personal details.
// PLACEHOLDERS: anything containing "YOUR-" or "example.com"
// is a placeholder. Replace it before deploying; the dev server
// lists any that are left in the browser console.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Om Nagpure',
  firstName: 'Om',
  tagline: 'AI/ML student and Python developer',
  location: 'Pune, Maharashtra, India',
  intro:
    "AI & ML student in Pune. I'm happiest when a project goes from an idea to something I can click on. I mostly work in Python and SQL, and practise DSA in C++.",
  availability: 'Open to work',

  // Links
  github: 'https://github.com/omnagpure',
  githubUser: 'omnagpure',
  linkedin: 'https://www.linkedin.com/in/om-nagpure/',
  email: 'omnagpure111@gmail.com',

  siteUrl: 'https://omnagpure.omnagpure111.workers.dev', // live Cloudflare Workers URL
}

export const education = [
  {
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Artificial Intelligence and Machine Learning',
    institution: 'PES Modern College of Engineering',
    location: 'Pune, Maharashtra',
    period: '2023 – 2027 (final year)',
    score: 'CGPA: 8.314',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Machine Learning',
      'Artificial Intelligence',
    ],
  },
  {
    degree: 'Higher Secondary Education (HSC)',
    field: 'Science',
    institution: 'S.B.E.S College of Science',
    location: 'Chhatrapati Sambhajinagar, Maharashtra',
    period: '2021 – 2023',
    score: '',
    coursework: [],
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    field: 'Class 10',
    institution: "St. John's High School",
    location: 'Chhatrapati Sambhajinagar, Maharashtra',
    period: 'Passed 2021',
    score: '94.40%',
    coursework: [],
  },
]

export const certifications = [
  // Add `date`, `verifyUrl`, optional `note`, and drop an image into src/assets/certificates/<id>.(png|jpg|webp)
  {
    id: 'python-100-days',
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    issuer: 'Udemy · Dr. Angela Yu',
    date: 'Dec 2026',
    note: '57 hours',
    verifyUrl: 'https://ude.my/UC-da05338e-7ba0-4070-bdd3-343c659f5790',
  },
  {
    id: 'data-analyst',
    title: 'The Data Analyst Course: Complete Data Analyst Bootcamp',
    issuer: 'Udemy · 365 Careers',
    date: 'Jul 2025',
    note: '21.5 hours',
    verifyUrl: 'https://ude.my/UC-183ad9c6-c3ea-47c9-997c-964666f24913',
  },
  {
    id: 'intro-tensorflow',
    title: 'Introduction to TensorFlow for Artificial Intelligence, Machine Learning, and Deep Learning',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'Jun 2025',
    verifyUrl: 'https://coursera.org/verify/N2MASFKG1AWT',
  },
  {
    id: 'cpp-spoken-tutorial',
    title: 'C++ Training',
    issuer: 'Spoken Tutorial, IIT Bombay',
    date: 'Nov 2024',
    note: 'Score 90% · 2 credits',
    verifyUrl: '',
  },
]

export const currentlyLearning = [
  { topic: 'Data Structures & Algorithms', note: 'Problem solving in C++ with the STL' },
  { topic: 'Advanced Python', note: 'Type hints, pytest and ruff, the way Vesper is written' },
  { topic: 'SQL', note: 'Window functions and data modelling, after building the data warehouse' },
  { topic: 'Transformers', note: 'Fine-tuning and evaluating models with Hugging Face, after the injection detector' },
  { topic: 'Backend Development', note: 'FastAPI and streaming responses, as in the research assistant' },
]

// Kind: 'personal' | 'freelance' | 'academic' | 'professional'
export const experience = [
  {
    kind: 'personal',
    title: 'Vesper',
    description: 'An AI business intelligence tool',
    org: 'Personal project',
    points: [
      'Designed and built a modular Streamlit + pandas analytics application, from ingestion and cleaning through forecasting, anomaly detection and reporting.',
      'Wrote 300+ pytest tests and kept the codebase lint-clean with ruff; tested on a 180k-row dataset.',
      'Added account storage in SQLite with Argon2id password hashing and per-user data isolation.',
    ],
  },
  {
    kind: 'personal',
    title: 'ResearchLens',
    description: 'Open the ResearchLens demo',
    org: 'Personal project',
    link: 'https://research-lens-flame.vercel.app/',
    points: [
      'Built a React and FastAPI workspace for comparing PDFs side by side. Each citation opens the original page with the supporting passage highlighted.',
      'Added OCR for scanned English pages and combined BM25 keyword search with Gemini embeddings stored in Qdrant.',
      'Evaluated retrieval on 12 held-out questions. Hybrid search returned 9 of 11 labelled pages in the top five results, compared with 8 for keyword search alone.',
    ],
  },
  {
    kind: 'personal',
    title: 'Multi-Agent Research Assistant',
    org: 'Personal project',
    link: 'https://multi-agent-research-assistant.omnagpure111.workers.dev/',
    points: [
      'Built a LangGraph pipeline of Planner, Researcher, Writer and Critic agents that produces research reports with a source citation on every claim.',
      'Streamed live agent progress from FastAPI to a Next.js frontend with Server-Sent Events; deployed on Render and Cloudflare.',
      'Wrote 69 offline tests using a fake LLM and fake web search.',
    ],
  },
  {
    kind: 'personal',
    title: 'Prompt-Injection Detector',
    org: 'Personal project',
    link: 'https://huggingface.co/omnagpure/prompt-injection-detector',
    points: [
      'Fine-tuned multilingual DistilBERT to flag prompt-injection attacks: 0.957 test F1 vs 0.868 for a TF-IDF baseline, with zero false alarms at ~18 ms per prompt on CPU.',
      'Ran controlled retraining experiments against a pre-set release rule, and published the model on Hugging Face with a Gradio demo.',
    ],
  },
  {
    kind: 'personal',
    title: 'ERP/CRM Data Warehouse',
    org: 'Personal project',
    points: [
      'Built a SQL Server warehouse on Medallion (Bronze/Silver/Gold) architecture from ERP and CRM CSV sources.',
      'Modelled a star schema of fact and dimension tables and wrote T-SQL analytics on customers, products and sales.',
    ],
  },
  {
    kind: 'personal',
    title: 'Zombified',
    description: 'A story community site',
    org: 'Personal project',
    points: [
      'Built and launched a community platform for writing and sharing stories with Next.js, Tailwind CSS and Supabase, deployed on Cloudflare Workers.',
    ],
  },
  {
    kind: 'freelance',
    title: 'ServiceGuru Solutions',
    description: 'Client website',
    org: 'ServiceGuru Solutions',
    link: 'https://www.servicegurusolutions.com',
    points: [
      'Built a responsive client website with service pages and an online booking form that works on phones, tablets and desktops.',
      'Hosted and published the site on Hostinger with a live domain.',
    ],
  },
]
