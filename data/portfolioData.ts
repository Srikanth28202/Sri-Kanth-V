export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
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

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  status?: "completed" | "in-progress" | "upcoming";
  note?: string;
}

export interface SkillItem {
  name: string;
  category?: "Data & Analytics" | "AI & ML" | "Engineering";
}

export const siteProfile = {
  name: "Sri Kanth V",
  location: "Doddaballapura, Karnataka",
  roleLine: "AI/ML Engineer · Data Analyst · Developer",
  shortBio:
    "B.E. graduate in Artificial Intelligence & Machine Learning from SJC Institute of Technology (2022–2026). I enjoy turning data into clarity and building thoughtful, practical software.",
  portraitSrc: "/assesta/SRI.jpeg",
  portraitAlt: "Portrait of Sri Kanth V",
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

export const skills: SkillItem[] = [
  { name: "Python", category: "AI & ML" },
  { name: "SQL", category: "Data & Analytics" },
  { name: "Power BI", category: "Data & Analytics" },
  { name: "FastAPI", category: "Engineering" },
  { name: "React", category: "Engineering" },
  { name: "Next.js", category: "Engineering" },
  { name: "Machine Learning", category: "AI & ML" },
];

export const projects: ProjectItem[] = [
  {
    id: "bharatagri-360",
    title: "BharatAgri 360",
    description:
      "Karnataka agricultural analytics dashboard built with Power BI, Power Query, and DAX across crop production, APMC prices, and rainfall datasets.",
    tags: ["Power BI", "Power Query", "DAX", "Data Analytics"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  {
    id: "my-ai-class",
    title: "MY AI CLASS",
    description:
      "Autonomous AI-powered virtual classroom integrating multiple LLM APIs for personalized lessons, slides, and interactive Q&A.",
    tags: ["LLM APIs", "Python", "Next.js", "EdTech"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  {
    id: "multilingual-voice-agent",
    title: "Multilingual Voice Agent",
    description:
      "Real-time multilingual voice application combining Speech-to-Text, contextual translation, and natural Text-to-Speech synthesis.",
    tags: ["Speech-to-Text", "Translation", "Text-to-Speech", "FastAPI"],
    githubUrl: "https://github.com/Srikanth28202",
    liveUrl: "",
    year: "2025",
  },
  // Add future projects below using the ProjectItem shape:
  // {
  //   id: "project-slug",
  //   title: "Project Title",
  //   description: "Two-line summary of the problem solved and architecture.",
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
    id: "artsy-technologies",
    organization: "Artsy Technologies",
    role: "AI/ML Intern & Intern Trainer",
    period: "Oct 2025 – Jul 2026",
    summary:
      "Built applied machine learning solutions while mentoring incoming interns on foundational AI concepts and clean implementation practices.",
    category: "experience",
  },
  {
    id: "tattvasphere-technologies",
    organization: "Tattvasphere Technologies LLP",
    role: "Freelance Software Developer",
    period: "2025",
    summary:
      "Developed and delivered production web platforms including Nagaraseva.com and KECCTA.in.",
    highlights: ["Nagaraseva.com", "KECCTA.in"],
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

export const certifications: CertificationItem[] = [
  {
    id: "cisco-aicte-cybersecurity",
    title: "Cisco AICTE Cybersecurity Virtual Internship",
    issuer: "Cisco Networking Academy · AICTE",
    date: "Aug 2025",
    status: "completed",
    note: "Foundational network defense, security operations, and cyber hygiene.",
  },
  {
    id: "anudip-data-analytics",
    title: "Data & Business Analytics Using AI",
    issuer: "Anudip Foundation",
    date: "Ongoing",
    status: "in-progress",
    note: "Applied statistical analysis, BI storytelling, and AI-driven analytics.",
  },
  {
    id: "more-certifications-soon",
    title: "More certifications coming soon",
    issuer: "Verified Credentials Archive",
    date: "2026",
    status: "upcoming",
    note: "Additional cloud, machine learning, and data engineering credentials will be published here.",
  },
  // Append new certifications above the placeholder card as you earn them.
];
