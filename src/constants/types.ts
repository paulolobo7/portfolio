import { IconType } from "react-icons"

/** Idiomas suportados pelo portfólio */
export type Locale = "pt-BR" | "en"

export interface NavLink {
  /** Rota do React Router (ex.: "/projetos") */
  to: string
  label: string
  /** Aparece também na fileira de atalhos do celular */
  mobileShortcut?: boolean
}

export interface Profile {
  name: string
  /** Palavra destacada em violeta na saudação ("Olá, eu sou o Paulo") */
  firstName: string
  role: string
  bio: string
  photo: string
  photoAlt: string
  location: string
  /** Link do currículo. Sem ele, o botão "Baixar CV" não aparece. */
  cvUrl?: string
}

export interface Education {
    id: number
    institution: string
    curso: string
    date: string
    description: string
}

export interface Experience {
    id: number
    empresa: string
    cargo: string
    date?: string
    description: string
    skills: string[]
}

export interface Projects {
    id: number
    title: string
    description: string
    skills: string[]
    /** Selo acima do título, ex.: "No ar" */
    status?: string
    link?: string
    repositories?: { label: string; href: string }[]
    /** Endereço aberto no modal de visualização */
    iframeUrl?: string
    img?: string
    imgAlt?: string
}

export interface CallToAction {
    title: string
    text: string
    href: string
    label: string
}

export interface SocialMedia {
    name: string
    href: string
    icon: IconType
}

export interface Certification {
    id: number
    name: string
    institution: string
    date: string
    link?: string
    img?: string
    hours?: string
    description?: string
    /** Assuntos do certificado, mostrados como tags */
    topics?: string[]
}
export interface SectionHeading {
  eyebrow: string
  title: string
  /** Trecho final do título, em violeta */
  highlight: string
  subtitle?: string
}

export interface Tool {
  name: string
  /** Logo oficial; sem ele, mostra o monograma */
  icon?: IconType
  mark: string
}

export interface ServiceArea {
  id: string
  label: string
  icon: IconType
  description: string
  /** Onde a frente foi usada na prática */
  usedAt: string
  tools: Tool[]
}

export interface AboutPhoto {
  src: string
  alt: string
  badge: string
  /** Destaque azul em vez do gradiente */
  highlight?: boolean
}

export interface AboutSkillGroup {
  title: string
  icon: IconType
  items: string
  highlight?: boolean
}

export interface About {
  paragraphs: string[]
  photos: AboutPhoto[]
  badge: { value: string; label: string }
  skillGroups: AboutSkillGroup[]
}

export interface Contact {
  /** Título em três partes: o meio fica em violeta */
  title: [string, string, string]
  text: string
  email: string
}

/** Textos de interface (botões, rótulos de acessibilidade, estados) de um idioma */
export interface UiStrings {
  meta: {
    title: string
    description: string
  }
  nav: {
    main: string
    shortcuts: string
    openMenu: string
    closeMenu: string
    language: string
  }
  hero: {
    contact: string
    downloadCv: string
    wave: string
    greeting: string
  }
  services: {
    tablist: string
    usedAt: string
    tools: string
    toolCount: (total: number) => string
  }
  about: {
    whatIBuild: string
    seeProjects: string
  }
  carousel: {
    roleDescription: string
    slideRoleDescription: string
    slideOf: (current: number, total: number) => string
    previous: string
    next: string
    chooseSlide: string
  }
  projects: {
    carouselLabel: string
    slideLabel: (index: number, title: string) => string
    moreSlideLabel: string
    preview: string
    openInNewTab: string
    closePreview: string
    previewDescription: (title: string) => string
    repositoryAria: (label: string, title: string) => string
  }
  github: {
    heading: SectionHeading
    loading: string
    error: string
    retry: string
    empty: string
    updatedAt: (date: string) => string
    stars: (total: number) => string
    noDescription: string
    viewAll: string
  }
  certificates: {
    carouselLabel: string
    slideLabel: (index: number, name: string) => string
    workload: string
    counter: (index: number, total: number) => string
    view: string
  }
  notFound: {
    heading: SectionHeading
    back: string
  }
}

/** Todo o conteúdo do portfólio em um idioma. pt-BR e en precisam ter as mesmas chaves. */
export interface Content {
  profile: Profile
  educacao: Education[]
  experiencias: Experience[]
  projetos: Projects[]
  projetosCta: CallToAction
  navLinks: NavLink[]
  contactCta: NavLink
  certificados: Certification[]
  sectionHeadings: Record<"sobre" | "experiencia" | "projetos" | "certificados" | "servicos", SectionHeading>
  servicos: ServiceArea[]
  sobre: About
  contato: Contact
  ui: UiStrings
}
