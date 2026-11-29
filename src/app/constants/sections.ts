import type { Contact, CallToAction, About, SectionHeading, ServiceArea, Stat, Profile, NavLink, Education, Experience, Projects, Certification } from "./types"

import { LuCode, LuServer, LuSmartphone, LuLayers, LuNetwork, LuCpu, LuPlug, LuCodeXml, LuMonitor } from "react-icons/lu"
import {
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiHtml5, SiCss, SiJavascript, SiFigma,
    SiNodedotjs, SiFastify, SiPostgresql, SiPython, SiGit, SiGithub, SiDocker,
} from "react-icons/si"

export const profile: Profile = {
    name: "Paulo Lobo",
    firstName: "Paulo",
    role: "Desenvolvedor Fullstack Júnior & estudante de ADS",
    bio: "Construo aplicações web escaláveis, responsivas e acessíveis — TypeScript e React no front-end, Node.js no back-end. Vim do suporte técnico, passei por uma redação de rádio e hoje escrevo software.",
    photo: "/paulolobo.png",
    photoAlt: "Paulo Lobo, de frente, em foto de perfil",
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

// Experiências — da mais recente para a mais antiga
export const experiencias: Experience[] = [
    {
        id: 1,
        empresa: "Rádio 92",
        cargo: "Estagiário — Desenvolvedor Fullstack",
        date: "04/2026 — 07/2026",
        description: "Criei e mantive as aplicações web da emissora: interfaces responsivas em React.js e funcionalidades de back-end em Node.js. Trabalhei com uma equipe multidisciplinar em produtos que chegam direto à audiência da rádio.",
        skills: ["React.js", "TypeScript", "Node.js", "React Native", "Fastify", "PostgreSQL", "Docker"],
    },
    {
        id: 2,
        empresa: "IEMA — Diretoria",
        cargo: "Estagiário — Suporte Técnico",
        date: "08/2025 — 12/2025",
        description: "Minha entrada na área. Atendi demandas reais de computadores, sistemas e rede, aprendi a comunicar solução para quem não é técnico e dei suporte em eventos de grande porte, garantindo equipamentos e sistemas no ar.",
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
        description: "Ferramenta para criar, organizar e acompanhar rotinas diárias de forma simples, com o método Pomodoro para sustentar a produtividade ao longo do dia.",
        skills: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
        iframeUrl: "https://routines-six.vercel.app/",
        link: "https://routines-six.vercel.app",
        github: "https://github.com/paulolobo7/routines",
        img: "/routines.png",
        imgAlt: "Tela do Routines com a lista de rotinas diárias ao lado do cronômetro Pomodoro",
    },
]

// Último slide do carrossel de projetos
export const projetosCta: CallToAction = {
    title: "Novos projetos entram aqui",
    text: "Os outros repositórios estão no GitHub, e cada projeto que for ao ar ganha um slide neste carrossel.",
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
    { value: String(experiencias.length), label: experiencias.length === 1 ? "Estágio" : "Estágios" },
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
        subtitle: "Do primeiro estágio em suporte técnico à graduação em andamento.",
    },
    projetos: {
        eyebrow: "Projetos",
        title: "O que eu",
        highlight: "construí",
        subtitle: "Código aberto e no ar — dá para abrir e usar agora.",
    },
    certificados: {
        eyebrow: "Certificados",
        title: `${totalHoras} horas`,
        highlight: "de formação",
        subtitle: "O que estudei fora da graduação, com certificado.",
    },
    servicos: {
        eyebrow: "O que eu faço",
        title: "Do banco de dados",
        highlight: "ao pixel",
        subtitle: "Escolha uma frente para ver o que eu entrego nela e com o que eu trabalho.",
    },
}

// Frentes de trabalho da seção "O que eu faço"
export const servicos: ServiceArea[] = [
    {
        id: "front",
        label: "Front-end",
        icon: LuCode,
        description: "Interfaces responsivas e acessíveis, montadas componente a componente e testadas no celular antes de ir para o ar.",
        usedAt: "Rádio 92 · Routines · Incode Tech School",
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
        description: "Versionamento no dia a dia, ambiente containerizado para rodar igual em qualquer máquina, e a base de redes e hardware de onde eu vim.",
        usedAt: "IEMA · Rádio 92",
        tools: [
            { name: "Git", icon: SiGit, mark: "Git" },
            { name: "GitHub", icon: SiGithub, mark: "GH" },
            { name: "Docker", icon: SiDocker, mark: "Dk" },
            { name: "Redes", icon: LuNetwork, mark: "Net" },
            { name: "Hardware", icon: LuCpu, mark: "Hw" },
        ],
    },
]

// Seção "Sobre mim"
export const sobre: About = {
    paragraphs: [
        "Entrei na tecnologia pelo suporte técnico, no IEMA, resolvendo problemas de máquina, sistema e rede — e aprendendo a conversar com quem está do outro lado do balcão.",
        "Hoje sou graduando em Análise e Desenvolvimento de Sistemas no CEUMA e escrevo software: já entreguei interfaces em React e serviços em Node.js para a Rádio 92, e mantenho projetos próprios no ar.",
    ],
    photos: [
        { src: "/paulolobo.png", alt: "Paulo Lobo, de frente, em foto de perfil", badge: "Quem sou" },
        { src: "/routines.png", alt: "Tela do Routines com a lista de rotinas diárias e o cronômetro Pomodoro", badge: "O que construo", highlight: true },
    ],
    badge: {
        value: `${experiencias.length} ${experiencias.length === 1 ? "estágio" : "estágios"}`,
        label: "na área, desde 2025",
    },
    skillGroups: [
        { title: "Front-end", icon: LuCodeXml, items: "React.js, Next.js, TypeScript, Tailwind CSS" },
        { title: "Back-end", icon: LuServer, items: "Node.js, Fastify, PostgreSQL", highlight: true },
        { title: "Ferramentas", icon: LuLayers, items: "Git, GitHub, Docker, Figma" },
        { title: "Infra e suporte", icon: LuMonitor, items: "Redes, hardware, atendimento ao usuário", highlight: true },
    ],
}

// Chamada final para contato. Os links (GitHub, LinkedIn, WhatsApp) vêm de social-media.ts
export const contato: Contact = {
    title: ["Procurando um dev", "júnior", "com fome de aprender?"],
    text: "Estou aberto a vagas de estágio e júnior em desenvolvimento fullstack. Me manda uma mensagem — respondo rápido.",
    email: "paulorobertocabrallobo@gmail.com",
}
