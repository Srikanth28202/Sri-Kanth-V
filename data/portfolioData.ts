export interface NavItem {
  label: string;
  href: string;
}

export type ProjectCategory = "AI/ML" | "Data Analytics" | "Web";

export interface ProjectItem {
  id: string;
  title: string;
  categories: ProjectCategory[];
  description: string;
  overview: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  year?: string;
}

export interface TimelineItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary?: string;
  highlights?: string[];
  category: "experience" | "education";
}

export interface LeadershipItem {
  id: string;
  title: string;
  organization: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  filePath?: string;
  fileType?: "pdf" | "image";
  credentialUrl?: string;
  status?: "completed" | "in-progress" | "upcoming";
  note?: string;
}

export interface SkillItem {
  name: string;
  category?: "Data & Analytics" | "AI & ML" | "Engineering";
}

export interface HeroStatItem {
  value: string;
  label: string;
}

export const siteUrl = "https://sri-kanth-v.vercel.app";

export const siteProfile = {
  name: "Sri Kanth V",
  location: "Doddaballapura, Karnataka",
  availability: "Available for Opportunities",
  roleLine: "AI/ML Engineer · Data Analyst · Full-Stack Developer",
  shortBio:
    "B.E. graduate in Artificial Intelligence & Machine Learning from SJC Institute of Technology (2022–2026). I enjoy turning data into clarity and building thoughtful, practical software.",
  portraitSrc: "/assesta/SRI.jpeg",
  portraitAlt: "Portrait of Sri Kanth V",
  resumeUrl: "/resume.pdf",
  aboutParagraphs: [
    "My work sits at the intersection of Data Analytics, Applied AI/ML, and Full-Stack Engineering. Whether structuring raw datasets into clear decision dashboards or shipping end-to-end web applications, I care deeply about reliability, simplicity, and real-world usefulness.",
    "I approach every system with patience and precision—favoring clean architecture, readable code, and interfaces that respect the people using them.",
  ],
  motto: "Code with Purpose. Build with Passion.",
  email: "srikanth200428@gmail.com",
  phone: "7019878478",
  socials: {
    linkedin: "https://www.linkedin.com/in/sri-kanth-v-07a6a7269",
    github: "https://github.com/Srikanth28202",
  },
};

export const navLinks: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const heroStats: HeroStatItem[] = [
  { value: "8.66 CGPA", label: "SJC Institute of Technology" },
  { value: "5+ Core Projects", label: "AI/ML & Analytics" },
  { value: "2+ Industry Internships", label: "Artsy Tech & Anudip" },
];

export const skills: SkillItem[] = [
  { name: "Python", category: "AI & ML" },
  { name: "SQL", category: "Data & Analytics" },
  { name: "Power BI", category: "Data & Analytics" },
  { name: "FastAPI", category: "Engineering" },
  { name: "React", category: "Engineering" },
  { name: "Next.js", category: "Engineering" },
  { name: "Machine Learning", category: "AI & ML" },
];

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI/ML",
  "Data Analytics",
  "Web",
];

export const projects: ProjectItem[] = [
  {
    id: "bharatagri-360",
    title: "BharatAgri 360",
    categories: ["Data Analytics"],
    description:
      "Karnataka agricultural analytics dashboard built with Power BI, Power Query, and DAX across crop production, APMC prices, and rainfall datasets.",
    overview:
      "An end-to-end agricultural intelligence dashboard unifying multi-year Karnataka crop yield, APMC market pricing, and district-level rainfall records into an interactive analytical view.",
    highlights: [
      "Cleaned and modeled multi-source agricultural datasets with Power Query.",
      "Authored custom DAX measures for seasonal yield comparisons and price variance.",
      "Designed executive drill-downs across districts, crops, and market trends.",
    ],
    tags: ["Power BI", "Power Query", "DAX", "Data Analytics"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  {
    id: "my-ai-class",
    title: "MY AI CLASS",
    categories: ["AI/ML", "Web"],
    description:
      "Autonomous AI-powered virtual classroom integrating multiple LLM APIs for personalized lessons, slides, and interactive Q&A.",
    overview:
      "An interactive virtual learning environment where autonomous AI workflows adapt lesson pacing, generate structured slides, and respond to student questions in real time.",
    highlights: [
      "Orchestrated multiple LLM APIs for curriculum generation and Q&A handling.",
      "Structured dynamic slide synthesis tailored to learner level and topic.",
      "Built a clean web interface focused on distraction-free study sessions.",
    ],
    tags: ["LLM APIs", "Python", "Next.js", "EdTech"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  {
    id: "multilingual-voice-agent",
    title: "Multilingual Voice Agent",
    categories: ["AI/ML"],
    description:
      "Real-time multilingual voice application combining Speech-to-Text, contextual translation, and natural Text-to-Speech synthesis.",
    overview:
      "A low-latency conversational voice pipeline enabling natural cross-language dialogue by connecting automatic speech recognition, translation, and speech synthesis.",
    highlights: [
      "Integrated Speech-to-Text, translation, and Text-to-Speech in a unified pipeline.",
      "Built FastAPI backend endpoints for responsive audio streaming and processing.",
      "Focused on clear conversational turn-taking across multiple spoken languages.",
    ],
    tags: ["Speech-to-Text", "Translation", "Text-to-Speech", "FastAPI"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  {
    id: "weather-pattern-prediction",
    title: "Weather Pattern Prediction",
    categories: ["AI/ML", "Data Analytics"],
    description:
      "Time series forecasting model built with SARIMA to analyze seasonal trends and predict future weather patterns against baseline models.",
    overview:
      "A statistical time-series forecasting study analyzing historical meteorological observations, seasonal decomposition, and stationarity to project future weather behavior.",
    highlights: [
      "Applied seasonal decomposition and stationarity diagnostics on historical series.",
      "Tuned SARIMA parameters and benchmarked forecasts against baseline models.",
      "Evaluated error metrics and visualized multi-horizon confidence intervals.",
    ],
    tags: ["Python", "Pandas", "Statsmodels", "Scikit-learn"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  {
    id: "nagaraseva-com",
    title: "Nagaraseva.com",
    categories: ["Web"],
    description:
      "Web development and digital solutions supporting municipal services and user experience for Doddaballapura Municipality (via Tattvasphere Technologies LLP).",
    overview:
      "A civic-focused web platform developed with Tattvasphere Technologies LLP to streamline digital access to municipal information and citizen service workflows for Doddaballapura Municipality.",
    highlights: [
      "Delivered responsive, accessible interfaces tailored for everyday civic users.",
      "Structured municipal service pages for clear navigation and fast loading.",
      "Collaborated on production deployment and maintainability standards.",
    ],
    tags: ["Web Development", "Full-Stack"],
    githubUrl: "",
    liveUrl: "https://nagaraseva.com",
    year: "2026",
  },
  {
    id: "keccta-in",
    title: "KECCTA.in",
    categories: ["Web"],
    description:
      "Next.js website optimization resolving sitemap issues, canonical URLs, and technical SEO elements for Google Search indexing.",
    overview:
      "A focused technical SEO and Next.js engineering engagement aimed at ensuring clean crawlability, proper canonicalization, and reliable search engine indexing.",
    highlights: [
      "Resolved XML sitemap generation and route discovery issues in Next.js.",
      "Standardized canonical URLs, metadata tags, and robots directives.",
      "Improved overall search indexing readiness and technical site health.",
    ],
    tags: ["Next.js", "React.js", "Technical SEO"],
    githubUrl: "",
    liveUrl: "https://keccta.in",
    year: "2026",
  },
  // Add future projects below using the ProjectItem shape:
  // {
  //   id: "project-slug",
  //   title: "Project Title",
  //   categories: ["AI/ML"],
  //   description: "Two-line summary of the problem solved and architecture.",
  //   overview: "Detailed context for the modal view.",
  //   highlights: ["Key outcome 1", "Key outcome 2"],
  //   tags: ["Tech 1", "Tech 2"],
  //   githubUrl: "https://github.com/Srikanth28202/...",
  //   liveUrl: "https://...",
  //   year: "2026",
  // },
];

export const experience: TimelineItem[] = [
  {
    id: "anudip-foundation",
    organization: "Anudip Foundation",
    role: "Data & Business Analytics Using AI",
    period: "Ongoing",
    summary:
      "Advancing applied data analysis, business intelligence modeling, and AI-assisted analytical workflows.",
    category: "experience",
  },
  {
    id: "tattvasphere-technologies",
    organization: "Tattvasphere Technologies LLP",
    role: "Freelance Software Developer",
    period: "Aug 2026 – Ongoing",
    summary:
      "Developing and delivering production web platforms including Nagaraseva.com and KECCTA.in.",
    highlights: ["Nagaraseva.com", "KECCTA.in"],
    category: "experience",
  },
  {
    id: "artsy-technologies",
    organization: "Artsy Technologies",
    role: "AI/ML Intern & Intern Trainer",
    period: "Oct 2025 – Jul 2026",
    summary:
      "Built applied machine learning solutions while mentoring incoming interns on foundational AI concepts and clean implementation practices.",
    category: "experience",
  },
  {
    id: "cisco-aicte",
    organization: "Cisco AICTE",
    role: "Cybersecurity Virtual Intern",
    period: "Jun – Aug 2025",
    summary:
      "Completed structured virtual internship focused on network security fundamentals, threat awareness, and secure system practices.",
    category: "experience",
  },
];

export const journey: TimelineItem[] = [
  {
    id: "sjcit-be",
    organization: "SJC Institute of Technology",
    role: "B.E. in Artificial Intelligence & Machine Learning",
    period: "2022 – 2026 | CGPA: 8.66",
    summary:
      "Undergraduate engineering studies in AI, machine learning, algorithms, and software systems in Chickballapur, Karnataka.",
    category: "education",
  },
  // Append future academic milestones, fellowships, or career chapters here.
];

export const leadership: LeadershipItem[] = [
  {
    id: "class-representative",
    title: "Class Representative (4 Years)",
    organization: "SJC Institute of Technology",
    summary:
      "Represented the AI & ML cohort across four academic years, bridging communication between faculty and students.",
  },
  {
    id: "placement-coordinator",
    title: "Placement Coordinator",
    organization: "SJC Institute of Technology",
    summary:
      "Assisted campus recruitment drives, employer logistics, and student coordination during placement cycles.",
  },
  {
    id: "technical-trainer",
    title: "Technical Trainer",
    organization: "Artsy Technologies & Peer Mentorship",
    summary:
      "Mentored interns and learners in programming fundamentals, AI/ML workflows, and practical software implementation.",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "junior-cybersecurity-analyst",
    title: "Cybersecurity Essentials (Junior Cybersecurity Analyst)",
    issuer: "Cisco Networking Academy · SJCIT",
    date: "Aug 2025",
    filePath: "/assets/certificate/Junior Cybersecurity Analyst.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "exploring-networking-packet-tracer",
    title: "Exploring Networking with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy · SJCIT",
    date: "Aug 2025",
    filePath: "/assets/certificate/Exploring Networking with Cisco Packet Tracer.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "getting-started-packet-tracer",
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy · SJCIT",
    date: "Aug 2025",
    filePath: "/assets/certificate/Getting Started with Cisco Packet Tracer.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "machine-learning-fundamentals",
    title: "Machine Learning Fundamentals",
    issuer: "Infosys Springboard",
    date: "May 2025",
    filePath: "/assets/certificate/Machine Learning Fundamentals.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "introduction-to-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy · SJCIT",
    date: "May 2025",
    filePath: "/assets/certificate/Introduction to Cybersecurity.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "python-essentials-2",
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    date: "May 2025",
    filePath: "/assets/certificate/Python Essentials 2.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "introduction-to-cloud-computing",
    title: "Introduction to Cloud Computing",
    issuer: "Infosys Springboard",
    date: "Apr 2025",
    filePath: "/assets/certificate/Introduction to Cloud Computing.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy · SJCIT",
    date: "Apr 2025",
    filePath: "/assets/certificate/Python Essentials 1.pdf",
    fileType: "pdf",
    status: "completed",
  },
  {
    id: "artificial-intelligence-fundamentals",
    title: "Artificial Intelligence Fundamentals",
    issuer: "Great Learning Academy",
    date: "Dec 2024",
    filePath: "/assets/certificate/Artificial Inteligence Fundamentals.pdf",
    fileType: "pdf",
    credentialUrl: "https://www.mygreatlearning.com/certificate/JDCYLWTA",
    status: "completed",
  },
  {
    id: "introduction-to-machine-learning",
    title: "Introduction to Machine Learning",
    issuer: "Great Learning Academy",
    date: "Dec 2024",
    filePath: "/assets/certificate/Introduction to machine learning.pdf",
    fileType: "pdf",
    credentialUrl: "https://www.mygreatlearning.com/certificate/ODSJOCAV",
    status: "completed",
  },
  {
    id: "mongodb-tutorial",
    title: "MongoDB Tutorial",
    issuer: "Great Learning Academy",
    date: "Sep 2024",
    filePath: "/assets/certificate/Mangodb Tutorial.pdf",
    fileType: "pdf",
    credentialUrl: "https://www.mygreatlearning.com/certificate/RTQQZMKR",
    status: "completed",
  },
  {
    id: "more-certifications-soon",
    title: "More certifications coming soon",
    issuer: "Verified Credentials Archive",
    date: "2026",
    status: "upcoming",
    note: "Additional cloud, machine learning, and data analytics credentials will be published here.",
  },
  // Append new image or PDF certificates from /assets/certificate above the placeholder card.
];
