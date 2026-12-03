import type { Contact, CallToAction, About, SectionHeading, ServiceArea, Stat, Profile, NavLink, Education, Experience, Projects, Certification } from "./types"

import { LuCode, LuServer, LuSmartphone, LuLayers, LuNetwork, LuCpu, LuPlug, LuCodeXml, LuMonitor } from "react-icons/lu"
import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiHtml5, SiCss, SiJavascript, SiFigma,
    SiNodedotjs, SiFastify, SiSpringboot, SiPostgresql, SiPython, SiGit, SiGithub, SiDocker, SiClaude, SiOpenai,
} from "react-icons/si"
import { FaJava } from "react-icons/fa"

export const profile: Profile = {
    name: "Paulo Lobo",
    firstName: "Paulo",
    role: "Desenvolvedor Fullstack Júnior",
    bio: "Desenvolvo aplicações web com React, TypeScript e Node.js. Comecei no suporte técnico, atuei no desenvolvimento das aplicações da Rádio 92 e hoje sou desenvolvedor na SEEDS Tecnologia.",
    photo: "/paulo-lobo-perfil.webp",
    photoAlt: "Foto de perfil de Paulo Lobo",
    location: "São Luís, Maranhão",
    // cvUrl: "/curriculo-paulo-lobo.pdf",
}

// Formação — da mais recente para a mais antiga
export const educacao: Education[] = [
    {
        id: 2,
        institution: "CEUMA",
        curso: "Análise e Desenvolvimento de Sistemas",
        date: "2026 — 2028",
        description: "Graduação em andamento, com foco em desenvolvimento e engenharia de software.",
    },
    {
        id: 1,
        institution: "IEMA — Gonçalves Dias",
        curso: "Técnico em Redes de Computadores",
        date: "2023 — 2025",
        description: "Curso técnico focado em redes, segurança e infraestrutura de TI.",
    },
]

// Experiências profissionais
export const experiencias: Experience[] = [
    {
        id: 3,
        empresa: "SEEDS Tecnologia — Empresa Júnior - CEUMA",
        cargo: "Desenvolvedor",
        date: "Desde 10/2026",
        description: "Desenvolvo features e outras demandas relacionadas a softwares e outros projetos da SEEDS.",
        skills: ["React.js", "Next.js", "TypeScript", "Node.js"],
    },
    {
        id: 4,
        empresa: "OAB",
        cargo: "Estagiário — Suporte Técnico",
        date: "Desde 07/2026",
        description: "Atendimento inicial a usuários e suporte em demandas básicas de informática.",
        skills: ["Suporte técnico", "Atendimento ao usuário"],
    },
    {
        id: 1,
        empresa: "Rádio 92",
        cargo: "Estagiário — Desenvolvedor Fullstack",
        date: "04/2026 — 07/2026",
        description: "Criei e mantive as aplicações web da emissora: interfaces responsivas em React.js e funcionalidades de back-end em Node.js. Colaborei com uma equipe multidisciplinar no desenvolvimento dos produtos da emissora.",
        skills: ["React.js", "Next.js", "TypeScript", "Node.js", "React Native", "Fastify", "PostgreSQL", "Docker"],
    },
    {
        id: 2,
        empresa: "IEMA — Diretoria",
        cargo: "Estagiário — Suporte Técnico",
        date: "08/2025 — 12/2025",
        description: "Prestei suporte a usuários em demandas de computadores, sistemas e redes. Também dei suporte técnico a equipamentos e sistemas durante eventos.",
        skills: ["Suporte técnico", "Gestão de redes", "Manutenção de hardware"],
    },
]

/**
 * Skills que são ferramentas ou infraestrutura aparecem em azul; linguagens,
 * bibliotecas e frameworks em violeta. A divisão vale para a página toda.
 */
export const toolSkills = new Set([
    "Fastify", "PostgreSQL", "Docker", "Next.js", "Tailwind CSS", "Git",
    "Gestão de redes", "Manutenção de hardware", "Figma", "CSS3",
])

export const projetos: Projects[] = [
    {
        id: 1,
        title: "Routines",
        status: "No ar",
        description: "Aplicação web para organizar tarefas recorrentes, acompanhar rotinas diárias e cronometrar sessões de foco com a técnica Pomodoro.",
        skills: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
        iframeUrl: "https://routines-six.vercel.app/",
        link: "https://routines-six.vercel.app",
        repositories: [
            { label: "Front-end", href: "https://github.com/paulolobo7/routines" },
            { label: "Back-end", href: "https://github.com/paulolobo7/routines-api" },
        ],
        img: "/routines-projeto.png",
        imgAlt: "Tela do Routines com o cronômetro Pomodoro em 25 minutos sobre uma paisagem ao entardecer",
    },
    {
        id: 2,
        title: "Rádio 92 · MVP",
        description: "Os ouvintes podem ler as notícias da Rádio 92 no aplicativo e continuar ouvindo a programação com o app em segundo plano. Pelo painel web em Next.js, os jornalistas publicam as notícias que aparecem no feed do aplicativo.",
        skills: ["React Native", "Expo", "NativeWind", "Zustand", "Next.js", "TypeScript", "Node.js", "Fastify", "Prisma", "PostgreSQL", "Docker"],
    },
    {
        id: 3,
        title: "Portal IOA/ITC · MVP",
        description: "Portal da parceria entre IOA, ITC e Universidade Ceuma. Quem procura um curso pode consultar o catálogo, conhecer os docentes e registrar interesse. A equipe administra os cursos e acompanha os interessados pelo painel.",
        skills: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    },
]

// Último slide do carrossel de projetos
export const projetosCta: CallToAction = {
    title: "Mais projetos no GitHub",
    text: "Consulte os repositórios e o código dos meus projetos.",
    href: "https://github.com/paulolobo7",
    label: "Ver o GitHub",
}

// Links do header — cada href aponta para o id de uma seção da página
export const navLinks: NavLink[] = [
    { href: "#servicos", label: "O que faço", mobileShortcut: true },
    { href: "#sobre", label: "Sobre mim" },
    { href: "#experiencia", label: "Experiência", mobileShortcut: true },
    { href: "#projetos", label: "Projetos", mobileShortcut: true },
    { href: "#certificados", label: "Certificados" },
]

export const contactCta: NavLink = { href: "#contato", label: "Vamos conversar" }

export const certificados: Certification[] = [
    {
        id: 1,
        name: "Incode Tech School",
        institution: "Módulo Formação",
        date: "07/2026",
        hours: "48h",
        img: "/certifications/incode.png",
        link: "/certifications/incode.png",
        description: "Formação prática de base para desenvolvimento web, do controle de versão à interface.",
        topics: ["Python", "Git", "GitHub", "Figma", "HTML5", "CSS3", "JavaScript"],
    },
    {
        id: 2,
        name: "Bootcamp StackUp",
        institution: "CEUMA · Oxygeni Hub · TechX",
        date: "2026",
        hours: "20h",
        img: "/certifications/bootcamp-01.png",
        link: "/certifications/bootcamp-01.png",
        description: "Imersão prática em front-end e back-end, com projeto final.",
        topics: ["Front-end", "Back-end", "Projeto final"],
    },
    {
        id: 3,
        name: "Aula Magna — Trilhas 2026",
        institution: "SECTI · FAPEMA · Inova Maranhão",
        date: "09/2026",
        hours: "4h",
        img: "/certifications/trilhas-01.png",
        link: "/certifications/trilhas-01.png",
        description: "Programa Trilhas 2026, da Secretaria de Ciência, Tecnologia e Inovação.",
        topics: ["SECTI", "FAPEMA", "Inova Maranhão"],
    },
]

// Métricas da abertura — calculadas a partir dos arrays acima, para nunca ficarem desatualizadas
const totalHoras = certificados.reduce((soma, cert) => soma + (parseInt(cert.hours ?? "", 10) || 0), 0)

export const stats: Stat[] = [
    { value: String(experiencias.length), label: experiencias.length === 1 ? "Experiência" : "Experiências" },
    { value: String(certificados.length), label: "Certificados" },
    { value: `${totalHoras}h`, label: "Em formação", highlight: true },
]

// Cabeçalhos das seções: título em branco + trecho destacado em violeta
export const sectionHeadings: Record<string, SectionHeading> = {
    sobre: {
        eyebrow: "Sobre mim",
        title: "Comecei consertando",
        highlight: "computadores",
    },
    experiencia: {
        eyebrow: "Trajetória",
        title: "Experiência",
        highlight: "e formação",
        subtitle: "Experiência em suporte técnico e desenvolvimento de software.",
    },
    projetos: {
        eyebrow: "Projetos",
        title: "O que eu",
        highlight: "construí",
        subtitle: "Projetos próprios e aplicações que desenvolvi em equipe.",
    },
    certificados: {
        eyebrow: "Certificados",
        title: `${totalHoras} horas`,
        highlight: "de formação",
        subtitle: "O que estudei fora da graduação, com certificado.",
    },
    servicos: {
        eyebrow: "O que eu faço",
        title: "Código sólido, ",
        highlight: "interfaces vivas",
        subtitle: "Explore cada frente para ver minhas entregas e as stacks que utilizo.",
    },
}

// Frentes de trabalho da seção "O que eu faço"
export const servicos: ServiceArea[] = [
    {
        id: "front",
        label: "Front-end",
        icon: LuCode,
        description: "Interfaces responsivas e acessíveis, montadas componente a componente e testadas no celular antes de ir para o ar.",
        usedAt: "Rádio 92 · Routines · Incode Tech School · Seeds",
        tools: [
            { name: "React.js", icon: SiReact, mark: "Re" },
            { name: "Next.js", icon: SiNextdotjs, mark: "N" },
            { name: "TypeScript", icon: SiTypescript, mark: "TS" },
            { name: "Tailwind CSS", icon: SiTailwindcss, mark: "Tw" },
            { name: "HTML5", icon: SiHtml5, mark: "H5" },
            { name: "CSS3", icon: SiCss, mark: "C3" },
            { name: "JavaScript", icon: SiJavascript, mark: "JS" },
            { name: "Figma", icon: SiFigma, mark: "Fi" },
        ],
    },
    {
        id: "back",
        label: "Back-end",
        icon: LuServer,
        description: "APIs e regras de negócio em Node.js, com o banco modelado antes da primeira tela ser desenhada.",
        usedAt: "Rádio 92 · projetos próprios",
        tools: [
            { name: "Node.js", icon: SiNodedotjs, mark: "No" },
            { name: "Fastify", icon: SiFastify, mark: "Fy" },
            { name: "Java", icon: FaJava, mark: "Jv" },
            { name: "Spring Boot", icon: SiSpringboot, mark: "SB" },
            { name: "PostgreSQL", icon: SiPostgresql, mark: "Pg" },
            { name: "APIs REST", icon: LuPlug, mark: "API" },
            { name: "Python", icon: SiPython, mark: "Py" },
        ],
    },
    {
        id: "mobile",
        label: "Mobile",
        icon: LuSmartphone,
        description: "Aplicações para celular em React Native, reaproveitando a lógica e os componentes que já existem na base web.",
        usedAt: "Rádio 92",
        tools: [
            { name: "React Native", icon: SiReact, mark: "RN" },
            { name: "TypeScript", icon: SiTypescript, mark: "TS" },
            { name: "APIs REST", icon: LuPlug, mark: "API" },
        ],
    },
    {
        id: "infra",
        label: "Ferramentas e infra",
        icon: LuLayers,
        description: "Versionamento no dia a dia, ambiente containerizado para rodar igual em qualquer máquina, desenvolvimento com IA para otimizar tarefas e a base de redes e hardware de onde eu vim.",
        usedAt: "IEMA · Rádio 92",
        tools: [
            { name: "Git", icon: SiGit, mark: "Git" },
            { name: "GitHub", icon: SiGithub, mark: "GH" },
            { name: "Docker", icon: SiDocker, mark: "Dk" },
            { name: "Claude Code", icon: SiClaude, mark: "CC" },
            { name: "Codex", icon: SiOpenai, mark: "Cx" },
            { name: "Redes", icon: LuNetwork, mark: "Net" },
            { name: "Hardware", icon: LuCpu, mark: "Hw" },
        ],
    },
]

// Seção "Sobre mim"
export const sobre: About = {
    paragraphs: [
        "Comecei no suporte técnico no IEMA, atendendo usuários e resolvendo problemas de computadores, sistemas e redes. Desde julho de 2026, presto suporte básico de informática aos usuários da OAB.",
        "Curso Análise e Desenvolvimento de Sistemas no CEUMA. Na Rádio 92, desenvolvi interfaces em React e funcionalidades de back-end em Node.js. Hoje atuo na SEEDS Tecnologia e mantenho o Routines, um projeto próprio.",
    ],
    photos: [
        { src: "/paulolobo.png", alt: "Foto de perfil de Paulo Lobo", badge: "Quem sou" },
    ],
    badge: {
        value: `${experiencias.length} ${experiencias.length === 1 ? "experiência" : "experiências"}`,
        label: "na área, desde 2025",
    },
    skillGroups: [
        { title: "Front-end", icon: LuCodeXml, items: "React.js, Next.js, TypeScript, Tailwind CSS" },
        { title: "Back-end", icon: LuServer, items: "Node.js, Fastify, Java, Spring Boot, PostgreSQL", highlight: true },
        { title: "Ferramentas", icon: LuLayers, items: "Git, GitHub, Docker, Figma, Claude Code, Codex" },
        { title: "Infra e suporte", icon: LuMonitor, items: "Redes, hardware, atendimento ao usuário", highlight: true },
    ],
}

// Chamada final para contato. Os links (GitHub, LinkedIn, WhatsApp) vêm de social-media.ts
export const contato: Contact = {
    title: ["Está procurando um ", "Desenvolvedor", "Júnior ou Freelancer?"],
    text: "Estou aberto a projetos freelancers e a oportunidades de estágios ou vagas em desenvolvimento fullstack.",
    email: "paulorobertocabrallobo@gmail.com",
}
