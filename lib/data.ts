export const profile = {
  name: "Harsh Bhuteja",
  title: "AI-Integrated Full Stack Developer",
  location: "West Delhi, India",
  email: "harshbhuteja56@gmail.com",
  phone: "+91 9711144913",
  github: "https://github.com/cr-harsh",
  linkedin: "https://www.linkedin.com/in/harsh-bhuteja-063371249/",
  resumeUrl: "/resume.pdf",
  summary:
    "I build full-stack products that think. My work sits at the intersection of the MERN stack and applied generative AI — RAG pipelines, LLM agents, and vector search — turning language models into software people can actually rely on.",
  tagline: "I ship full-stack apps, then I teach them to reason.",
};

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    label: "Frontend",
    items: ["React.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "FastAPI"],
  },
  {
    label: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    label: "Generative AI",
    items: [
      "LangChain",
      "Groq API",
      "Hugging Face",
      "RAG",
      "FAISS",
      "Embeddings",
      "AI Agents",
    ],
  },
  {
    label: "Tooling",
    items: ["Git", "GitHub", "Postman", "VS Code", "Streamlit", "npm"],
  },
];

export type Project = {
  slug: string;
  name: string;
  description: string;
  points: string[];
  stack: string[];
  github: string;
  live?: string;
  image: string;
  status: "Live" | "Shipped";
};

export const projects: Project[] = [
  {
    slug: "ai-resume-analyzer",
    name: "AI Resume Analyzer",
    description:
      "An AI-powered resume analysis platform that scores resumes against real job descriptions and tells you exactly what to fix.",
    points: [
      "Built PDF parsing, job-description matching, and ATS scoring on a MERN + Python + LangChain + Groq stack.",
      "Generates personalized, actionable improvement suggestions instead of a flat score.",
      "REST APIs backed by MongoDB persist analysis history for every upload.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Python", "LangChain", "Groq"],
    github: "https://github.com/cr-harsh/ai-resume-analyzer2",
    live : "https://ai-resume-analyzer2-seven.vercel.app" ,
    image: "/projects/ai-resume-analyzer.png",
    status: "Shipped",
  },
  {
    slug: "ai-interview-coach",
    name: "AI Interview Assistant",
    description:
      "A mock-interview platform that reads your resume and a target job description, then interviews you like the role actually would.",
    points: [
      "Generates personalized interview questions straight from resume + job description pairs.",
      "LangChain + Groq LLM evaluate answers in real time, adapting the interview flow to your responses.",
      "Scalable MERN APIs handle sessions, scoring, and performance tracking end-to-end.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Python", "LangChain", "Groq"],
    github: "https://github.com/cr-harsh/ai-interview-coach",
    live: "https://ai-interview-coach-one-roan.vercel.app",
    image: "/projects/ai-interview-coach.png",
    status: "Live",
  },
  {
    slug: "ai-knowledge-hub",
    name: "AI Knowledge Hub",
    description:
      "Upload a PDF, chat with it. A full-stack RAG document assistant with real authentication and a production-shaped backend.",
    points: [
      "MERN backend with JWT auth, document management, and persistent chat history.",
      "A dedicated FastAPI microservice handles PDF processing and AI inference.",
      "Semantic search via LangChain, Hugging Face embeddings, and FAISS feeds a Groq LLM for context-aware answers.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "FastAPI", "LangChain", "FAISS", "Groq"],
    github: "https://github.com/cr-harsh/AiKnowledgeHub",
    live: "https://ai-knowledge-hub-eight.vercel.app",
    image: "/projects/ai-knowledge-hub.png",
    status: "Live",
  },
];

export const education = {
  degree: "B.Tech in Artificial Intelligence & Data Science",
  institution: "Dr. Akhilesh Das Gupta Institute of Professional Studies (ADGIPS)",
  duration: "2023 — 2027",
  cgpa: "8.1 / 10",
};

export const certifications = [
  {
    name: "AI Practitioner",
    issuer: "IBM SkillsBuild",
  },
  {
    name: "Foundations of Prompt Engineering",
    issuer: "Amazon Web Services (AWS)",
  },
];

export const achievements = [
  {
    title: "3 production-shaped AI products shipped solo",
    detail:
      "Designed, built, and deployed three full-stack RAG/LLM applications end-to-end — frontend, backend, auth, and AI inference layer — without a team.",
  },
  {
    title: "Applied RAG before it was a résumé buzzword",
    detail:
      "Built real retrieval pipelines with FAISS and Hugging Face embeddings, not just LLM API wrappers — understands the systems underneath the prompt.",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
