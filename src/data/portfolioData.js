export const PORTFOLIO_DATA = {
  profile: {
    name: 'Muhammad Aman Majeed',
    shortName: 'Aman Majeed',
    role: 'AI Automation & ML Engineer (Entry-Level)',
    rotatingTaglines: [
      'I build AI automation that eliminates manual work',
      'I engineer private, offline RAG & LLM systems',
      'I ship ML prediction APIs with sub-12 ms inference',
      'I turn repetitive workflows into reliable pipelines',
    ],
    bio: 'Computer Science graduate (UAF) who builds end-to-end AI automation with n8n, Python, and local LLM/RAG pipelines—focused on measurable speed, privacy, and reliability. Certified by Stanford University & DeepLearning.AI.',
    location: 'Lahore, Punjab, Pakistan',
    email: 'iamamanmajeed@gmail.com',
    // Kept out of the public Contact section for privacy; shown only in the printable Resume view
    resumePhone: '+92-309-7013968',
    avatarUrl: 'https://github.com/MuhammadAmanMajeed.png',
    initials: 'MA',
    availabilityTitle: 'Target Role: AI Automation / ML Engineer (Entry-Level)',
    availabilityText:
      'Seeking an Entry-Level AI Automation, Machine Learning, or Python Engineering role where I can ship reliable workflows and predictive systems.',
    socials: {
      github: 'https://github.com/MuhammadAmanMajeed',
      linkedin: 'https://www.linkedin.com/in/iamanmajeed',
    },
  },

  projectCategories: ['All', 'AI Automation', 'LLMs & RAG', 'Machine Learning'],

  projects: [
    {
      id: 'flocksense-ai',
      title: 'FlockSense AI: Poultry Analytics Platform',
      category: 'Machine Learning',
      status: 'Live Demo',
      period: '2025 – 2026 · Final Year Project',
      summary:
        'End-to-end AI web platform combining a multivariate ML engine (R² = 0.91, MAE = 0.024, <12 ms inference), 10+ RESTful Flask endpoints, 8-disease diagnosis, and a gradient-search feed optimizer.',
      metrics: [
        { label: 'Model Accuracy', value: 'R² = 0.91' },
        { label: 'Prediction Error', value: 'MAE = 0.024' },
        { label: 'Inference Latency', value: '< 12 ms' },
        { label: 'Dataset & APIs', value: '2,000+ pts · 10+ endpoints' },
      ],
      architecture: [
        'Farm Sensor / Input Form',
        'Flask REST API (10+ endpoints)',
        'Multivariate Regression + 8-Disease Classifier',
        'Gradient-Search Optimizer (17 feed levels)',
        'SQLite Logs & Chart.js Dashboard',
      ],
      highlights: [
        'Trained a multivariate regression model on 2,000+ synthetic data points (R² = 0.91, MAE = 0.024, inference latency under 12 ms on CPU) with a custom Environmental Stress Index feature.',
        'Built a RESTful Flask API with 10+ endpoints, SQLite transactional logging, automated anomaly detection, and an AI disease diagnosis module covering 8 poultry diseases with a Chart.js dashboard.',
        'Implemented a feed optimizer using gradient search over 17 feed quantities, generating economic projections (monthly revenue, ROI, break-even) and threshold-based alerts.',
      ],
      tradeoffs:
        'Trained on calibrated synthetic environmental curves because commercial farm telemetry was unavailable; designed modular preprocessing so real sensor streams can replace synthetic inputs cleanly.',
      tech: ['Python', 'Flask', 'scikit-learn', 'SQLite', 'Chart.js', 'REST APIs'],
      codeUrl: 'https://github.com/MuhammadAmanMajeed/PoultryPredict-AI',
      demoUrl: 'https://poultry-predict-ai.vercel.app/',
    },
    {
      id: 'careersync-ai',
      title: 'CareerSync AI: Automated LinkedIn Job Matcher',
      category: 'AI Automation',
      status: 'Workflow + Code',
      period: '2026',
      summary:
        'Scheduled n8n automation aggregating live LinkedIn & RemoteOK RSS feeds, scoring resume compatibility with Groq (LLaMA) & Gemini AI Agents, deduplicating, and flagging 85%+ matches in MongoDB Atlas.',
      metrics: [
        { label: 'Priority Threshold', value: '85%+ match' },
        { label: 'Feed Sources', value: 'LinkedIn + RemoteOK' },
        { label: 'Storage', value: 'MongoDB Atlas (deduped)' },
        { label: 'Manual Searching', value: 'Automated trigger' },
      ],
      architecture: [
        'n8n Scheduled Trigger',
        'LinkedIn & RemoteOK RSS Feeds',
        'Deduplication Filter',
        'AI Agent (Groq LLaMA + Gemini) vs. Resume',
        '85%+ Priority Filter → MongoDB Atlas',
      ],
      highlights: [
        'Designed an end-to-end n8n workflow aggregating live job postings from LinkedIn and RemoteOK via RSS feeds on a scheduled trigger, eliminating manual daily job board checks.',
        'Built an AI Agent node using Groq (LLaMA) and Google Gemini chat models to compare each listing against a candidate resume, outputting a structured match score and rationale.',
        'Implemented deduplication logic, normalized LLM outputs into structured JSON fields, and stored results in MongoDB Atlas for tracking and analysis.',
        'Added a conditional filter that automatically flags high-match jobs (85%+ compatibility) for priority review.',
      ],
      tradeoffs:
        'Used strict JSON normalization and URL/title deduplication after early LLM outputs varied in schema formatting and RSS feeds repeated listings across runs.',
      tech: ['n8n', 'Groq (LLaMA)', 'Google Gemini', 'MongoDB Atlas', 'REST / RSS', 'AI Agents'],
      codeUrl: 'https://github.com/MuhammadAmanMajeed',
      demoUrl: '',
    },
    {
      id: 'blazedocs-ai',
      title: 'BlazeDocs AI: Offline Document Summarizer & RAG Bot',
      category: 'LLMs & RAG',
      status: 'Local App',
      period: '2026',
      summary:
        '100% offline Streamlit RAG pipeline extracting PDF text via PyMuPDF, indexing chunks with BGE embeddings + cosine similarity, and running Llama 3.2 locally via Ollama with source-cited answers.',
      metrics: [
        { label: 'External API Cost', value: '$0 (100% offline)' },
        { label: 'Local Model', value: 'Llama 3.2 (Ollama)' },
        { label: 'Embeddings', value: 'BGE Base + Cosine' },
        { label: 'Traceability', value: 'Source chunks cited' },
      ],
      architecture: [
        'PDF Upload (Streamlit)',
        'PyMuPDF Text Extraction & Chunking',
        'BGE Base Local Embeddings',
        'Cosine Similarity Top-K Retrieval',
        'Ollama Llama 3.2 → Answer + Source Chunks',
      ],
      highlights: [
        'Built a Streamlit application that extracts text from uploaded PDFs using PyMuPDF, splits documents into semantic chunks, and answers natural-language questions through a fully local RAG pipeline.',
        'Generated embeddings locally with the BGE base model and retrieved the top supporting chunks via cosine similarity before passing context to the LLM.',
        'Executed Llama 3.2 locally through Ollama for offline summarization and Q&A, removing external API dependencies and keeping sensitive documents private.',
        'Displayed every answer alongside its exact retrieved source chunks for transparent, verifiable responses.',
      ],
      tradeoffs:
        'Surfacing exact source chunks alongside answers prevents silent hallucinations, while smaller local models trade raw speed on CPU for zero-cost privacy.',
      tech: ['Python', 'Streamlit', 'Ollama (Llama 3.2)', 'PyMuPDF', 'BGE Embeddings', 'Cosine Similarity'],
      codeUrl: 'https://github.com/MuhammadAmanMajeed',
      demoUrl: '',
    },
  ],

  skillTiers: [
    {
      tier: 'Strong',
      subtitle: 'Built & shipped multiple projects with these',
      icon: 'Rocket',
      skills: ['Python', 'n8n Workflow Automation', 'Flask & REST APIs', 'scikit-learn', 'Pandas & NumPy'],
    },
    {
      tier: 'Working',
      subtitle: 'Applied in projects & industry internship',
      icon: 'Wrench',
      skills: [
        'Ollama (Llama 3.2)',
        'Groq & Google Gemini',
        'PyMuPDF & BGE Embeddings',
        'Streamlit',
        'MongoDB Atlas',
        'SQLite & SQL',
        'Prophet (Time Series)',
        'Git & GitHub',
      ],
    },
    {
      tier: 'Learning',
      subtitle: 'Actively building & sharpening next',
      icon: 'Sparkles',
      skills: ['RAG Evaluation (RAGAS)', 'Docker & FastAPI Deployment', 'MCP Servers & Multi-Agent Flows'],
    },
  ],

  experience: [
    {
      role: 'IT Assistant (Service Desk)',
      company: 'PPGL (via HRSG Outsourcing)',
      location: 'Lahore, Pakistan',
      period: '2026 – Present',
      bullets: [
        'Structured Troubleshooting & Triage: Diagnose hardware, software, and network incidents systematically to restore user productivity quickly.',
        'Technical Documentation & SOPs: Document recurring issues, resolution steps, and workstation setups so repeat tickets are resolved faster.',
        'Stakeholder Communication: Translate technical fixes into clear, actionable guidance for non-technical staff across departments.',
      ],
    },
    {
      role: 'AI & Digital Associate Intern',
      company: 'Lucky Core Industries (LCI)',
      location: '6-Week Internship',
      period: 'Jul 2025 – Aug 2025',
      bullets: [
        'Built an AI-powered Cold Email Generator in Python using NLP text generation to automate and personalize B2B outreach drafts.',
        'Executed the full ML pipeline: missing-value handling, encoding, normalization, model training, and evaluation (R², RMSE) with Pandas, scikit-learn, and NumPy.',
        'Built regression, time-series forecasting (Prophet), and house price prediction models comparing Linear Regression, Random Forest, and Gradient Boosting.',
        'Presented model benchmarks and trade-offs to non-technical stakeholders, turning ML outputs into business recommendations.',
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Agriculture, Faisalabad, Pakistan',
      period: '2022 – 2026',
      detail: 'CGPA: 3.02 / 4.0 · Final Year Project: FlockSense AI (Poultry Analytics Platform)',
      link: 'https://github.com/MuhammadAmanMajeed/PoultryPredict-AI',
      linkLabel: 'View FYP Repository',
    },
    {
      degree: 'F.Sc Pre-Engineering',
      institution: 'BISE Faisalabad, Pakistan',
      period: '2020 – 2022',
      detail: 'Higher Secondary School Certificate in Mathematics, Physics, and Chemistry.',
      link: '',
      linkLabel: '',
    },
  ],

  certifications: [
    {
      title: 'Machine Learning Specialization',
      issuer: 'Stanford University & DeepLearning.AI (Coursera)',
      badge: 'Primary Credential',
      summary:
        '3-course specialization by Andrew Ng covering Supervised Learning (Regression, Classification), Neural Networks & Decision Trees, Unsupervised Learning, Recommender Systems, and Reinforcement Learning.',
    },
    {
      title: 'Trustworthy Generative AI',
      issuer: 'Vanderbilt University & Coursera',
      badge: 'LLM Safety & Reliability',
      summary:
        'Focused on reliable LLM system design, prompt safety, grounding responses, and mitigating hallucinations in generative AI workflows.',
    },
  ],

  posts: [
    {
      id: 'careersync-n8n-agents',
      tag: 'AI Automation',
      title: 'Building CareerSync AI: Automated Job Matching with n8n, Groq & Gemini',
      excerpt:
        'How I automated daily RSS job aggregation, resume scoring, deduplication, and 85%+ match filtering—and fixed flaky LLM JSON outputs along the way.',
      date: '2026',
      readTime: '4 min read',
      repoUrl: 'https://github.com/MuhammadAmanMajeed',
      architecture: [
        'n8n Schedule',
        'LinkedIn + RemoteOK RSS',
        'Deduplication',
        'Groq LLaMA + Gemini Agent',
        'MongoDB Atlas (85%+ Flag)',
      ],
      content: [
        'Manually scanning LinkedIn and remote job boards every morning wastes time and makes it easy to miss high-fit openings. I built CareerSync AI with n8n to run that triage automatically on a schedule.',
        'Each new RSS posting is evaluated by an AI Agent node using Groq (LLaMA) and Google Gemini against my resume, returning a compatibility score and short rationale before saving normalized records to MongoDB Atlas.',
      ],
      lessonsLearned:
        'Early runs produced duplicate entries from overlapping RSS feeds and inconsistent JSON keys from the LLM. Adding URL-based deduplication and strict schema normalization made the MongoDB pipeline reliable.',
    },
    {
      id: 'blazedocs-local-rag',
      tag: 'LLMs & RAG',
      title: '100% Offline RAG: Running Llama 3.2 & BGE Embeddings Locally with Ollama',
      excerpt:
        'Extracting PDFs with PyMuPDF, ranking chunks via BGE cosine similarity, and forcing source-chunk citations to keep local Q&A verifiable.',
      date: '2026',
      readTime: '5 min read',
      repoUrl: 'https://github.com/MuhammadAmanMajeed',
      architecture: [
        'PDF Upload',
        'PyMuPDF Chunker',
        'BGE Base Embeddings',
        'Cosine Similarity',
        'Ollama Llama 3.2 + Citations',
      ],
      content: [
        'When documents contain private or internal information, sending raw text to external APIs is often a non-starter. BlazeDocs AI runs the entire RAG pipeline locally using Streamlit, PyMuPDF, BGE embeddings, and Ollama (Llama 3.2).',
        'Instead of returning an opaque paragraph, the interface displays the exact retrieved PDF chunks beneath every answer so users can verify facts directly.',
      ],
      lessonsLearned:
        'Chunk boundaries easily split tables or mid-paragraph context, and local CPU inference can feel slow on long prompts. Tuning chunk overlap and showing raw source chunks solved trust issues immediately.',
    },
    {
      id: 'flocksense-fyp-ml',
      tag: 'Machine Learning',
      title: 'FlockSense AI: Shipping a <12 ms ML Poultry Analytics Platform',
      excerpt:
        'Engineering an Environmental Stress Index, hitting R² = 0.91 across 2,000+ samples, and wrapping 10+ Flask endpoints around a Chart.js dashboard.',
      date: '2026',
      readTime: '5 min read',
      repoUrl: 'https://github.com/MuhammadAmanMajeed/PoultryPredict-AI',
      architecture: [
        'Environmental Inputs',
        'Flask API (10+ routes)',
        'Regression (R²=0.91, <12ms)',
        'Feed Gradient Search',
        'SQLite + Chart.js UI',
      ],
      content: [
        'For my BS Computer Science Final Year Project at UAF, I built FlockSense AI to combine predictive ML with practical farm economics—covering growth forecasting, 8-disease diagnosis, and gradient-search feed optimization across 17 feed levels.',
        'By keeping the multivariate regression pipeline lightweight in scikit-learn and Flask, API inference stays under 12 ms while logging every transaction in SQLite.',
      ],
      lessonsLearned:
        'Real commercial poultry telemetry is scarce, so we calibrated 2,000+ synthetic data points around domain stress thresholds and isolated the data loader so real IoT sensors can plug in without rewriting the API.',
    },
  ],
};
