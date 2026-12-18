export interface NavItem {
  label: string;
  href: string;
}

export type ProjectCategory = "AI & ML" | "Full-Stack Web" | "Data Analytics";

export type ProjectStatus = "In Progress" | "Proposed Project";

export interface CurrentFocusItem {
  label: string;
  value: string;
}

export interface QuickInfoItem {
  label: string;
  value: string;
  hasStatusDot?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: "ai" | "analytics" | "web";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  projectBadge: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categories: ProjectCategory[];
  status?: ProjectStatus;
  previewLabel?: string;
  previewType?: "browser" | "sparkline" | "bars" | "nodes";
  description: string;
  overview: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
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
  icon: "users" | "briefcase" | "graduation" | "award";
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

export interface SkillGroup {
  label: string;
  items: string[];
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
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const heroStats: HeroStatItem[] = [
  { value: "8.66 CGPA", label: "SJC Institute of Technology" },
  { value: "12+ Projects", label: "AI/ML, Web & Analytics" },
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

export const skillGroups: SkillGroup[] = [
  {
    label: "AI / ML",
    items: ["Python", "Scikit-learn", "NLP", "OpenCV", "SHAP"],
  },
  {
    label: "Data & BI",
    items: ["SQL", "Power BI", "Power Query", "DAX", "Excel"],
  },
  {
    label: "Web & Stack",
    items: ["Next.js", "React", "FastAPI", "MongoDB", "SQL Server"],
  },
];

export const marqueeStack: string[] = [
  "PYTHON",
  "SQL",
  "POWER BI",
  "FASTAPI",
  "NEXT.JS",
  "REACT",
  "SCIKIT-LEARN",
  "PANDAS",
  "MONGODB",
  "SQL SERVER",
  "DOCKER",
  "DAX",
  "NLP",
];

export const currentFocusItems: CurrentFocusItem[] = [
  {
    label: "Currently Building",
    value: "BharatAgri 360 (Power BI)",
  },
  {
    label: "Currently Training",
    value: "Data & Business Analytics (Anudip)",
  },
  {
    label: "Core Focus",
    value: "Applied AI/ML & Analytics",
  },
];

export const quickInfoItems: QuickInfoItem[] = [
  {
    label: "Location",
    value: "Doddaballapura, Karnataka",
  },
  {
    label: "Education",
    value: "B.E. AI & ML (8.66 CGPA)",
  },
  {
    label: "Experience",
    value: "Internships & Freelance",
  },
  {
    label: "Availability",
    value: "Open for Opportunities",
    hasStatusDot: true,
  },
];

export const services: ServiceItem[] = [
  {
    id: "ai-ml-solutions",
    title: "AI & Machine Learning Solutions",
    description:
      "Building predictive models, NLP/voice workflows, time-series forecasting, and practical AI integrations tailored to real-world problems.",
    tags: ["Python", "LLMs", "NLP", "Forecasting"],
    icon: "ai",
  },
  {
    id: "data-analytics-power-bi",
    title: "Data Analytics & Power BI",
    description:
      "Transforming raw datasets into clean star-schema models, interactive Power BI dashboards, and actionable KPI reporting.",
    tags: ["Power BI", "SQL", "DAX", "Excel"],
    icon: "analytics",
  },
  {
    id: "full-stack-web-development",
    title: "Full-Stack Web Development",
    description:
      "Designing and deploying fast, responsive, SEO-ready web platforms using modern frameworks, REST APIs, and payment integrations.",
    tags: ["Next.js", "React", "FastAPI", "MongoDB"],
    icon: "web",
  },
];

// Placeholder collaborations ready to be replaced with exact client/mentor quotes
// from Tattvasphere Technologies LLP, Artsy Technologies, KECCTA, or RealStart.
export const testimonials: TestimonialItem[] = [
  {
    id: "collaboration-web-seo",
    quote:
      "Placeholder endorsement ready for your exact client quote — highlighting timely full-stack delivery, clean technical SEO setup, and dependable communication throughout launch.",
    author: "Client / Partner Name",
    role: "KECCTA.in · Collaboration Placeholder",
    projectBadge: "KECCTA.in",
  },
  {
    id: "collaboration-engineering-mentorship",
    quote:
      "Placeholder endorsement ready for your exact feedback from Tattvasphere Technologies LLP or Artsy Technologies — highlighting practical problem-solving and consistent execution.",
    author: "Team Lead / Mentor Name",
    role: "Tattvasphere / Artsy · Placeholder",
    projectBadge: "Engineering & AI",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "roles-projects",
    question: "What kind of roles or projects are you open to?",
    answer:
      "Full-time AI/ML Engineer, Data Analyst, and Full-Stack Developer roles, as well as freelance web and analytics projects.",
  },
  {
    id: "primary-stack",
    question: "What is your primary tech stack?",
    answer:
      "Python, SQL, Power BI (Power Query & DAX), Next.js, React.js, FastAPI, MongoDB, and SQL Server.",
  },
  {
    id: "remote-clients",
    question: "Do you work with clients outside Bengaluru?",
    answer:
      "Yes, I collaborate remotely with teams and clients anywhere while remaining based in Doddaballapura, Bengaluru Rural.",
  },
  {
    id: "getting-started",
    question: "How can we get started on a project or interview?",
    answer:
      "Reach out directly via the Contact form below or email srikanth200428@gmail.com with a brief overview and timeline.",
  },
];

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI & ML",
  "Full-Stack Web",
  "Data Analytics",
];

export const projects: ProjectItem[] = [
  {
    id: "keccta-in",
    title: "KECCTA.in – Chemistry Teachers Association Portal",
    categories: ["Full-Stack Web"],
    previewType: "browser",
    previewLabel: "keccta.in",
    description:
      "Developed a professional web platform for a chemistry teachers' association, incorporating membership management, administrative functionality, and payment integration. Worked on technical SEO, sitemap configuration, and Google indexing.",
    overview:
      "A full-stack association portal built with Next.js and MongoDB featuring member onboarding, admin workflows, media storage, Razorpay payments, and clean technical SEO for Google Search indexing.",
    highlights: [
      "Built membership management and administrative workflows backed by MongoDB and Cloudinary.",
      "Integrated Razorpay payment flows and deployed cleanly on Vercel.",
      "Configured XML sitemaps, canonical metadata, and technical SEO for Google indexing.",
    ],
    tags: ["Next.js", "JavaScript", "MongoDB", "Cloudinary", "Razorpay", "Vercel"],
    liveUrl: "https://keccta.in",
  },
  {
    id: "realstart-in",
    title: "RealStart.in – Real Estate Platform",
    categories: ["Full-Stack Web"],
    previewType: "browser",
    previewLabel: "realstart.in",
    description:
      "Developed a real estate website focused on property buying and selling, helping users explore property listings and connect with real estate opportunities. Worked on website development and search engine optimization to improve online visibility.",
    overview:
      "A responsive real estate discovery platform enabling buyers and sellers to browse property listings while strengthening organic discoverability through technical and on-page SEO.",
    highlights: [
      "Designed and built responsive property browsing and inquiry experiences.",
      "Structured property listings for clear navigation across desktop and mobile.",
      "Implemented SEO improvements to strengthen search engine visibility.",
    ],
    tags: ["Web Development", "JavaScript", "SEO", "Responsive Design"],
    liveUrl: "https://realstart.in",
  },
  {
    id: "chitrakatha",
    title: "Chitrakatha (ಚಿತ್ರಕಥಾ) – Storytelling Subscription Platform",
    categories: ["Full-Stack Web"],
    previewType: "browser",
    previewLabel: "chitrakatha.club",
    description:
      "Developed a bilingual Kannada-English subscription platform offering curated storytelling and creative activity boxes, with subscription management, coupon functionality, and online payment integration.",
    overview:
      "A bilingual Kannada-English e-commerce and subscription platform built with Next.js and TypeScript for curated storytelling and creative activity boxes.",
    highlights: [
      "Built a responsive bilingual (Kannada & English) storefront with Next.js, TypeScript, and Tailwind CSS.",
      "Implemented subscription management and promotional coupon workflows.",
      "Integrated online checkout and payment processing with Razorpay.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay"],
    liveUrl: "https://chitrakatha.club/",
  },
  {
    id: "smart-greenhouse-monitoring-system",
    title: "Smart Greenhouse Monitoring System",
    categories: ["AI & ML"],
    previewType: "nodes",
    description:
      "Developed an IoT-based smart greenhouse system using ESP32 to monitor environmental conditions and support automated agricultural monitoring. Integrated a machine learning-based leaf disease detection approach.",
    overview:
      "An integrated hardware-and-AI agricultural monitoring setup pairing ESP32 environmental telemetry with an image-based machine learning classifier for early leaf disease detection.",
    highlights: [
      "Collected real-time greenhouse environmental telemetry using ESP32 sensors.",
      "Supported automated agricultural monitoring workflows based on sensor thresholds.",
      "Integrated image processing and machine learning models to detect leaf diseases.",
    ],
    tags: ["Python", "ESP32", "IoT", "Machine Learning", "Image Processing"],
  },
  {
    id: "my-ai-class",
    title: "MY AI CLASS – Autonomous AI-Powered Learning Platform",
    categories: ["AI & ML"],
    previewType: "nodes",
    description:
      "Developed an AI-powered virtual classroom integrating multiple LLM APIs, enabling users to connect and interact with different AI models as personalized learning assistants. Implemented AI-driven content generation for presentation slides, audio lessons, interactive Q&A sessions, and automated assessments for self-paced learning.",
    overview:
      "An autonomous virtual classroom unifying multiple LLM APIs so learners can study with tailored AI assistants, generated slide decks, audio lessons, interactive Q&A, and automated assessments.",
    highlights: [
      "Integrated multiple LLM APIs via REST APIs for flexible model selection and tutoring.",
      "Engineered prompt workflows to generate structured slides, audio lessons, and quizzes.",
      "Built interactive Q&A and automated assessment flows for self-paced learning.",
    ],
    tags: [
      "LLM APIs",
      "AI Integration",
      "REST APIs",
      "Prompt Engineering",
      "AI-Powered Content Generation",
    ],
  },
  {
    id: "multilingual-voice-agent",
    title: "Multilingual Voice Agent",
    categories: ["AI & ML"],
    previewType: "sparkline",
    description:
      "Developed an AI-powered multilingual voice agent integrating speech recognition, language translation, and text-to-speech to enable multilingual voice interactions.",
    overview:
      "An end-to-end conversational voice pipeline uniting automatic speech recognition, neural translation, and text-to-speech synthesis for seamless cross-language voice interactions.",
    highlights: [
      "Connected Speech-to-Text, language translation, and Text-to-Speech in one flow.",
      "Applied NLP and machine learning techniques for accurate intent and language handling.",
      "Enabled responsive multilingual voice conversations across supported languages.",
    ],
    tags: [
      "Python",
      "Speech-to-Text",
      "NLP",
      "Machine Learning",
      "Translation",
      "Text-to-Speech",
    ],
  },
  {
    id: "agrisarathi-ai",
    title: "AgriSarathi AI",
    categories: ["AI & ML"],
    previewType: "nodes",
    description:
      "Developed an AI-powered agricultural platform providing crop recommendations, MSP/WPI price predictions, explainable AI insights, and multilingual assistance to support farmers in data-driven decision-making.",
    overview:
      "A farmer-centric agricultural intelligence platform combining predictive modeling, explainable AI transparency, and multilingual support to guide crop and market decisions.",
    highlights: [
      "Built ML-driven crop recommendation and MSP/WPI price forecasting pipelines.",
      "Integrated SHAP explainability to surface clear reasoning behind model predictions.",
      "Added multilingual NLP assistance for accessible farmer decision-making.",
    ],
    tags: ["Python", "Machine Learning", "SHAP", "Predictive Analytics", "NLP"],
  },
  {
    id: "nagaraseva-com",
    title: "Nagaraseva.com – Municipal Services Platform",
    categories: ["Full-Stack Web"],
    previewType: "browser",
    previewLabel: "nagaraseva.com",
    description:
      "Contributed to the development of a digital platform for Doddaballapura Municipality, supporting online access to municipal information and citizen services.",
    overview:
      "A civic digital services portal built for Doddaballapura Municipality to make municipal information and citizen-facing service workflows easier to access online.",
    highlights: [
      "Developed responsive web interfaces and backend integration for municipal service pages.",
      "Structured citizen service information for clarity and reliable online access.",
      "Delivered production updates supporting municipal operations.",
    ],
    tags: ["Web Development", "JavaScript", "Backend Integration"],
    liveUrl: "https://nagaraseva.com",
  },
  {
    id: "gold-mitra",
    title: "Gold Mitra – Gold Buyer Management System",
    categories: ["Full-Stack Web"],
    previewType: "browser",
    previewLabel: "goldmitra.app",
    description:
      "Developed a gold buyer record management application to maintain customer information, manage transaction records, and generate printable forms for business operations.",
    overview:
      "A practical business operations web application built for gold buyers to track customer profiles, maintain structured transaction histories, and print formatted records.",
    highlights: [
      "Implemented structured customer and transaction record management.",
      "Built clean, print-ready document forms tailored to daily business workflows.",
      "Streamlined lookup and record accuracy with database-backed storage.",
    ],
    tags: ["Web Technologies", "Database Management", "JavaScript"],
  },
  {
    id: "bharatagri-360",
    title: "BharatAgri 360 – Agricultural Data Analytics Dashboard",
    categories: ["Data Analytics"],
    status: "In Progress",
    previewType: "bars",
    description:
      "Developing an interactive Power BI dashboard to analyse agricultural data, combining crop production, commodity prices, and rainfall information to identify trends and generate actionable business insights.",
    overview:
      "An interactive Power BI analytics workspace modeling multi-dimensional crop yield, APMC commodity prices, and rainfall datasets into a structured star schema.",
    highlights: [
      "Modeled agricultural, pricing, and rainfall tables using a Star Schema in Power BI.",
      "Cleaned and transformed raw spreadsheets with Power Query and Excel.",
      "Authored DAX measures to uncover seasonal trends and actionable insights.",
    ],
    tags: ["Power BI", "Power Query", "DAX", "Excel", "Data Modelling", "Star Schema"],
  },
  {
    id: "weather-pattern-prediction",
    title: "Weather Pattern Prediction",
    categories: ["Data Analytics"],
    previewType: "sparkline",
    description:
      "Worked on a time-series forecasting project to analyse historical weather patterns and predict future trends using statistical forecasting techniques.",
    overview:
      "A statistical time-series forecasting project analyzing historical weather records, seasonality, and trend components using SARIMA modeling in Python.",
    highlights: [
      "Prepared and explored multi-period historical weather time series in Pandas.",
      "Analyzed seasonal patterns, stationarity, and autocorrelation structure.",
      "Built and evaluated SARIMA forecasting models for future weather trends.",
    ],
    tags: ["Python", "Pandas", "Time Series Analysis", "SARIMA"],
  },
  {
    id: "icc-cricket-performance-analytics",
    title: "ICC Cricket Performance Analytics",
    categories: ["Data Analytics"],
    status: "In Progress",
    previewType: "bars",
    description:
      "Conceptualized a cricket analytics dashboard to analyse player performance across batting, bowling, and fielding statistics in different cricket formats.",
    overview:
      "A multi-format cricket intelligence dashboard comparing player impact across batting, bowling, and fielding metrics using Power BI and DAX.",
    highlights: [
      "Structured multi-format match statistics across batting, bowling, and fielding.",
      "Applied Power Query transformations on curated Excel datasets.",
      "Designed DAX performance indicators for cross-format player comparisons.",
    ],
    tags: ["Power BI", "Excel", "Power Query", "DAX"],
  },
  // Add future projects below using the ProjectItem shape.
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
    icon: "users",
  },
  {
    id: "placement-coordinator",
    title: "Placement Coordinator",
    organization: "SJC Institute of Technology",
    summary:
      "Assisted campus recruitment drives, employer logistics, and student coordination during placement cycles.",
    icon: "briefcase",
  },
  {
    id: "technical-trainer",
    title: "Technical Trainer",
    organization: "Artsy Technologies & Peer Mentorship",
    summary:
      "Mentored interns and learners in programming fundamentals, AI/ML workflows, and practical software implementation.",
    icon: "graduation",
  },
  {
    id: "mathematics-talent-exam",
    title: "Bronze Medalist — State-Level Mathematics Talent Exam",
    organization: "State-Level Academic Recognition",
    summary:
      "Awarded Bronze Medal for analytical problem-solving and quantitative aptitude at the state-level mathematics competition.",
    icon: "award",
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
