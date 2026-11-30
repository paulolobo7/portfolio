import { IconType } from "react-icons"

export interface NavLink {
  href: string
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

export interface Stat {
  value: string
  label: string
  /** Usa o azul em vez do violeta (no máximo uma por linha) */
  highlight?: boolean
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
