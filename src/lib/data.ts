export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string[];
  tech: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  accent: string;
  period: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tech: string[];
  accent: string;
}

export interface Achievement {
  title: string;
  detail: string;
}

export const projects: Project[] = [
  {
    slug: "rag-verification",
    title: "Quantifying the Agentic Tax",
    tagline: "Adaptive verification controller · Phase III",
    description: "Built and evaluated a local risk gate for RAG drafts, cutting HotpotQA token use by 39.9% versus full Agentic RAG with no statistically significant quality difference.",
    longDescription: [
      "Phase II showed that the Judge rejected only 10.4% of initial HotpotQA drafts and 7.8% of Natural Questions drafts, motivating a way to avoid paying for verification on every query.",
      "I built System E, a 13-feature logistic-regression gate in the LangGraph workflow. It predicts whether the Judge would reject a draft, runs locally in 1.04 ms with zero LLM tokens, and sends higher-risk drafts into the Judge–Rewriter repair loop.",
      "On HotpotQA, the balanced preset escalated 28.4% of queries and retained statistically indistinguishable quality from full Agentic RAG while reducing tokens by 39.9% and latency by 55.2%. A 50-answer human audit found 88.0% binary agreement with Ragas, and a 200-question held-out evaluation showed similar token savings.",
      "The two-action gate is less suited to single-hop Natural Questions, where a rewrite-only option could be cheaper than full verification. A three-action controller is the next planned phase.",
    ],
    tech: ["Python", "LangGraph", "scikit-learn", "Logistic regression", "Gemini API", "FAISS", "BGE embeddings", "Ragas", "HotpotQA", "Natural Questions"],
    highlights: [
      "13-feature local gate · 1.04 ms CPU inference · zero LLM tokens",
      "Out-of-fold ROC-AUC 0.7152 · ECE 0.048 · Brier score 0.089",
      "HotpotQA balanced preset: 39.9% fewer tokens and 55.2% lower latency vs. full Agentic RAG",
      "50-answer human audit: 88.0% agreement · Cohen's κ 0.74",
      "200-question held-out evaluation confirmed token savings",
      "Phase IV: add a rewrite-only action for single-hop questions",
    ],
    accent: "129, 140, 248",
    period: "M.Tech thesis · Phase III",
  },
  {
    slug: "ascend",
    title: "Ascend",
    tagline: "Event-driven gamified habit & quest platform",
    description: "An Android habit RPG with a Go backend, scheduled quests, Redis event streams, and personalized Phi-3 quests.",
    longDescription: [
      "Ascend turns habit tracking into an RPG, with quests across Tech, Mental, Physical, and Financial progression categories.",
      "The Android client uses Kotlin and Jetpack Compose. A Go backend deployed on AWS EC2 works with PostgreSQL 16 and Redis Streams and Pub/Sub for asynchronous quest processing.",
      "A fine-tuned Phi-3 Mini model, trained with QLoRA and hosted on Hugging Face, generates quests from user preferences. A scheduled quest engine applies rewards and penalties and tracks completions.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Go", "PostgreSQL 16", "Redis Streams", "QLoRA", "AWS EC2", "Docker"],
    highlights: [
      "Quest categories for Tech, Mental, Physical, and Financial goals",
      "Scheduled rewards, penalties, and completion tracking",
      "Redis Streams for asynchronous event processing",
      "Personalized quests from a QLoRA fine-tuned Phi-3 Mini model",
      "Go backend deployed on AWS EC2",
    ],
    githubUrl: "https://github.com/rajvirsingh2/ascend",
    accent: "59, 130, 246",
    period: "May 2026 — July 2026",
  },
  {
    slug: "twaran-app",
    title: "Twaran App",
    tagline: "Android app for ABV-IIITM's national sports festival",
    description: "Led a four-person team to build and ship Twaran-25, with live schedules, leaderboards, and campus navigation.",
    longDescription: [
      "I led a four-person team to build and ship the official Android app for Twaran-25, ABV-IIITM's national sports festival.",
      "The app brought live schedules, real-time leaderboards, and campus navigation together in Kotlin and Jetpack Compose.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Android SDK"],
    highlights: [
      "Led a four-person team",
      "Live sports schedules",
      "Real-time leaderboards",
      "Campus navigation",
    ],
    githubUrl: "https://github.com/rajvirsingh2/Twaran-25",
    accent: "139, 92, 246",
    period: "Jan – Mar 2025",
  },
  {
    slug: "deepfake-detection",
    title: "Deepfake Detection Research",
    tagline: "Continual learning for evolving deepfake domains",
    description: "A five-block residual CNN trained on 190,335 images, evaluated with continual-learning methods to limit forgetting.",
    longDescription: [
      "I designed EnhancedDeepfakeCNN, a five-block residual CNN trained on 190,335 images. It reached 93.48% validation accuracy, a 95.2% F1 score, and 0.9857 AUC.",
      "Using Avalanche for continual learning, I tested how the model handled evolving deepfake domains. Accuracy degradation stayed below 1.5%, compared with 10–15% for non-continual baselines.",
      "I benchmarked A-GEM, EWC, adversarial FGSM replay, and DER++. A-GEM achieved 88.81% test accuracy and 0.96 ROC-AUC, ahead of EWC at 82.84% and DER++ at 67.79%.",
    ],
    tech: ["Python", "PyTorch", "Avalanche", "A-GEM", "EWC", "FGSM Replay", "DER++"],
    highlights: [
      "93.48% validation accuracy · 95.2% F1 · 0.9857 AUC",
      "Below 1.5% accuracy degradation across domains",
      "A-GEM: 88.81% test accuracy and 0.96 ROC-AUC",
      "190,335 training images",
      "Benchmarked four continual-learning strategies",
    ],
    liveUrl: "https://drive.google.com/file/d/1x_L1Ws8w4lWdpKbnirJz06-dB_-NoAlY/view?usp=sharing",
    accent: "16, 185, 129",
    period: "May – Aug 2025",
  },
  {
    slug: "kotlin-cli",
    title: "Kotlin CLI Toolkit",
    tagline: "Containerized polyglot developer toolkit",
    description: "An eight-module Kotlin CLI for running code, making HTTP requests, checking ports, and everyday file utilities.",
    longDescription: [
      "I built an eight-module command-line toolkit in Kotlin with Clikt, covering a Kotlin/Java/Go/C++ code runner, an HTTP client, a TCP port scanner, checksum and file-tree utilities, a JWT decoder, and a Gemini-powered terminal assistant.",
      "The Docker image, rajvir31/kotlin-cli:1.1.0, includes persistent volumes for key-value and to-do state, plus bind mounts for working with local project files.",
    ],
    tech: ["Kotlin", "Clikt", "Docker", "Gradle", "Gemini API", "REST APIs", "Linux scripting"],
    highlights: [
      "Eight independent CLI modules",
      "Code runner for Kotlin, Java, Go, and C++",
      "HTTP client and TCP port scanner",
      "JWT decoder, checksums, and file-tree utilities",
      "Published Docker image with persistent local state",
    ],
    githubUrl: "https://github.com/rajvirsingh2/Kotlin-CLI",
    liveUrl: "https://hub.docker.com/r/rajvir31/kotlin-cli",
    accent: "234, 179, 8",
    period: "July 2025",
  },
];

export const experiences: Experience[] = [
  {
    role: "Software Development Intern",
    company: "ACASS (Remote)",
    period: "Oct 2025 — Dec 2025",
    bullets: [
      "Built an aircraft charter booking flow and a real-time 1:1 client–sales messaging and voice-calling module for Android.",
      "Managed async event streams, call-state transitions, and REST sync with RxJava, Coroutines, and Retrofit, keeping UI state separate from network lifecycles.",
      "Used JUnit and Mockito in a TDD workflow to test presentation and data layers and catch state regressions before staging.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "MVP", "RxJava", "Coroutines", "Retrofit", "JUnit", "Mockito"],
    accent: "59, 130, 246",
  },
  {
    role: "Deep Learning Research Intern",
    company: "ABV-IIITM · Dr. Sunil Kumar",
    period: "May 2025 — Aug 2025",
    bullets: [
      "Designed EnhancedDeepfakeCNN, a five-block residual PyTorch model trained on 190,335 images, reaching 93.48% validation accuracy, 95.2% F1, and 0.9857 AUC.",
      "Applied Avalanche continual learning to evolving deepfake domains, keeping accuracy degradation below 1.5% versus 10–15% for non-continual baselines.",
      "Benchmarked A-GEM, EWC, adversarial FGSM replay, and DER++; A-GEM reached 88.81% test accuracy and 0.96 ROC-AUC.",
    ],
    tech: ["Python", "PyTorch", "Avalanche", "A-GEM", "EWC", "FGSM Replay", "DER++"],
    accent: "16, 185, 129",
  },
  {
    role: "Android Team Lead · Twaran-25",
    company: "ABV-IIITM",
    period: "Jan 2025 — Mar 2025",
    bullets: [
      "Led a four-person team to build and ship the official Android app for ABV-IIITM’s national sports festival.",
      "Delivered live schedules, real-time leaderboards, and campus navigation in Kotlin and Jetpack Compose.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Android SDK"],
    accent: "139, 92, 246",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Goldman Sachs India Hackathon",
    detail: "All India Rank 72 among thousands of engineering participants nationwide.",
  },
  {
    title: "Amazon ML Summer School",
    detail: "Selected in both 2025 and 2026, among the top 3,000 of 100,000+ applicants.",
  },
  {
    title: "Volunteer educator",
    detail: "Volunteered with a community NGO to teach foundational subjects to underprivileged children.",
  },
];

export const skills = [
  { name: "Kotlin", category: "languages" },
  { name: "Go", category: "languages" },
  { name: "Python", category: "languages" },
  { name: "C++", category: "languages" },
  { name: "Java", category: "languages" },
  { name: "SQL", category: "languages" },
  { name: "Android SDK", category: "mobile" },
  { name: "Jetpack Compose", category: "mobile" },
  { name: "Coroutines & Flows", category: "mobile" },
  { name: "RxJava", category: "mobile" },
  { name: "Retrofit", category: "mobile" },
  { name: "Room & WorkManager", category: "mobile" },
  { name: "Dagger / Hilt", category: "mobile" },
  { name: "MVVM / MVI / MVP", category: "mobile" },
  { name: "Go · Chi · concurrency", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Redis Streams & Pub/Sub", category: "backend" },
  { name: "WebSockets (RFC 6455)", category: "backend" },
  { name: "Prometheus", category: "backend" },
  { name: "Nginx", category: "backend" },
  { name: "PyTorch", category: "ml" },
  { name: "LangGraph · FAISS · bge-large", category: "ml" },
  { name: "Gemini API", category: "ml" },
  { name: "Avalanche", category: "ml" },
  { name: "LoRA / QLoRA / GGUF", category: "ml" },
  { name: "TDD · JUnit · Mockito", category: "testing" },
  { name: "Clean Architecture", category: "testing" },
  { name: "Docker", category: "devops" },
  { name: "AWS EC2", category: "devops" },
  { name: "GitHub Actions", category: "devops" },
  { name: "Linux", category: "devops" },
  { name: "Git & GitHub", category: "tools" },
] as const;
