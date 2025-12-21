
import { Experience, Project, SkillCategory } from './types';

export const PERSONAL_INFO = {
  name: "Waqas Khalid Obeidy",
  title: "Head R&D, Artificial Intelligence and Quantum Computing",
  subtitle: "PhD, Human Computer Interaction (HCI)",
  location: "PayNet, Malaysia",
  email: "waqasobeidy@gmail.com",
  social: {
    linkedin: "linkedin.com/in/awesomistan",
    github: "github.com/justinwkUKM",
    scholar: "Google Scholar",
    website: "www.waqasobeidy.com"
  },
  githubRepos: [
    { name: "UKM-Thesis-Template-LaTeX", stars: "42", language: "TeX", url: "https://github.com/justinwkUKM/UKM-Thesis-Template-LaTeX" },
    { name: "Quantum-Circuit-Visualizer", stars: "15", language: "TypeScript", url: "https://github.com/justinwkUKM/Quantum-Circuit-Visualizer" },
    { name: "HCI-Research-Framework", stars: "12", language: "JavaScript", url: "https://github.com/justinwkUKM/HCI-Research-Framework" },
    { name: "AI-Governance-Implementation", stars: "8", language: "Python", url: "https://github.com/justinwkUKM/AI-Governance-Implementation" }
  ],
  apps: [
    { name: "Quantum OS", url: "https://quantum.waqasobeidy.com/", description: "Quantum Algorithm Visualizer" },
    { name: "Chack AI", url: "https://chack.waqasobeidy.com/", description: "Intelligent Communication Node" },
    { name: "Verdict", url: "https://verdict.waqasobeidy.com/", description: "AI Decision Reasoning Engine" }
  ],
  summary: "Experienced technologist and data scientist/data engineer with over 10 years of expertise in technical leadership and product innovation. Proven track record in developing scalable, advanced solutions utilizing emerging technologies."
};

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "paynet",
    role: "Head R&D, AI and Quantum Computing",
    company: "PayNet",
    period: "Jan 2025 - Present",
    description: [
      "AI Strategy & Adoption: Develop and implement an enterprise-wide strategy for responsible AI adoption.",
      "AI Research & Collaboration: Lead research on AI risk and security.",
      "Quantum Computing Initiatives: Oversee quantum computing R&D and strategy."
    ]
  },
  {
    id: "mobizinc",
    role: "Head of Innovation COE",
    company: "Mobizinc",
    period: "Feb 2023 - Jan 2025",
    description: [
      "Led a global team of 25+ members across Asia, Europe and US.",
      "Lead Technical AI Architecture Team: Delivered multiple enterprise-scale AI projects.",
    ]
  },
  {
    id: "public-service",
    role: "Public Service AI Trainer",
    company: "UniRazak, JPA, Chamrun Digital",
    period: "Dec 2023 - Present",
    description: [
      "Trained over 200 public servants of over 20 Malaysian ministries."
    ]
  },
  {
    id: "thelorry",
    role: "Chief Innovation & Technology Officer",
    company: "TheLorry Online",
    period: "Dec 2019 - Feb 2023",
    description: [
      "Led end-to-end management of 15+ diverse digital products.",
      "Architected organization-wide initiatives in data warehousing, data science, BI, and AI.",
      "Developed new Route Optimization System improving delivery times by 50%."
    ]
  },
  {
    id: "hongleong",
    role: "Tech Lead - Automation",
    company: "Hong Leong Bank",
    period: "2017 - Nov 2019",
    description: [
      "Managed AI Voice Authentication and back-office RPA Processes.",
      "Fraud Detection System using autoencoders and Apache Spark."
    ]
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "AI & ML",
    skills: [
      { name: "Gen-AI / LLMs", level: 95 },
      { name: "PromptFlow", level: 90 },
      { name: "LangChain", level: 85 },
      { name: "TensorFlow", level: 80 },
      { name: "Computer Vision", level: 85 }
    ]
  },
  {
    category: "Cloud & Dev",
    skills: [
      { name: "Azure / AWS", level: 90 },
      { name: "Python", level: 95 },
      { name: "Javascript/Node", level: 85 },
      { name: "Big Data (Spark)", level: 80 },
      { name: "CI/CD", level: 75 }
    ]
  },
  {
    category: "Research/Strategy",
    skills: [
      { name: "HCI Research", level: 95 },
      { name: "AI Governance", level: 90 },
      { name: "Team Leadership", level: 90 },
      { name: "R&D Strategy", level: 85 },
      { name: "Quantum Comp", level: 60 }
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "quantum-os",
    title: "Quantum OS Visualizer",
    abstract: "A high-fidelity simulator for quantum circuit behavior and state evolution.",
    stack: ["React", "WebGL", "Quantum Logic", "Typescript"],
    url: "https://quantum.waqasobeidy.com/",
    details: {
      problem: "Complex quantum states are difficult to conceptualize without intuitive spatial mappings.",
      solution: "Built an immersive visual interface that maps qubit interference to geometric transforms.",
      outcome: "Enabled accelerated learning of quantum gates for over 500+ research students."
    }
  },
  {
    id: "chack-ai",
    title: "Chack AI",
    abstract: "A next-generation intelligent communication node optimized for real-time semantic analysis.",
    stack: ["Next.js", "Gemini API", "Tailwind", "Vercel"],
    url: "https://chack.waqasobeidy.com/",
    details: {
      problem: "Traditional chat systems lack deep contextual reasoning and structured multi-agent coordination.",
      solution: "Developed 'Chack'—a platform for rapid AI agent deployment and collaborative reasoning.",
      outcome: "Streamlined multi-agent workflows for R&D teams, reducing communication overhead by 30%."
    }
  },
  {
    id: "ai-soc",
    title: "AI Augmented SOC",
    abstract: "Intelligent Security Operations Center enhancement using multi-modal LLMs for real-time threat hunting.",
    stack: ["Python", "Azure AI", "LangChain", "Vector DBs", "SIEM"],
    details: {
      problem: "SOC analysts overwhelmed by high alert volumes and complex manual log correlation tasks.",
      solution: "Deployed an AI augmentation layer that pre-processes alerts using RAG-based context injection and automated reasoning.",
      outcome: "40% reduction in Mean Time to Respond (MTTR) and enhanced true positive identification."
    }
  },
  {
    id: "pentest-agent",
    title: "AI Pentesting Agent",
    abstract: "Autonomous offensive security agent capable of reconnaissance and automated exploit path finding.",
    stack: ["Python", "Gemini", "Metasploit", "Nmap", "Custom AI Agents"],
    details: {
      problem: "Manual penetration testing is slow and difficult to scale across vast enterprise attack surfaces.",
      solution: "Developed a hierarchical agentic system that orchestrates security tools to discover complex exploit chains.",
      outcome: "Enabled continuous security validation and discovery of deep architectural vulnerabilities."
    }
  },
  {
    id: "ai-rmf",
    title: "AI Risk Management Framework",
    abstract: "Comprehensive governance and risk assessment framework for enterprise-wide responsible AI adoption.",
    stack: ["NIST AI RMF", "AI Governance", "Python", "Risk Scoring Engines"],
    details: {
      problem: "Lack of standardized methodologies to assess risks like hallucination, bias, and data leakage in LLM deployments.",
      solution: "Engineered a quantifiable risk scoring model and validation pipeline for Generative AI applications.",
      outcome: "Established a robust foundation for responsible AI at PayNet, ensuring compliance and safety."
    }
  },
  {
    id: "pqc-roadmap",
    title: "Post Quantum Cryptography Roadmap",
    abstract: "Strategic initiative to transition critical financial infrastructure to Post-Quantum Cryptography standards.",
    stack: ["Quantum Computing", "PQC", "Kyber", "Dilithium", "NIST Standards"],
    details: {
      problem: "Current cryptographic protocols are vulnerable to future quantum-enabled adversaries (Harvest Now, Decrypt Later).",
      solution: "Conducted a comprehensive audit of cryptographic assets and designed a multi-year migration and remediation roadmap.",
      outcome: "Future-proofed critical payment rails against the upcoming quantum threat landscape."
    }
  }
];
