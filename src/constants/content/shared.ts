import type { Tool } from "../types"

import { LuPlug, LuNetwork, LuCpu } from "react-icons/lu"
import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiHtml5, SiCss, SiJavascript, SiFigma,
    SiNodedotjs, SiFastify, SiSpringboot, SiPostgresql, SiPython, SiGit, SiGithub, SiDocker, SiClaude, SiOpenai,
} from "react-icons/si"
import { FaJava } from "react-icons/fa"

/**
 * Dados que não mudam com o idioma: links, imagens, e-mail e ferramentas.
 * Os arquivos pt-br.ts e en.ts importam daqui para não repetir nada disso.
 */

export const githubUser = "paulolobo7"
export const githubProfileUrl = `https://github.com/${githubUser}`
export const email = "paulorobertocabrallobo@gmail.com"

export const assets = {
    profilePhoto: "/paulo-lobo-perfil.webp",
    aboutPhoto: "/paulolobo.png",
    routinesCover: "/routines-projeto.png",
    certificates: {
        incode: "/certifications/incode.png",
        bootcamp: "/certifications/bootcamp-01.png",
        trilhas: "/certifications/trilhas-01.png",
    },
}

export const routinesLinks = {
    site: "https://routines-six.vercel.app",
    preview: "https://routines-six.vercel.app/",
    front: `${githubProfileUrl}/routines`,
    back: `${githubProfileUrl}/routines-api`,
}

/**
 * Skills que são ferramentas ou infraestrutura aparecem em azul; linguagens,
 * bibliotecas e frameworks em violeta. A divisão vale para a página toda,
 * por isso a lista traz os nomes nos dois idiomas.
 */
export const toolSkills = new Set([
    "Fastify", "PostgreSQL", "Docker", "Next.js", "Tailwind CSS", "Git", "Figma", "CSS3",
    "Gestão de redes", "Manutenção de hardware",
    "Network management", "Hardware maintenance",
])

// Ferramentas da seção "O que eu faço". Os nomes que mudam com o idioma são sobrescritos em cada arquivo.
export const tools = {
    react: { name: "React.js", icon: SiReact, mark: "Re" },
    reactNative: { name: "React Native", icon: SiReact, mark: "RN" },
    next: { name: "Next.js", icon: SiNextdotjs, mark: "N" },
    typescript: { name: "TypeScript", icon: SiTypescript, mark: "TS" },
    tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, mark: "Tw" },
    html: { name: "HTML5", icon: SiHtml5, mark: "H5" },
    css: { name: "CSS3", icon: SiCss, mark: "C3" },
    javascript: { name: "JavaScript", icon: SiJavascript, mark: "JS" },
    figma: { name: "Figma", icon: SiFigma, mark: "Fi" },
    node: { name: "Node.js", icon: SiNodedotjs, mark: "No" },
    fastify: { name: "Fastify", icon: SiFastify, mark: "Fy" },
    java: { name: "Java", icon: FaJava, mark: "Jv" },
    springBoot: { name: "Spring Boot", icon: SiSpringboot, mark: "SB" },
    postgres: { name: "PostgreSQL", icon: SiPostgresql, mark: "Pg" },
    restApi: { name: "APIs REST", icon: LuPlug, mark: "API" },
    python: { name: "Python", icon: SiPython, mark: "Py" },
    git: { name: "Git", icon: SiGit, mark: "Git" },
    github: { name: "GitHub", icon: SiGithub, mark: "GH" },
    docker: { name: "Docker", icon: SiDocker, mark: "Dk" },
    claudeCode: { name: "Claude Code", icon: SiClaude, mark: "CC" },
    codex: { name: "Codex", icon: SiOpenai, mark: "Cx" },
    network: { name: "Redes", icon: LuNetwork, mark: "Net" },
    hardware: { name: "Hardware", icon: LuCpu, mark: "Hw" },
} satisfies Record<string, Tool>
