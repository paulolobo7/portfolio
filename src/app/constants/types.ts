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
    date: string
    description: string
    skills: string[]
}

export interface Projects {
    id: number
    title: string
    description: string
    skills: string[]
    link?: string
    github?: string
    iframeUrl?: string
    img?: string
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
}