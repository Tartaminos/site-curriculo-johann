import type {
  Action,
  EducationEntry,
  NavigationItem,
  ProfessionalExperience,
  SkillGroup,
  TechnicalProject,
} from "@/domain/content";
import { GITHUB_URL, WHATSAPP_URL } from "@/site/content/professional-links";

export const navigation = [
  { id: "about-link", label: "About", href: "#about" },
  { id: "experience-link", label: "Experience", href: "#experience" },
  { id: "skills-link", label: "Stack", href: "#skills" },
  { id: "projects-link", label: "Projects", href: "#projects" },
  { id: "education-link", label: "Education", href: "#education" },
  { id: "contact-link", label: "Contact", href: "#contact" },
] as const satisfies readonly NavigationItem[];

export const githubAction = {
  id: "github",
  label: "GitHub",
  href: GITHUB_URL,
  kind: "external",
  newWindowLabel: "opens in a new tab",
} as const satisfies Action;

export const whatsappAction = {
  id: "whatsapp",
  label: "Contact via WhatsApp",
  href: WHATSAPP_URL,
  kind: "external",
  newWindowLabel: "opens in a new tab",
} as const satisfies Action;

export const aboutParagraphs = [
  "I have 5+ years of software development experience, working across backend and full-stack roles on critical systems. My background includes approximately 3 years with Ruby on Rails and 2 years with Java 17 and gRPC.",
  "I have worked with US client teams, communicating professionally in English every day and delivering cloud-based software through automated testing, code review, and quality-focused engineering practices.",
  "I have also coordinated a development team, supporting prioritization, work allocation, mentoring, and production incident response.",
] as const;

export const experiences = [
  {
    id: "qat-global",
    company: "QAT Global",
    role: "Advanced Programmer Analyst",
    startDate: "Jul 2022",
    endDate: "Aug 2026",
    location: "United States",
    workModel: "Remote",
    summary: "Staff augmentation for US client teams with daily professional communication in English.",
    achievements: [
      "Built end-to-end backend workflows for approximately 2 years with Java 17 and gRPC, integrating frontend code, feature flags, Hibernate, and a new microservice.",
      "Created and evolved stored procedures and proposed a reusable view to simplify data access.",
      "Independently migrated 4 to 5 modules from ExtJS to React in approximately 3 months.",
      "Analyzed and refactored workflows operating on structures with millions of nodes, identifying performance and maintainability risks.",
      "Implemented a serverless ETL migration with 3 AWS Lambda functions, S3, IAM, CloudWatch, and DynamoDB, plus a Ruby microservice integrated with AWS services.",
      "Maintained at least 90% unit test coverage and participated regularly in code reviews.",
    ],
  },
  {
    id: "etica-ti-coordinator",
    company: "Ética TI",
    role: "Team Coordinator / Full-Stack Developer",
    startDate: "Jul 2021",
    endDate: "Jul 2022",
    summary: "Coordinated a team of 3 developers while contributing to critical systems.",
    achievements: [
      "Supported the Product Owner with prioritization, task allocation, code reviews, and delivery tracking.",
      "Mentored an apprentice developer in Ruby on Rails.",
      "Joined the on-call rotation, investigated incidents with Datadog, and performed root cause analysis.",
      "Fixed failures in jobs and integrations, including incidents involving SAP communication.",
    ],
  },
  {
    id: "etica-ti-developer",
    company: "Ética TI",
    role: "Full-Stack Developer",
    startDate: "Sep 2019",
    endDate: "Jul 2021",
    summary: "Developed factory control and agribusiness traceability systems, including a deployment across 27 factories.",
    achievements: [
      "Developed software with Ruby on Rails, JavaScript, SQL, REST APIs, Active Record, and Sidekiq.",
      "Built and maintained asynchronous jobs and optimized queries, using raw SQL when appropriate.",
      "Worked directly with users and business teams and supported critical production systems.",
    ],
  },
] as const satisfies readonly ProfessionalExperience[];

export const skillGroups = [
  { id: "backend", name: "Backend", items: ["Java 17", "Ruby", "Ruby on Rails", "gRPC", "REST APIs", "Microservices", "Hibernate", "Active Record", "Sidekiq", "Redis"] },
  { id: "data", name: "Data", items: ["SQL", "PostgreSQL", "Oracle", "MySQL", "DynamoDB", "Stored procedures", "Views", "Query optimization"] },
  { id: "cloud", name: "Cloud and tools", items: ["AWS Lambda", "S3", "IAM", "CloudWatch", "Docker", "Git", "Maven", "Gradle", "Swagger / OpenAPI"] },
  { id: "frontend", name: "Frontend", items: ["React", "JavaScript", "Hooks", "Context API", "ExtJS"] },
  { id: "quality", name: "Quality and engineering", items: ["JUnit", "RSpec", "Jest", "Unit testing", "Code review", "Root cause analysis", "90% minimum coverage", "Feature flags", "Factory pattern"] },
] as const satisfies readonly SkillGroup[];

export const projects = [
  {
    id: "protocol-comparison",
    name: "REST, GraphQL, and gRPC Performance Comparison",
    description: "Academic project comparing the performance of the three protocols in a Java monolithic application.",
    technologies: ["Java", "REST", "GraphQL", "gRPC"],
    highlights: ["Measurement-driven comparison", "Communication trade-off analysis"],
  },
  {
    id: "serverless-etl",
    name: "Serverless ETL migration",
    description: "Migration workflow built with three AWS Lambda functions and integrations for storage, observability, and NoSQL persistence.",
    technologies: ["AWS Lambda", "S3", "IAM", "CloudWatch", "DynamoDB", "Ruby"],
    highlights: ["Serverless pipeline", "Ruby microservice integrated with AWS services"],
  },
  {
    id: "extjs-react-migration",
    name: "ExtJS to React module migration",
    description: "Independent migration of 4 to 5 legacy modules to React in approximately three months.",
    technologies: ["React", "JavaScript", "ExtJS", "Feature flags", "SDD", "AI agents"],
    highlights: [
      "Incremental modernization",
      "Functional continuity throughout migration",
      "Spec-driven development (SDD) with support from AI agents",
    ],
  },
] as const satisfies readonly TechnicalProject[];

export const education = [
  { id: "mba", institution: "University of São Paulo — USP/ESALQ", course: "MBA in Software Engineering", endDate: "Completed in June 2026" },
  { id: "unesp", institution: "UNESP", course: "Bachelor's Degree in Physical Education", startDate: "2013", endDate: "2017" },
] as const satisfies readonly EducationEntry[];
