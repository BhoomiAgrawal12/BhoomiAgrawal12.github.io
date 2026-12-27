/* ------------------------------------------------------------------
   All site content lives here. Edit this file to update the portfolio.
   Photos: drop files into assets/photos/ with the names used below.
   A missing photo falls back to a styled placeholder automatically.
------------------------------------------------------------------- */
window.SITE = {
  name: "Bhoomi Agrawal",
  email: "bhoomiagrawal1212@gmail.com",
  resume: "assets/Bhoomi_Agrawal_Resume.pdf",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",

  rotating: [
    "voice agents",
    "RAG pipelines",
    "privacy-first ML",
    "multi-agent sims",
    "GNNs for firmware",
    "resilient backends",
  ],

  socials: [
    { label: "GitHub", handle: "@BhoomiAgrawal12", url: "https://github.com/BhoomiAgrawal12" },
    { label: "LinkedIn", handle: "in/bhoomi-agrawal", url: "https://www.linkedin.com/in/bhoomi-agrawal-910708287/" },
    { label: "dev.to", handle: "@bhoomi_agrawal", url: "https://dev.to/bhoomi_agrawal_d99bf7a78e" },
    { label: "X / Twitter", handle: "@Bhoomi_Ag12", url: "https://x.com/Bhoomi_Ag12" },
    { label: "LeetCode", handle: "Bhoomi__Agrawal", url: "https://leetcode.com/u/Bhoomi__Agrawal" },
    { label: "Linktree", handle: "everything else", url: "https://linktr.ee/bhoomiagrawal1212" },
  ],

  skills: [
    "Python", "PyTorch", "LangGraph", "LangChain", "FastAPI", "RAG", "FAISS", "Embeddings",
    "Pipecat", "Voice AI", "GLiNER", "Kubernetes", "Docker", "PostgreSQL", "MongoDB",
    "Pinecone", "Elasticsearch", "TypeScript", "Next.js", "Node.js", "GNNs", "MediaPipe",
  ],

  experience: [
    {
      company: "Vel Labs",
      role: "AI Engineer",
      period: "Aug 2026 — Present",
      current: true,
      points: [
        "Designed a <b>provider failover layer for real-time TTS/STT</b>: extended Pipecat's ServiceSwitcher with circuit breaking, failure detection and mid-turn replay, so a call survives a provider going down.",
        "Built a <b>resumable PII redaction pipeline</b> for <b>465K+ messages</b> and <b>2.8K+ images</b>, with reversible text/image anonymisation, concurrent workers and Kubernetes deployment.",
        "Benchmarked GLiNER against hosted LLMs and reworked the detection engine, taking memory from <b>2.5 GB to near-zero</b>.",
      ],
      metrics: [
        { value: 465, suffix: "K+", label: "messages redacted" },
        { value: 88, suffix: "%", label: "voice cost cut" },
        { value: 2.5, suffix: "GB→0", label: "memory freed", decimals: 1 },
      ],
      tags: ["Pipecat", "Voice AI", "GLiNER", "PII", "Kubernetes"],
    },
    {
      company: "Remotestar",
      role: "Machine Learning Engineer",
      period: "Dec 2025 — Jun 2026",
      points: [
        "Developed a <b>semantic matching model</b> with NLP and embedding similarity: search accuracy up <b>40%</b>, irrelevant results down <b>35%</b>.",
        "Built a <b>natural-language search system</b> combining Elasticsearch with semantic search for complex, multi-filter queries.",
        "Shipped an <b>AI interview anti-cheat system</b> with MediaPipe eye-gaze tracking: flags <b>92%</b> of anomalous sessions with under <b>5%</b> false positives.",
      ],
      metrics: [
        { value: 40, suffix: "%", label: "better search" },
        { value: 92, suffix: "%", label: "anomalies caught" },
        { value: 5, prefix: "<", suffix: "%", label: "false positives" },
      ],
      tags: ["Embeddings", "Elasticsearch", "MediaPipe", "NLP"],
    },
    {
      company: "Lief",
      role: "Software Developer Intern",
      period: "Jun 2025 — Aug 2025",
      points: [
        "Built a <b>two-stage RAG pipeline</b>: FAISS bi-encoder retrieval plus cross-encoder re-ranking took nDCG@5 from <b>0.63 to 0.78</b> on 240 QA pairs.",
        "Shipped a full-stack <b>automated reporting module</b> that removed a manual workflow and saved ops <b>6 hours a week</b>.",
        "Stabilised GraphQL modules and cut response time by <b>30%</b>.",
      ],
      metrics: [
        { value: 0.78, label: "nDCG@5 (from 0.63)", decimals: 2 },
        { value: 6, suffix: "h", label: "saved weekly" },
        { value: 30, suffix: "%", label: "faster GraphQL" },
      ],
      tags: ["RAG", "FAISS", "Cross-encoders", "GraphQL"],
    },
    {
      company: "Immortal Software Solutions",
      role: "Python Developer Intern",
      period: "Feb 2025 — Apr 2025",
      points: [
        "Built a <b>Playwright web-automation and data-collection pipeline</b> with REST APIs and a client analytics dashboard: <b>70%</b> less manual analysis across <b>5+ clients</b> at <b>98%</b> uptime.",
      ],
      metrics: [
        { value: 70, suffix: "%", label: "less manual work" },
        { value: 98, suffix: "%", label: "pipeline uptime" },
      ],
      tags: ["Playwright", "REST", "Dashboards"],
    },
  ],

  /* visual: graph | mask | wave | rain | docs | pulse | chat | wipe | bars */
  projects: [
    {
      name: "Vestigo",
      badge: "SIH 2025 · Winner",
      blurb: "Finds cryptographic algorithms inside stripped, multi-architecture firmware with no source code. Ghidra and QEMU extract control-flow graphs, and a GNN-LSTM classifies them.",
      metric: "89% accuracy",
      tags: ["PyTorch", "GNN", "Ghidra", "QEMU", "LightGBM"],
      url: "https://github.com/pointblank-club/vestigo",
      visual: "graph",
      accent: "lime",
    },
    {
      name: "Dravika",
      badge: "Privacy · Agents",
      blurb: "A privacy-preserving vision agent that lives in your browser: a local eye, a remote brain and an unbreakable filter in between. Sensitive values are destroyed on-device before anything leaves the machine.",
      metric: "on-device redaction",
      tags: ["TypeScript", "On-device vision", "Browser agent"],
      url: "https://github.com/BhoomiAgrawal12/Dravika",
      visual: "mask",
      accent: "violet",
    },
    {
      name: "Dhwani",
      badge: "Signals · DSP",
      blurb: "A blind analyser for off-air HF/VHF/UHF recordings. From raw samples it detects signals, identifies the modulation, undoes scrambling and interleaving, decodes FEC and says what the payload is.",
      metric: "raw IQ → payload",
      tags: ["Python", "DSP", "Viterbi", "PyQt6"],
      url: "https://github.com/BhoomiAgrawal12/Dhwani",
      visual: "wave",
      accent: "cyan",
    },
    {
      name: "Payung",
      badge: "Singapore-India Hackathon '26 · Winner",
      blurb: "Parametric weather insurance for street hawkers. Rain triggers payouts automatically, with a live risk map, an SME dashboard and a multilingual voice assistant.",
      metric: "FinTech track winner",
      tags: ["InsurTech", "Voice", "Maps", "LLMs"],
      url: "https://github.com/ImNuza/sih-fin-4",
      visual: "rain",
      accent: "coral",
    },
    {
      name: "IDP Agents",
      badge: "Agentic AI",
      blurb: "Agentic document intelligence: describe the dataset you want in plain English, and agents extract, synthesise and de-identify it across a whole document collection.",
      metric: "NL → dataset",
      tags: ["LangGraph", "Multimodal LLMs", "De-identification"],
      url: "https://github.com/BhoomiAgrawal12/IDP_Agents",
      visual: "docs",
      accent: "lime",
    },
    {
      name: "Swasthika",
      badge: "Health · RAG",
      blurb: "An AI mental-health platform with gamified recovery and therapeutic chat. A Sentence Transformer fine-tuned on medical QA grounds every answer.",
      metric: "−55% hallucination",
      tags: ["FastAPI", "FAISS", "ChromaDB", "LangChain", "Next.js"],
      url: "https://github.com/BhoomiAgrawal12/Swasthika",
      visual: "pulse",
      accent: "violet",
    },
    {
      name: "WA Summarizer",
      badge: "LLM · Productivity",
      blurb: "A silent WhatsApp group summariser. It links as a device, records locally and delivers AI digests to your own chat. Nobody in the group ever knows.",
      metric: "any time window",
      tags: ["TypeScript", "LLMs", "Baileys"],
      url: "https://github.com/BhoomiAgrawal12/Whatsapp-Summariser",
      visual: "chat",
      accent: "cyan",
    },
    {
      name: "Void",
      badge: "Security · Systems",
      blurb: "Cross-platform secure data wiping for HDDs, SSDs, NVMe, USB and Android. NIST SP 800-88 compliant, with tamper-proof wipe certificates, on a Tiny Core Linux base.",
      metric: "NIST 800-88",
      tags: ["Shell", "Linux", "ADB", "Crypto certs"],
      url: "https://github.com/BhoomiAgrawal12/Sentinal-Wipe",
      visual: "wipe",
      accent: "coral",
    },
    {
      name: "EvaluatorAI",
      badge: "LLM-as-judge",
      blurb: "An end-to-end evaluator that scores about 160 Smart India Hackathon decks on feasibility, problem fit, AI-written content and design, using LLMs and semantic similarity.",
      metric: "160 decks judged",
      tags: ["Gemini", "LlamaParse", "Embeddings"],
      url: "https://github.com/BhoomiAgrawal12/EvaluatorAI",
      visual: "bars",
      accent: "lime",
    },
  ],

  oss: {
    orgs: [
      { name: "Mesa", repo: "mesa / mesa-llm / mesa-examples", note: "Agent-based modelling + LLM-powered agents", merged: 9, color: "lime", url: "https://github.com/mesa/mesa-llm" },
      { name: "Kubeflow", repo: "kubeflow / pipelines", note: "ML pipelines on Kubernetes", merged: 1, color: "violet", url: "https://github.com/kubeflow/pipelines" },
      { name: "KubeEdge", repo: "kubeedge / ianvs", note: "Distributed cloud-edge AI benchmarking", merged: 0, color: "cyan", url: "https://github.com/kubeedge/ianvs" },
    ],
    prs: [
      { repo: "mesa-llm", n: 355, state: "open", title: "fix(rewoo): return each planned tool call only once", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/355" },
      { repo: "mesa-examples", n: 453, state: "open", title: "add: climate negotiation multi-agent LLM example", color: "lime", url: "https://github.com/mesa/mesa-examples/pull/453" },
      { repo: "mesa-llm", n: 277, state: "merged", title: "fix: coerce numeric arguments in ToolManager", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/277" },
      { repo: "mesa-llm", n: 208, state: "merged", title: "fix: SimulationRecorder.save() duplicate simulation_end events", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/208" },
      { repo: "mesa-llm", n: 185, state: "merged", title: "fix: ReWOOReasoning.aplan() awaits async memory", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/185" },
      { repo: "mesa-llm", n: 161, state: "merged", title: "fix: guard against non-LLM recipients in speak_to", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/161" },
      { repo: "mesa-llm", n: 145, state: "merged", title: "fix: handle non-LLM neighbors in _build_observation", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/145" },
      { repo: "ianvs", n: 334, state: "open", title: "fix: missing deps + dead import in cloud-edge LLM example", color: "cyan", url: "https://github.com/kubeedge/ianvs/pull/334" },
      { repo: "mesa-llm", n: 131, state: "merged", title: "fix: add obs and ttl params to ReWOOReasoning.plan()", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/131" },
      { repo: "mesa-llm", n: 126, state: "merged", title: "fix: duplicate space arg in ContinuousSpace teleport", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/126" },
      { repo: "mesa-llm", n: 100, state: "merged", title: "fix(parallel_stepping): remove leftover debug print", color: "lime", url: "https://github.com/mesa/mesa-llm/pull/100" },
      { repo: "mesa", n: 3095, state: "merged", title: "feat: agenttype_reporters support in batch_run", color: "lime", url: "https://github.com/mesa/mesa/pull/3095" },
      { repo: "kubeflow/pipelines", n: 12595, state: "merged", title: "feat(kubernetes): sub_path for mount_pvc subdirectories", color: "violet", url: "https://github.com/kubeflow/pipelines/pull/12595" },
    ],
  },

  /* every hackathon win, oldest first. sih: part of the Smart India → Singapore hat-trick */
  hackathons: [
    { year: "2024", title: "HackToFuture 2.0", where: "SJEC, Mangaluru", what: "Winner · 36 hrs · 1,600+ registrations" },
    { year: "2024", title: "Smart India Hackathon", where: "Bhopal", what: "Winner · PS1789", sih: true },
    { year: "2025", title: "CellVerse", where: "CellStrat, Bengaluru", what: "Winner · healthcare AI · top 25 teams" },
    { year: "2025", title: "Aventus 3.0", where: "DSCE, Bengaluru", what: "Winner · 24-hr national hackathon" },
    { year: "2025", title: "Smart India Hackathon", where: "Grand finale · NTRO", what: "Winner · Vestigo (PS25239)", url: "https://www.linkedin.com/posts/bhoomi-agrawal_sih2025-smartindiahackathon-winner-ugcPost-7405861356698009600-Wwhb/", sih: true },
    { year: "2026", title: "Singapore-India Hackathon", where: "SMU, Singapore", what: "1st · FinTech & InsurTech", url: "https://www.linkedin.com/feed/update/urn:li:activity:7529491391975116801/", sih: true },
  ],

  /* how selective the Singapore-India Hackathon 2026 win was, from Smart India Hackathon entry to champion */
  sgFunnel: {
    steps: [
      { n: 826635, label: "submitted ideas to Smart India Hackathon at institute level" },
      { n: 400000, approx: true, label: "cleared the internal round" },
      { n: 8160, label: "national finalists, SIH 2025" },
      { n: 1500, approx: true, label: "SIH winners invited to the Singapore-India Hackathon" },
      { n: 60, label: "picked from India after evaluations and interviews" },
      { n: 12, label: "international grand champions across 4 tracks", you: true },
    ],
    facts: [
      { v: "1 of 60", k: "students sent from India to Singapore" },
      { v: "₹10L", k: "prize money, 1st in FinTech & InsurTech" },
      { v: "55", k: "institutes across Singapore & India" },
      { v: "20", k: "mixed-country teams, 4 track winners" },
    ],
    source: "https://news.smu.edu.sg/news/2026/11/18/singapore-india-hackathon-2026-names-four-winning-ideas-better-future",
  },

  /* photo: file in assets/photos/. Missing files show a placeholder. */
  wins: [
    { title: "Singapore-India Hackathon", year: "2026", detail: "1st · FinTech/InsurTech · Singapore", photo: "assets/photos/singapore-india-hackathon.jpg", icon: "🏆" },
    { title: "Smart India Hackathon", year: "2025", detail: "Winner · Vestigo · NTRO PS25239", photo: "assets/photos/sih-2025.jpg", icon: "🥇" },
    { title: "Aventus 3.0", year: "2025", detail: "Winner · DSCE national hackathon", photo: "assets/photos/aventus.jpg", icon: "⚔️" },
    { title: "CellVerse", year: "2025", detail: "Winner · CellStrat healthcare AI", photo: "assets/photos/cellverse.jpg", icon: "🧬" },
    { title: "Smart India Hackathon", year: "2024", detail: "Winner · PS1789 · Bhopal", photo: "assets/photos/sih-2024.jpg", icon: "🥇" },
    { title: "HackToFuture 2.0", year: "2024", detail: "Winner · SJEC Mangaluru", photo: "assets/photos/hacktofuture.jpg", icon: "🚀" },
    { title: "ACM India Summer School", year: "2025", detail: "Top 40 in India · IIT Gandhinagar", photo: "assets/photos/acm-summer-school.jpg", icon: "🎓" },
    { title: "State-level Chess", year: "2×", detail: "Thinks several moves ahead", photo: "assets/photos/chess.jpg", icon: "♞" },
    { title: "Point Blank", year: "Lead", detail: "Bengaluru's top tech community", photo: "assets/photos/pointblank.jpg", icon: "⚡" },
  ],

  achievements: [
    { k: "Point Blank Lead", v: "Leading Point Blank, Bengaluru's top tech community" },
    { k: "CKAD", v: "Certified Kubernetes Application Developer · CNCF" },
    { k: "LiFT Scholar", v: "Shubhra Kar Linux Foundation Training Scholarship" },
    { k: "ACM India", v: "Summer School 2025 · AI for Social Good · top 40 nationally" },
    { k: "SGPA 9.32", v: "B.E. Computer Science · Dayananda Sagar College of Engineering" },
  ],

  blogs: [
    {
      title: "Why Production Voice AI Runs a Cascaded Pipeline, and How We Cut Our Voice Costs by Over 88%",
      blurb: "Why a classic STT → LLM → TTS cascade still beats speech-to-speech models in production, how to hit sub-second turn latency, running stateful calls on Kubernetes, and the one swap that took a monthly voice bill from ~$6,000 to ~$700.",
      date: "Dec 10, 2026",
      read: "7 min read",
      tags: ["agents", "ai", "architecture", "performance"],
      url: "https://dev.to/bhoomi_agrawal_d99bf7a78e/why-production-voice-ai-runs-a-cascaded-pipeline-and-how-we-cut-our-voice-costs-by-over-88-3i4p",
    },
  ],
};
