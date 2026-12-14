// All the words on the site live here, so sections only handle layout.

export const EMAIL = "07april.li@gmail.com";
export const RESUME = "/April_Li_Resume.pdf";

export const socials = [
  { name: "GitHub", href: "https://github.com/aprilli07" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/07aprilli" },
  { name: "Résumé", href: RESUME },
];

export const navLinks = [
  { href: "#about", name: "About" },
  { href: "#experience", name: "Experience" },
  { href: "#projects", name: "Projects" },
  { href: "#contact", name: "Contact" },
];

export const stats = [
  { value: "$6M", label: "Projected yearly savings from a platform I shipped" },
  { value: "99.9%", label: "Availability on Azure Kubernetes services" },
  { value: "15 hrs", label: "Saved every week by a GenAI agent I built" },
];

export type Role = {
  company: string;
  title: string;
  dates: string;
  kind: string;
  points: string[];
  skills: string[];
  link?: string;
};

export const experiences: Role[] = [
  {
    company: "AuxioAI",
    title: "AI Applications Developer",
    dates: "Oct 2026 – Dec 2026",
    kind: "Intelligent systems",
    points: [
      "Developed an LLM pipeline extracting structured job data from transcripts with 100% accuracy across 150 evaluated fields.",
      "Implemented caller recognition and customer history retrieval using PostgreSQL, identifying 72% of returning callers with secure tenant isolation.",
      "Built an automated LLM testing framework with deterministic scoring, adversarial testing, and regression detection.",
    ],
    skills: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "TypeScript", "OpenRouter"],
  },
  {
    company: "Ontario Power Generation",
    title: "Software Developer",
    dates: "May 2026 – Dec 2026",
    kind: "Enterprise & project office applications",
    points: [
      "Delivered ConstHub, a cloud-based reporting platform, cutting manual work 5x with $6M/year in projected savings.",
      "Deployed containerized microservices on Azure Kubernetes with autoscaling and CI/CD, maintaining 99.9% availability.",
      "Designed schema-driven forms and REST APIs supporting digital signatures, approval automation, and PDF generation.",
      "Developed a tool-calling GenAI agent integrating enterprise tools via MCP, automating form filling and natural-language queries to save 15 hrs/wk.",
      "Migrated 10K+ legacy forms and aggregated 250K+ records into interactive safety and compliance analytics.",
    ],
    skills: ["TypeScript", "React", "C#", "ASP.NET Core", "Azure", "Docker", "Kubernetes", "LiteLLM", "OpenAI SDK"],
  },
  {
    company: "Accelerate Alberta",
    title: "Software Developer",
    dates: "Jan 2026 – Mar 2026",
    kind: "Web development",
    points: [
      "Delivered a production onboarding platform using Next.js and TypeScript, increasing online submissions by ~35%.",
      "Achieved a 95+ Lighthouse score and cut page load times from 3s to 1.2s through rendering and asset optimizations.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Resend", "Vercel"],
    link: "https://acceleratealberta.ca",
  },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  link?: string;
  visual: string;
  tone: string;
};

export const projects: Project[] = [
  {
    title: "Tangent",
    category: "AI · Content discovery",
    description:
      "An AI content discovery engine that maps 200K concepts and recommends where your curiosity should go next.",
    tech: ["Java", "Spring Boot", "Python", "FastAPI", "Kafka", "PostgreSQL", "pgvector", "LightGBM", "Terraform", "AWS", "React Native"],
    github: "https://github.com/aprilli07/tangent",
    visual: "graph",
    tone: "#d9ebe2",
  },
  {
    title: "Earnings Voice Alpha",
    category: "ML · Stock return prediction",
    description:
      "Turning how executives sound on earnings calls into signals for predicting stock returns.",
    tech: ["Python", "PyTorch", "Whisper", "pyannote", "openSMILE", "FinBERT", "LightGBM", "DuckDB"],
    github: "https://github.com/aprilli07/earnings-voice-alpha",
    visual: "earnings",
    tone: "#f3e6bd",
  },
  {
    title: "CityWatch",
    category: "AI · HackCanada 2026",
    description:
      "AI-powered infrastructure monitoring and prediction, built for the places we call home.",
    tech: ["Python", "TypeScript", "React Native", "TensorFlow", "OpenCV", "FastAPI", "PostGIS"],
    github: "https://github.com/aprilli07/CityWatch",
    visual: "city",
    tone: "#cbd0bb",
  },
  {
    title: "NutriLens",
    category: "Mobile · Technova 2025",
    description:
      "A barcode-scanning mobile app that checks food against your dietary needs, built with a team of four.",
    tech: ["React Native", "TypeScript", "Expo", "Node.js", "MySQL", "Gemini API"],
    github: "https://github.com/aprilli07/NutriLens",
    visual: "nutrition",
    tone: "#d6b8eb",
  },
  {
    title: "MailGest",
    category: "AI · Productivity",
    description:
      "An AI-powered web app that summarizes your emails and sorts them by priority.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Redis", "GCP", "Gemini API"],
    github: "https://github.com/aprilli07/MailGest",
    link: "https://mail-gest.vercel.app/",
    visual: "mail",
    tone: "#cfe0f5",
  },
  {
    title: "Guess Who",
    category: "Java · Desktop game",
    description:
      "The classic character-guessing board game, rebuilt from scratch for the desktop.",
    tech: ["Java", "Swing", "AWT"],
    github: "https://github.com/aprilli07/GuessWho",
    visual: "game",
    tone: "#f5d4c4",
  },
];
