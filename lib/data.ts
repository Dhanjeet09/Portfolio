// ============================================================
// Single source of truth for portfolio content.
// All copy, data, and configuration lives here.
// ============================================================

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SocialIcon = "github" | "linkedin" | "x" | "email";

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIcon;
}

export interface Profile {
  firstName: string;
  name: string;
  role: string;
  badge: string;
  tagline: string;
  headline: string;
  /** Words in `headline` rendered with the primary color. */
  highlightWords: string[];
  location: string;
  email: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Capability {
  icon: string;
  title: string;
  description: string;
}

export interface AboutSection {
  eyebrow: string;
  heading: string;
  summary: string;
  capabilitiesTitle: string;
  capabilities: Capability[];
  readMoreLabel: string;
  stats: Stat[];
}

export type SkillIcon = "frontend" | "backend" | "database" | "devops" | "tools";

export interface Skill {
  name: string;
  icon: SkillIcon;
  items: string[];
}

export interface SkillsSection {
  eyebrow: string;
  subheading: string;
  blurb: string;
  groups: Skill[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  monogram: string;
  live: string;
  code: string;
}

export interface ProjectsSection {
  eyebrow: string;
  heading: string;
  viewAllLabel: string;
  showcaseCaption: string;
  list: Project[];
}

export interface Role {
  title: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface ExperienceSection {
  eyebrow: string;
  heading: string;
  roles: Role[];
}

export interface WorkflowStep {
  icon: string;
  title: string;
  description: string;
}

export interface WorkflowSection {
  eyebrow: string;
  heading: string;
  steps: WorkflowStep[];
}

export interface ContactSection {
  eyebrow: string;
  heading: string;
  summary: string;
  cta: string;
}

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

export const profile: Profile = {
  firstName: "Dhanjeet",
  name: "Dhanjeet Sharma",
  role: "Full Stack (MERN) Developer",
  badge: "Available for new opportunities",
  tagline:
    "Building scalable web applications with React, Next.js, Node.js, Express.js, and MongoDB.",
  headline: "Building Scalable Digital Experiences",
  highlightWords: ["Scalable", "Experiences"],
  location: "Bhopal, Madhya Pradesh, India · Remote",
  email: "dhanjeetsharma7@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", url: "https://github.com/Dhanjeet09", icon: "github" },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/dhanjeet-sharma09",
      icon: "linkedin",
    },
    {
      label: "Email",
      url: "mailto:dhanjeetsharma7@gmail.com",
      icon: "email",
    },
  ],
};

export const about: AboutSection = {
  eyebrow: "About",
  heading: "I write code that ships.",
  summary:
    "Full Stack (MERN) Developer with 7 months of professional experience building scalable and responsive web applications with React.js, Next.js, Node.js, Express.js, and MongoDB. Skilled in RESTful API design, authentication and authorization, and dashboard development — with a focus on performance, scalability, and clean architecture. Familiar with Docker, GitHub Actions (CI/CD), and Agile development practices.",
  capabilitiesTitle: "What I Do",
  capabilities: [
    {
      icon: "Boxes",
      title: "Architecture",
      description:
        "Designing clean, decoupled systems — RESTful API contracts, modular React components, and separation of concerns that keep projects maintainable as they grow.",
    },
    {
      icon: "Gauge",
      title: "Performance",
      description:
        "Optimizing frontend load times, rendering cycles, and backend latency. I treat the loading experience as part of the product, not an afterthought.",
    },
    {
      icon: "TrendingUp",
      title: "Scalability",
      description:
        "Building applications that handle real traffic — real-time features with WebRTC and Socket.IO, secure authentication, and APIs designed to scale with usage.",
    },
  ],
  readMoreLabel: "Learn more",
  stats: [
    { value: "7+", label: "Months Experience" },
    { value: "2+", label: "Projects Shipped" },
    { value: "15+", label: "Technologies" },
  ],
};

export const skills: SkillsSection = {
  eyebrow: "Tech Stack",
  subheading: "Technologies I work with",
  blurb: "Tools I reach for when building production applications.",
  groups: [
    {
      name: "Frontend",
      icon: "frontend",
      items: [
        "JavaScript (ES6+)",
        "TypeScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "HTML5 & CSS3",
      ],
    },
    {
      name: "Backend",
      icon: "backend",
      items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication"],
    },
    {
      name: "Database",
      icon: "database",
      items: ["MongoDB", "Firebase (Firestore, Auth)"],
    },
    {
      name: "DevOps & CI/CD",
      icon: "devops",
      items: ["Docker", "Docker Compose", "GitHub Actions", "Git"],
    },
    {
      name: "Tools & Testing",
      icon: "tools",
      items: ["Jest", "Postman", "JIRA", "Agile (Scrum/Kanban)", "VS Code"],
    },
  ],
};

export const projects: ProjectsSection = {
  eyebrow: "Work",
  heading: "Selected work.",
  viewAllLabel: "See all on GitHub",
  showcaseCaption: "",
  list: [
    {
      title: "SpeakUp",
      description:
        "AI-powered real-time English practice platform enabling peer-to-peer video and audio conversations using WebRTC and Socket.IO. Secure authentication, intelligent user matching, profile management, and session handling with scalable REST APIs.",
      tags: [
        "Next.js",
        "TypeScript",
        "WebRTC",
        "Socket.IO",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
      ],
      monogram: "S",
      live: "https://speak-up-web-omega.vercel.app/",
      code: "https://github.com/Dhanjeet09/SpeakUp",
    },
    {
      title: "CareerOS",
      description:
        "AI-powered career platform with resume parsing, job matching, cover letter generation, interview preparation, and resume analytics. Integrates OpenAI and Perplexity APIs with secure authentication, PDF/DOCX/TXT uploads, and Cloudinary storage.",
      tags: [
        "Next.js",
        "TypeScript",
        "OpenAI API",
        "Perplexity API",
        "NextAuth.js",
        "MongoDB",
        "Cloudinary",
      ],
      monogram: "C",
      live: "https://ai-resume-saas-red.vercel.app/",
      code: "https://github.com/Dhanjeet09/ai-resume-saas",
    },
  ],
};

export const experience: ExperienceSection = {
  eyebrow: "Experience",
  heading: "Experience",
  roles: [
    {
      title: "Software Developer",
      company: "SWS LLP (VistaarWebX)",
      period: "Nov 2024 — Jun 2025",
      description:
        "Developed and maintained scalable MERN Stack and Next.js applications for e-commerce platforms. Built shopping cart, wishlist, product, and category management modules with REST API integration. Integrated Google Authentication, Google Analytics, and Meta Pixel to enhance authentication, analytics, and user tracking. Improved frontend performance, optimized backend APIs, and collaborated using Git and Agile methodologies.",
      tags: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB"],
    },
    {
      title: "MERN Stack Developer Intern",
      company: "Nanostack Pvt. Ltd., Bhopal",
      period: "May 2024 — Oct 2024",
      description:
        "Developed responsive React.js interfaces and reusable UI components. Built REST APIs using Node.js and Express.js with MongoDB integration. Implemented new features, resolved bugs, and improved application performance while collaborating with the development team following modern development practices.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
  ],
};

export const workflow: WorkflowSection = {
  eyebrow: "How I Work",
  heading: "How I Work",
  steps: [
    {
      icon: "Search",
      title: "Understand",
      description:
        "Start with the problem. What does the user actually need? What are the technical constraints? Map the path before writing a line of code.",
    },
    {
      icon: "DraftingCompass",
      title: "Design",
      description:
        "Plan the architecture. API contracts, data models, component structure. A good plan saves ten refactorings later.",
    },
    {
      icon: "Code2",
      title: "Build",
      description:
        "Write clean, tested code. Small commits, meaningful PRs, and CI that catches mistakes before they ship.",
    },
    {
      icon: "Rocket",
      title: "Ship",
      description:
        "Deploy with confidence. Automated pipelines, monitoring, and rollback plans. If it's not in production, it's not done.",
    },
  ],
};

export const contact: ContactSection = {
  eyebrow: "Contact",
  heading: "Let's build something exceptional together.",
  summary:
    "Have a project in mind or just want to chat? I'd love to hear from you.",
  cta: "Send Message",
};

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export interface NavItem {
  href: string;
  label: string;
}

export const navLinks: NavItem[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#workflow", label: "Workflow" },
  { href: "#contact", label: "Contact" },
];

export const heroCta = {
  projects: "View Projects",
  resume: "Download Resume",
};

export const navResumeLabel = "Let's Connect";
