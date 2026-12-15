export const PORTFOLIO_DATA = {
  profile: {
    name: 'Muhammad Aman Majeed',
    shortName: 'Aman Majeed',
    role: 'AI Automation & Machine Learning Developer',
    rotatingTaglines: [
      'I build AI automation workflows',
      'I engineer local RAG & LLM pipelines',
      'I train practical ML systems',
      'I build Python & Flask web apps',
    ],
    bio: 'Computer Science graduate and AI developer who automates real workflows using n8n, Python, and LLM agents, backed by solid Machine Learning and RAG fundamentals. Certified by Stanford University & DeepLearning.AI.',
    location: 'Lahore, Punjab, Pakistan',
    email: 'iamamanmajeed@gmail.com',
    phone: '+92-309-7013968',
    avatarUrl: 'https://github.com/MuhammadAmanMajeed.png',
    initials: 'MA',
    availabilityTitle: 'Open to Opportunities',
    availabilityText:
      'Open to Trainee & Entry-Level roles in AI Automation, Machine Learning, Python Development, and Data Science.',
    socials: {
      github: 'https://github.com/MuhammadAmanMajeed',
      linkedin: 'https://www.linkedin.com/in/iamanmajeed',
    },
  },

  projectCategories: ['All', 'AI Automation', 'LLMs & RAG', 'Machine Learning'],

  projects: [
    {
      id: 'careersync-ai',
      title: 'CareerSync AI: Automated LinkedIn Job Matcher',
      category: 'AI Automation',
      status: 'Live',
      period: '2026',
      summary:
        'End-to-end n8n workflow aggregating live LinkedIn & RemoteOK postings via RSS, scoring candidate resume match with Groq (LLaMA) & Gemini AI Agents, and storing high-match jobs in MongoDB Atlas.',
      highlights: [
        'Designed an end-to-end n8n workflow aggregating live job postings from LinkedIn and RemoteOK via RSS feeds on a scheduled trigger, removing manual job searching.',
        'Built an AI Agent node using Groq (LLaMA) and Google Gemini chat models to compare each listing against a candidate resume, generating a structured match score and rationale.',
        'Implemented deduplication logic, normalized AI output into structured fields, and stored results in MongoDB Atlas for tracking and analysis.',
        'Added a conditional filter that automatically flags high-match jobs (85%+ compatibility) for priority review.',
      ],
      tech: ['n8n', 'Groq (LLaMA)', 'Google Gemini', 'MongoDB Atlas', 'AI Agents', 'RSS / Webhooks'],
      codeUrl: 'https://github.com/MuhammadAmanMajeed',
      demoUrl: '',
    },
    {
      id: 'blazedocs-ai',
      title: 'BlazeDocs AI: Document Summarizer & RAG Q&A Bot',
      category: 'LLMs & RAG',
      status: 'Live',
      period: '2026',
      summary:
        'Fully local Streamlit RAG application extracting PDF text with PyMuPDF, embedding via BGE base model, and running Llama 3.2 offline through Ollama with source-cited answers.',
      highlights: [
        'Built a Streamlit app that extracts text from uploaded PDFs using PyMuPDF, splits it into chunks, and answers natural-language questions through a fully local RAG pipeline.',
        'Generated embeddings with the BGE base model and retrieved the most relevant chunks via cosine similarity before passing them as context to the LLM.',
        'Ran Llama 3.2 locally through Ollama for offline summarization and Q&A, removing dependency on external LLM APIs.',
        'Displayed answers alongside their supporting source chunks for transparent, traceable responses.',
      ],
      tech: ['Python', 'Streamlit', 'Ollama (Llama 3.2)', 'PyMuPDF', 'BGE Embeddings', 'Cosine Similarity'],
      codeUrl: 'https://github.com/MuhammadAmanMajeed',
      demoUrl: '',
    },
    {
      id: 'flocksense-ai',
      title: 'FlockSense AI: Poultry Analytics Platform',
      category: 'Machine Learning',
      status: 'Final Year Project',
      period: '2025 – 2026',
      summary:
        'End-to-end AI web platform for poultry farm management featuring a multivariate ML prediction engine (R² = 0.91, <12 ms inference), 10+ RESTful Flask APIs, disease diagnosis, and a feed optimizer.',
      highlights: [
        'Trained a multivariate regression model on 2,000+ synthetic data points (R² = 0.91, MAE = 0.024, inference latency under 12 ms) with a custom Environmental Stress Index feature.',
        'Built a RESTful Flask API with 10+ endpoints, SQLite transactional logging, automated anomaly detection, and an AI disease diagnosis module covering 8 poultry diseases with a Chart.js dashboard.',
        'Implemented a feed optimizer using gradient search over 17 feed quantities, generating economic projections (monthly revenue, ROI, break-even) and threshold-based alerts.',
      ],
      tech: ['Python', 'Flask', 'scikit-learn', 'SQLite', 'Chart.js', 'REST APIs'],
      codeUrl: 'https://github.com/MuhammadAmanMajeed',
      demoUrl: '',
    },
  ],

  skillGroups: [
    {
      title: 'AI Automation',
      icon: 'Workflow',
      skills: [
        'n8n',
        'AI Agents',
        'Workflow Automation',
        'Prompt Engineering',
        'REST APIs',
        'Webhooks',
        'RSS / API Integration',
      ],
    },
    {
      title: 'LLMs & RAG',
      icon: 'Bot',
      skills: [
        'LangChain',
        'Ollama (Llama 3.2 / 3.3)',
        'Groq',
        'Google Gemini',
        'OpenAI',
        'HuggingFace Transformers',
        'BGE & Sentence-Transformers',
        'FAISS',
        'ChromaDB',
      ],
    },
    {
      title: 'Machine Learning & Data',
      icon: 'BrainCircuit',
      skills: [
        'Python',
        'scikit-learn',
        'Pandas',
        'NumPy',
        'Feature Engineering',
        'EDA',
        'Time Series (Prophet)',
        'Model Evaluation',
      ],
    },
    {
      title: 'Backend & Databases',
      icon: 'Database',
      skills: [
        'Flask',
        'Streamlit',
        'SQL',
        'SQLite',
        'MongoDB Atlas',
        'Query Optimization',
        'Git / GitHub',
      ],
    },
  ],

  experience: [
    {
      role: 'IT Assistant (Service Desk)',
      company: 'PPGL (via HRSG Outsourcing)',
      location: 'Lahore, Pakistan',
      period: '2026 – Present',
      bullets: [
        'Deliver on-site IT service desk support, handling incident triage, ticket resolution, and end-user troubleshooting.',
        'Diagnose hardware, software, and workplace connectivity issues to keep daily operations running smoothly.',
        'Assist with workstation setup, access administration, and IT documentation.',
      ],
    },
    {
      role: 'AI & Digital Associate Intern',
      company: 'Lucky Core Industries (LCI)',
      location: '6-Week Internship',
      period: 'Jul 2025 – Aug 2025',
      bullets: [
        'Built an AI-powered Cold Email Generator in Python using NLP text generation to automate and personalize B2B outreach at scale.',
        'Executed the complete ML pipeline: data collection, preprocessing (missing values, encoding, normalization), model training, evaluation (R², RMSE), and optimization using Pandas, scikit-learn, and NumPy.',
        'Worked on regression, time series forecasting (Prophet), and house price prediction using Linear Regression, Random Forest, and Gradient Boosting.',
        'Presented model results to non-technical stakeholders, translating ML outputs into actionable business recommendations.',
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of Agriculture, Faisalabad, Pakistan',
      period: '2022 – 2026',
      detail: 'CGPA: 3.02 / 4.0 · Final Year Project: FlockSense AI (Poultry Analytics Platform)',
      link: 'https://github.com/MuhammadAmanMajeed',
      linkLabel: 'View GitHub Profile',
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
      summary:
        'Covered Supervised Learning (Regression, Classification), Neural Networks & Decision Trees, Unsupervised Learning, Recommender Systems, and Reinforcement Learning.',
    },
    {
      title: 'Trustworthy Generative AI',
      issuer: 'Vanderbilt University & Coursera',
      summary:
        'Focused on responsible LLM deployment, reliability, prompt safety, and mitigating hallucinations in generative AI systems.',
    },
    {
      title: 'Visualizing Data with Microsoft Excel',
      issuer: 'UniAthena',
      summary:
        'Practical data visualization, analytical charts, and business reporting techniques.',
    },
  ],

  posts: [
    {
      id: 'careersync-n8n-agents',
      tag: 'AI Automation',
      title: 'Building CareerSync AI: Automated Job Matching with n8n, Groq & Gemini',
      excerpt:
        'How I designed a scheduled n8n agent workflow that pulls live RSS job feeds, evaluates resume fit with LLMs, deduplicates listings, and flags 85%+ matches in MongoDB Atlas.',
      date: '2026',
      readTime: '4 min read',
      content: [
        'Manually checking multiple job boards every day is repetitive and error-prone. To solve this, I built CareerSync AI — an autonomous workflow powered by n8n that monitors LinkedIn and RemoteOK RSS feeds on a schedule.',
        'Each newly fetched posting is passed into an AI Agent node backed by Groq (LLaMA) and Google Gemini chat models. The agent compares the job description directly against my resume, returning a structured compatibility score and clear rationale.',
        'To prevent duplicate notifications and keep history searchable, the workflow normalizes the JSON output, deduplicates entries, and stores them in MongoDB Atlas — highlighting postings scoring 85% or above for immediate review.',
      ],
    },
    {
      id: 'blazedocs-local-rag',
      tag: 'LLMs & RAG',
      title: '100% Offline RAG: Running Llama 3.2 & BGE Embeddings Locally with Ollama',
      excerpt:
        'A practical walkthrough of BlazeDocs AI — extracting PDFs with PyMuPDF, computing cosine similarity over BGE embeddings, and generating source-cited answers with zero external API calls.',
      date: '2026',
      readTime: '5 min read',
      content: [
        'Many document workflows involve sensitive PDFs that teams cannot send to cloud LLM APIs. BlazeDocs AI demonstrates how far a completely local Retrieval-Augmented Generation (RAG) stack can go.',
        'Using PyMuPDF inside a Streamlit interface, uploaded documents are parsed and split into overlapping semantic chunks. Each chunk is embedded locally with the BGE base model.',
        'When a user asks a question, cosine similarity retrieves the top supporting chunks, which are injected into a local Llama 3.2 prompt via Ollama. Every response is rendered alongside its exact source chunks so users can verify every claim.',
      ],
    },
    {
      id: 'flocksense-fyp-ml',
      tag: 'Machine Learning',
      title: 'FlockSense AI: Engineering a Real-Time Poultry Analytics Platform',
      excerpt:
        'Behind my BS Computer Science Final Year Project at UAF — combining a <12 ms ML regression engine (R² = 0.91), Flask REST APIs, disease diagnosis, and a gradient-search feed optimizer.',
      date: '2026',
      readTime: '5 min read',
      content: [
        'Developed as my BS Computer Science Final Year Project at the University of Agriculture, Faisalabad, FlockSense AI brings predictive analytics and automated monitoring to poultry farm management.',
        'On the modeling side, I engineered an Environmental Stress Index feature and trained a multivariate regression model across 2,000+ data points, achieving R² = 0.91 and MAE = 0.024 with sub-12 ms inference latency.',
        'The backend exposes 10+ RESTful Flask endpoints backed by SQLite logging, an AI disease diagnosis module covering 8 poultry conditions, a Chart.js monitoring dashboard, and a gradient-search feed optimizer projecting monthly revenue, ROI, and break-even points.',
      ],
    },
  ],
};

