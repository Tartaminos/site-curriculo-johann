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
  { id: "about-link", label: "Sobre", href: "#about" },
  { id: "experience-link", label: "Experiência", href: "#experience" },
  { id: "skills-link", label: "Stack", href: "#skills" },
  { id: "projects-link", label: "Projetos", href: "#projects" },
  { id: "education-link", label: "Formação", href: "#education" },
  { id: "contact-link", label: "Contato", href: "#contact" },
] as const satisfies readonly NavigationItem[];

export const githubAction = {
  id: "github",
  label: "GitHub",
  href: GITHUB_URL,
  kind: "external",
  newWindowLabel: "abre em nova aba",
} as const satisfies Action;

export const whatsappAction = {
  id: "whatsapp",
  label: "Contato via WhatsApp",
  href: WHATSAPP_URL,
  kind: "external",
  newWindowLabel: "abre em nova aba",
} as const satisfies Action;

export const aboutParagraphs = [
  "Atuo há mais de 5 anos no desenvolvimento de software, com experiência backend e full stack em sistemas críticos. Minha trajetória inclui aproximadamente 3 anos com Ruby on Rails e 2 anos com Java 17 e gRPC.",
  "Participei de equipes de clientes dos Estados Unidos, com comunicação profissional diária em inglês, desenvolvimento em cloud e uma rotina orientada a testes automatizados, code review e qualidade de entrega.",
  "Também coordenei uma equipe de desenvolvedores, apoiando priorização, distribuição de trabalho, mentoria e resposta a incidentes em produção.",
] as const;

export const experiences = [
  {
    id: "qat-global",
    company: "QAT Global",
    role: "Advanced Programmer Analyst",
    startDate: "jul. 2022",
    endDate: "ago. 2026",
    location: "Estados Unidos",
    workModel: "Remoto",
    summary:
      "Alocação em equipes de clientes dos Estados Unidos, com comunicação profissional diária em inglês.",
    achievements: [
      "Desenvolvimento de fluxos backend ponta a ponta por aproximadamente 2 anos com Java 17 e gRPC, integrando frontend, feature flags, Hibernate e um novo microsserviço.",
      "Criação e evolução de stored procedures e proposta de uma view reutilizável para simplificar acesso a dados.",
      "Migração individual de 4 a 5 módulos de ExtJS para React em aproximadamente 3 meses.",
      "Análise e refatoração de fluxos com estruturas de milhões de nós, identificando riscos de performance e manutenibilidade.",
      "Implementação de migração ETL serverless com 3 AWS Lambdas, S3, IAM, CloudWatch e DynamoDB, além de microsserviço Ruby integrado aos serviços AWS.",
      "Manutenção de cobertura unitária mínima de 90% e participação recorrente em code reviews.",
    ],
  },
  {
    id: "etica-ti-coordinator",
    company: "Ética TI",
    role: "Coordenador de Equipe / Desenvolvedor Full Stack",
    startDate: "jul. 2021",
    endDate: "jul. 2022",
    summary: "Coordenação de uma equipe de 3 desenvolvedores e atuação em sistemas críticos.",
    achievements: [
      "Apoio ao Product Owner na priorização, distribuição de tarefas, code review e acompanhamento de entregas.",
      "Mentoria de profissional aprendiz em Ruby on Rails.",
      "Plantão em regime de sobreaviso, investigação de incidentes com Datadog e análise de causa raiz.",
      "Correção de falhas em jobs e integrações, incluindo incidentes de comunicação com SAP.",
    ],
  },
  {
    id: "etica-ti-developer",
    company: "Ética TI",
    role: "Desenvolvedor Full Stack",
    startDate: "set. 2019",
    endDate: "jul. 2021",
    summary:
      "Desenvolvimento de sistemas de controle fabril e rastreabilidade para o agronegócio, incluindo uma implantação em 27 fábricas.",
    achievements: [
      "Desenvolvimento com Ruby on Rails, JavaScript, SQL, REST APIs, Active Record e Sidekiq.",
      "Criação e manutenção de jobs assíncronos e otimização de consultas, com SQL puro quando necessário.",
      "Contato direto com usuários e áreas de negócio e suporte a sistemas críticos em produção.",
    ],
  },
] as const satisfies readonly ProfessionalExperience[];

export const skillGroups = [
  { id: "backend", name: "Backend", items: ["Java 17", "Ruby", "Ruby on Rails", "gRPC", "REST APIs", "Microsserviços", "Hibernate", "Active Record", "Sidekiq", "Redis"] },
  { id: "data", name: "Dados", items: ["SQL", "PostgreSQL", "Oracle", "MySQL", "DynamoDB", "Stored procedures", "Views", "Otimização de queries"] },
  { id: "cloud", name: "Cloud e ferramentas", items: ["AWS Lambda", "S3", "IAM", "CloudWatch", "Docker", "Git", "Maven", "Gradle", "Swagger / OpenAPI"] },
  { id: "frontend", name: "Frontend", items: ["React", "JavaScript", "Hooks", "Context API", "ExtJS"] },
  { id: "quality", name: "Qualidade e engenharia", items: ["JUnit", "RSpec", "Jest", "Testes unitários", "Code review", "Análise de causa raiz", "Cobertura mínima de 90%", "Feature flags", "Padrão Factory"] },
] as const satisfies readonly SkillGroup[];

export const projects = [
  {
    id: "protocol-comparison",
    name: "Comparação de Desempenho entre REST, GraphQL e gRPC",
    description:
      "Trabalho acadêmico que compara o desempenho dos três protocolos em uma aplicação monolítica Java.",
    technologies: ["Java", "REST", "GraphQL", "gRPC"],
    highlights: ["Comparação orientada por medição", "Análise de trade-offs de comunicação"],
  },
  {
    id: "serverless-etl",
    name: "Migração ETL serverless",
    description:
      "Fluxo de migração construído com três funções AWS Lambda e integração com armazenamento, observação e banco NoSQL.",
    technologies: ["AWS Lambda", "S3", "IAM", "CloudWatch", "DynamoDB", "Ruby"],
    highlights: ["Pipeline serverless", "Integração de microsserviço Ruby com serviços AWS"],
  },
  {
    id: "extjs-react-migration",
    name: "Migração de módulos ExtJS para React",
    description:
      "Migração individual de 4 a 5 módulos legados para React em aproximadamente três meses.",
    technologies: ["React", "JavaScript", "ExtJS", "Feature flags", "SDD", "Agentes de IA"],
    highlights: [
      "Evolução incremental",
      "Continuidade funcional durante a migração",
      "Desenvolvimento orientado por especificações (SDD) com apoio de agentes de IA",
    ],
  },
] as const satisfies readonly TechnicalProject[];

export const education = [
  { id: "mba", institution: "Universidade de São Paulo — USP/ESALQ", course: "MBA em Engenharia de Software", endDate: "Concluído em junho de 2026" },
  { id: "unesp", institution: "UNESP", course: "Bacharelado em Educação Física", startDate: "2013", endDate: "2017" },
] as const satisfies readonly EducationEntry[];
