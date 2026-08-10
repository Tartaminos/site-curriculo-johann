import type { PageSource } from "@/domain/pages";
import type { PageSection } from "@/domain/sections";
import * as en from "@/site/content/en-US/resume";
import * as pt from "@/site/content/pt-BR/resume";

const languageOptions = {
  pt: [
    { locale: "pt-BR", label: "Português (Brasil)", href: "/", flagSrc: "/flags/br.svg", isCurrent: true },
    { locale: "en-US", label: "English (United States)", href: "/en/", flagSrc: "/flags/us.svg", isCurrent: false },
  ],
  en: [
    { locale: "pt-BR", label: "Português (Brasil)", href: "/", flagSrc: "/flags/br.svg", isCurrent: false },
    { locale: "en-US", label: "English (United States)", href: "/en/", flagSrc: "/flags/us.svg", isCurrent: true },
  ],
} as const;

const ptSections = [
  {
    id: "header", type: "site-header", variant: "standard", businessName: "Johann", homeHref: "/",
    navigation: pt.navigation, navigationLabel: "Navegação principal", mobileNavigationLabel: "Navegação móvel",
    menuLabel: "Menu", closeMenuLabel: "Fechar menu", languages: languageOptions.pt,
    languageNavigationLabel: "Selecionar idioma", action: pt.githubAction,
  },
  {
    id: "home", type: "hero", variant: "centered", eyebrow: "Software Engineer", title: "Johann Simon Hoffmann",
    role: "Engenheiro de Software | Backend | Java & Ruby on Rails",
    description: "Engenheiro de Software com mais de 5 anos de experiência em desenvolvimento backend e full stack, atuando em sistemas críticos, projetos internacionais e equipes dos Estados Unidos. Experiência com Java 17, gRPC, Ruby on Rails, SQL, AWS, React e testes automatizados.",
    actions: [],
    image: {
      src: "/images/johann.jpeg",
      width: 960,
      height: 1280,
      decorative: false,
      alt: "Retrato de Johann Simon Hoffmann usando fones de ouvido.",
      preload: true,
      sizes: "(max-width: 22rem) 48vw, 11rem",
    },
  },
  { id: "about", type: "about", variant: "text", isNavigable: true, title: "Sobre", paragraphs: pt.aboutParagraphs },
  { id: "experience", type: "experience", variant: "timeline", isNavigable: true, title: "Experiência profissional", items: pt.experiences },
  { id: "skills", type: "skills", variant: "groups", isNavigable: true, title: "Competências técnicas", items: pt.skillGroups },
  { id: "projects", type: "projects", variant: "grid", isNavigable: true, title: "Projetos em destaque", description: "Trabalhos que sintetizam desafios técnicos da minha trajetória.", items: pt.projects, repositoryLabel: "Repositório", liveLabel: "Projeto publicado", newWindowLabel: "abre em nova aba" },
  { id: "education", type: "education", variant: "list", isNavigable: true, title: "Formação", items: pt.education },
  { id: "contact", type: "contact", variant: "compact", isNavigable: true, title: "Vamos conversar", description: "Estou aberto a oportunidades profissionais e conversas sobre engenharia de software.", action: pt.whatsappAction },
  { id: "footer", type: "site-footer", variant: "compact", businessName: "Johann Simon Hoffmann", description: "Software Engineer", legalNotice: "Johann Simon Hoffmann. Todos os direitos reservados." },
] as const satisfies readonly PageSection[];

const enSections = [
  {
    id: "header", type: "site-header", variant: "standard", businessName: "Johann", homeHref: "/en/",
    navigation: en.navigation, navigationLabel: "Primary navigation", mobileNavigationLabel: "Mobile navigation",
    menuLabel: "Menu", closeMenuLabel: "Close menu", languages: languageOptions.en,
    languageNavigationLabel: "Select language", action: en.githubAction,
  },
  {
    id: "home", type: "hero", variant: "centered", eyebrow: "Software Engineer", title: "Johann Simon Hoffmann",
    role: "Backend | Java & Ruby on Rails",
    description: "Software Engineer with 5+ years of experience in backend and full-stack development, working on critical systems, international projects, and US-based teams. Experience with Java 17, gRPC, Ruby on Rails, SQL, AWS, React, and automated testing.",
    actions: [],
    image: {
      src: "/images/johann.jpeg",
      width: 960,
      height: 1280,
      decorative: false,
      alt: "Portrait of Johann Simon Hoffmann wearing headphones.",
      preload: true,
      sizes: "(max-width: 22rem) 48vw, 11rem",
    },
  },
  { id: "about", type: "about", variant: "text", isNavigable: true, title: "About", paragraphs: en.aboutParagraphs },
  { id: "experience", type: "experience", variant: "timeline", isNavigable: true, title: "Professional Experience", items: en.experiences },
  { id: "skills", type: "skills", variant: "groups", isNavigable: true, title: "Technical Skills", items: en.skillGroups },
  { id: "projects", type: "projects", variant: "grid", isNavigable: true, title: "Featured Projects", description: "Selected work that reflects technical challenges from my professional experience.", items: en.projects, repositoryLabel: "Repository", liveLabel: "Live project", newWindowLabel: "opens in a new tab" },
  { id: "education", type: "education", variant: "list", isNavigable: true, title: "Education", items: en.education },
  { id: "contact", type: "contact", variant: "compact", isNavigable: true, title: "Let's talk", description: "I am open to professional opportunities and conversations about software engineering.", action: en.whatsappAction },
  { id: "footer", type: "site-footer", variant: "compact", businessName: "Johann Simon Hoffmann", description: "Software Engineer", legalNotice: "Johann Simon Hoffmann. All rights reserved." },
] as const satisfies readonly PageSection[];

const alternateLanguages = { "pt-BR": "/", "en-US": "/en/", "x-default": "/" } as const;

export const portuguesePageSource = {
  id: "home-pt-BR", route: "/", title: "Início", explicitSections: ptSections,
  skipLinkLabel: "Pular para o conteúdo principal",
  seo: {
    title: "Johann Simon Hoffmann | Engenheiro de Software",
    description: "Engenheiro de Software com mais de 5 anos de experiência em backend e full stack, Java, Ruby on Rails, AWS, React e testes automatizados.",
    canonicalPath: "/", locale: "pt_BR", alternateLanguages, isIndexable: true,
  },
} as const satisfies PageSource;

export const englishPageSource = {
  id: "home-en-US", route: "/en/", title: "Home", explicitSections: enSections,
  skipLinkLabel: "Skip to main content",
  seo: {
    title: "Johann Simon Hoffmann | Software Engineer",
    description: "Software Engineer with 5+ years of backend and full-stack experience with Java, Ruby on Rails, AWS, React, and automated testing.",
    canonicalPath: "/en/", locale: "en_US", alternateLanguages, isIndexable: true,
  },
} as const satisfies PageSource;
