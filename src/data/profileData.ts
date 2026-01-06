export interface Project {
  client: string | null;
  achievements: string[];
  tags: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  projects: Project[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  period: string;
}

export interface Skills {
  aiml: string[];
  backend: string[];
  data: string[];
  frontend: string[];
  practices: string[];
}

export interface Contact {
  email: string;
  linkedin: string;
}

export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  contact: Contact;
  summary: string;
  skills: Skills;
  experience: Experience[];
  education: Education;
  certifications: string[];
  interests: string[];
}

export const profileData: ProfileData = {
  name: "Aleric Cusher",
  title: "AI Engineer at Infraspec",
  tagline: "Building Reliable LLM Features for Real Users",
  location: "Bengaluru, Karnataka, India",

  contact: {
    email: "cusheraleric@gmail.com",
    linkedin: "https://www.linkedin.com/in/aleric-cusher",
  },

  summary: "I build production ready AI features — from problem framing and applied LLM design (prompts, chaining, context, model selection) to backend/frontend implementation and stakeholder validation.",

  skills: {
    aiml: [
      "LLM Design & Architecture",
      "Prompt Engineering",
      "Model Selection & Migration",
      "RAG Systems",
      "Agentic Workflows",
      "Context Management",
      "Evaluation Frameworks",
      "Cost Optimization",
    ],
    backend: [
      "Python",
      "Django",
      "Ruby on Rails",
      "API Development",
      "Celery",
      "PostgreSQL",
    ],
    data: [
      "Databricks",
      "Unity Catalog",
      "Hive Metastore",
      "Data Pipelines",
      "ETL/ELT",
      "SQL",
    ],
    frontend: [
      "React",
      "JavaScript",
      "Full-stack Development",
    ],
    practices: [
      "Test-Driven Development (TDD)",
      "Software Design Patterns",
      "CI/CD",
      "Performance Optimization",
      "Code Quality Best Practices",
      "Agile Development",
    ],
  },

  experience: [
    {
      company: "Infraspec",
      role: "Software Engineer",
      period: "February 2024 - Present",
      duration: "2 years",
      location: "Bengaluru, Karnataka, India",
      projects: [
        {
          client: "EdTech Client (US-based)",
          achievements: [
            "Designed and shipped production AI systems for student writing workflows, owning applied LLM architecture (prompt design, chaining, context management), evaluation, and full backend implementation.",
            "Built an agentic essay-evaluation system generating rubric-aligned scores and guided feedback, automating large parts of teacher review while preserving assessment consistency.",
            "Implemented reusable, multi-step LLM workflows to guide students through structured writing tasks, including parallel execution, input/output splitting, and aggregation.",
            "Led model selection and migration by building a task-specific evaluation framework and cost-aware pipelines (batching, parallelism), moving production features from Anthropic Sonnet to LLaMA 4 Maverick.",
            "Developed an internal dSAT question-generation system supporting configurable skills, difficulty levels, subjects, and subtopics, enabling scalable and consistent question creation.",
            "Worked closely with domain experts, designers, and engineers to validate outputs and integrate AI features into the live platform.",
          ],
          tags: ["LLM Design", "Python", "Prompt Engineering", "Evaluation", "Model Migration"],
        },
        {
          client: "Fintech Client (Large Indian Brokerage)",
          achievements: [
            "Owned and optimized the Databricks data platform, enabling self-serve analytics workflows and reducing operational and ticket-driven support across teams.",
            "Led a large-scale migration from Hive Metastore to Unity Catalog, migrating ~2,000 tables (~95 TB), improving governance, and cleaning up unused jobs and data to reduce costs.",
            "Standardized data access and compute management processes, improving consistency and reducing onboarding friction for analytics and data science teams.",
            "Built a reusable DS/ML pipeline template with CI/CD, observability, and code-quality best practices, reducing deployment time from multiple days to a few hours.",
            "Developed backend systems to expose ML models via APIs and created a Databricks-based data tagging system for KYC image-validation model training under tight timelines.",
          ],
          tags: ["Databricks", "Unity Catalog", "Data Engineering", "ML Pipelines", "Python"],
        },
      ],
    },
    {
      company: "GRU",
      role: "Intern",
      period: "October 2023 - December 2023",
      duration: "3 months",
      location: "Bengaluru, Karnataka, India",
      projects: [
        {
          client: null,
          achievements: [
            "Applied Test-Driven Development (TDD) principles, implementing the Red-Green-Refactor cycle, Single Responsibility Principle and upholding the 3 Rules of Simple Design.",
            "Gained expertise in testing methodologies, emphasizing the importance of testing, with hands-on experience in mocking and spying.",
            "Led the development of an efficient report generation workflow, showcasing a practical application of acquired skills.",
            "Used technologies like Django, Celery, PostgreSQL and SuperAGI.",
            "Made a valuable contribution to SuperAGI by fixing a bug related to agent pausing during rate limit or try-again errors.",
          ],
          tags: ["Django", "TDD", "Celery", "PostgreSQL", "SuperAGI"],
        },
      ],
    },
  ],

  education: {
    institution: "St. Joseph's College (Autonomous)",
    degree: "B.Sc. MEC",
    field: "Mathematics, Electronics and Computer Science",
    period: "June 2019 - August 2022",
  },

  certifications: [
    "Machine Learning with Python - From Linear Models to Deep Learning",
    "Artificial Intelligence Workshop",
    "Data Science Workshop",
    "Ethical Hacking - WAC, IITB",
    "Technical Support Fundamentals",
  ],

  interests: [
    "Slacklining",
  ],
};
