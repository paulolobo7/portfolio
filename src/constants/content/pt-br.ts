import type { Certification, Content, Experience } from "../types"
import { assets, email, githubProfileUrl, routinesLinks, tools } from "./shared"

import { LuCode, LuServer, LuSmartphone, LuLayers, LuCodeXml, LuMonitor } from "react-icons/lu"

// Experiências profissionais
const experiencias: Experience[] = [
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

const certificados: Certification[] = [
    {
        id: 1,
        name: "Incode Tech School",
        institution: "Módulo Formação",
        date: "07/2026",
        hours: "48h",
        img: assets.certificates.incode,
        link: assets.certificates.incode,
        description: "Formação prática de base para desenvolvimento web, do controle de versão à interface.",
        topics: ["Python", "Git", "GitHub", "Figma", "HTML5", "CSS3", "JavaScript"],
    },
    {
        id: 2,
        name: "Bootcamp StackUp",
        institution: "CEUMA · Oxygeni Hub · TechX",
        date: "2026",
        hours: "20h",
        img: assets.certificates.bootcamp,
        link: assets.certificates.bootcamp,
        description: "Imersão prática em front-end e back-end, com projeto final.",
        topics: ["Front-end", "Back-end", "Projeto final"],
    },
    {
        id: 3,
        name: "Aula Magna — Trilhas 2026",
        institution: "SECTI · FAPEMA · Inova Maranhão",
        date: "09/2026",
        hours: "4h",
        img: assets.certificates.trilhas,
        link: assets.certificates.trilhas,
        description: "Programa Trilhas 2026, da Secretaria de Ciência, Tecnologia e Inovação.",
        topics: ["SECTI", "FAPEMA", "Inova Maranhão"],
    },
]

// Carga horária dos certificados exibida no título da seção
const totalHoras = certificados.reduce((soma, cert) => soma + (parseInt(cert.hours ?? "", 10) || 0), 0)

export const ptBR: Content = {
    profile: {
        name: "Paulo Lobo",
        firstName: "Paulo",
        role: "Desenvolvedor Fullstack Júnior",
        bio: "Desenvolvo aplicações web com React, TypeScript e Node.js. Comecei no suporte técnico, atuei no desenvolvimento das aplicações da Rádio 92 e hoje sou desenvolvedor na SEEDS Tecnologia.",
        photo: assets.profilePhoto,
        photoAlt: "Foto de perfil de Paulo Lobo",
        location: "São Luís, Maranhão",
        // cvUrl: "/curriculo-paulo-lobo.pdf",
    },

    // Formação — da mais recente para a mais antiga
    educacao: [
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
    ],

    experiencias,

    projetos: [
        {
            id: 1,
            title: "Routines",
            status: "No ar",
            description: "Aplicação web para organizar tarefas recorrentes, acompanhar rotinas diárias e cronometrar sessões de foco com a técnica Pomodoro.",
            skills: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
            iframeUrl: routinesLinks.preview,
            link: routinesLinks.site,
            repositories: [
                { label: "Front-end", href: routinesLinks.front },
                { label: "Back-end", href: routinesLinks.back },
            ],
            img: assets.routinesCover,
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
    ],

    // Último slide do carrossel de projetos
    projetosCta: {
        title: "Mais projetos no GitHub",
        text: "Consulte os repositórios e o código dos meus projetos.",
        href: githubProfileUrl,
        label: "Ver o GitHub",
    },

    // Menu principal — cada item é uma página do React Router
    navLinks: [
        { to: "/", label: "Início", mobileShortcut: true },
        { to: "/sobre", label: "Sobre mim", mobileShortcut: true },
        { to: "/projetos", label: "Projetos", mobileShortcut: true },
    ],

    contactCta: { to: "/contato", label: "Vamos conversar" },

    certificados,

    // Cabeçalhos das seções: título em branco + trecho destacado em violeta
    sectionHeadings: {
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
    },

    // Frentes de trabalho da seção "O que eu faço"
    servicos: [
        {
            id: "front",
            label: "Front-end",
            icon: LuCode,
            description: "Interfaces responsivas e acessíveis, montadas componente a componente e testadas no celular antes de ir para o ar.",
            usedAt: "Rádio 92 · Routines · Incode Tech School · Seeds",
            tools: [tools.react, tools.next, tools.typescript, tools.tailwind, tools.html, tools.css, tools.javascript, tools.figma],
        },
        {
            id: "back",
            label: "Back-end",
            icon: LuServer,
            description: "APIs e regras de negócio em Node.js, com o banco modelado antes da primeira tela ser desenhada.",
            usedAt: "Rádio 92 · projetos próprios",
            tools: [tools.node, tools.fastify, tools.java, tools.springBoot, tools.postgres, tools.restApi, tools.python],
        },
        {
            id: "mobile",
            label: "Mobile",
            icon: LuSmartphone,
            description: "Aplicações para celular em React Native, reaproveitando a lógica e os componentes que já existem na base web.",
            usedAt: "Rádio 92",
            tools: [tools.reactNative, tools.typescript, tools.restApi],
        },
        {
            id: "infra",
            label: "Ferramentas e infra",
            icon: LuLayers,
            description: "Versionamento no dia a dia, ambiente containerizado para rodar igual em qualquer máquina, desenvolvimento com IA para otimizar tarefas e a base de redes e hardware de onde eu vim.",
            usedAt: "IEMA · Rádio 92",
            tools: [tools.git, tools.github, tools.docker, tools.claudeCode, tools.codex, tools.network, tools.hardware],
        },
    ],

    // Seção "Sobre mim"
    sobre: {
        paragraphs: [
            "Comecei no suporte técnico no IEMA, atendendo usuários e resolvendo problemas de computadores, sistemas e redes. Desde julho de 2026, presto suporte básico de informática aos usuários da OAB.",
            "Curso Análise e Desenvolvimento de Sistemas no CEUMA. Na Rádio 92, desenvolvi interfaces em React e funcionalidades de back-end em Node.js. Hoje atuo na SEEDS Tecnologia e mantenho o Routines, um projeto próprio.",
        ],
        photos: [
            { src: assets.aboutPhoto, alt: "Foto de perfil de Paulo Lobo", badge: "Quem sou" },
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
    },

    // Chamada final para contato. Os links (GitHub, LinkedIn, WhatsApp) vêm de social-media.ts
    contato: {
        title: ["Está procurando um ", "Desenvolvedor", "Júnior ou Freelancer?"],
        text: "Estou aberto a projetos freelancers e a oportunidades de estágios ou vagas em desenvolvimento fullstack.",
        email,
    },

    // Textos de interface: botões, estados e rótulos lidos por leitores de tela
    ui: {
        meta: {
            title: "Paulo Lobo — Desenvolvedor Fullstack",
            description: "Portfólio de Paulo Lobo, desenvolvedor fullstack júnior: TypeScript e React no front-end, Node.js, Java e Spring Boot no back-end.",
        },
        nav: {
            main: "Páginas",
            shortcuts: "Atalhos",
            openMenu: "Abrir o menu",
            closeMenu: "Fechar o menu",
            language: "Idioma",
        },
        hero: {
            greeting: "Olá, eu sou o",
            contact: "Entre em contato",
            downloadCv: "Baixar CV",
            wave: "Aceno",
        },
        services: {
            tablist: "Frentes de trabalho",
            usedAt: "Onde usei",
            tools: "Ferramentas",
            toolCount: (total) => `${total} ${total === 1 ? "ferramenta" : "ferramentas"}`,
        },
        about: {
            whatIBuild: "O que construo",
            seeProjects: "Ver projetos",
        },
        carousel: {
            roleDescription: "carrossel",
            slideRoleDescription: "slide",
            slideOf: (current, total) => `${current} de ${total}`,
            previous: "Anterior",
            next: "Próximo",
            chooseSlide: "Escolher slide",
        },
        projects: {
            carouselLabel: "Projetos",
            slideLabel: (index, title) => `Projeto ${index}: ${title}`,
            moreSlideLabel: "Mais projetos",
            preview: "Dê uma olhada",
            openInNewTab: "Abrir em nova aba",
            closePreview: "Fechar a visualização do projeto",
            previewDescription: (title) => `Visualização interativa do projeto ${title}.`,
            repositoryAria: (label, title) => `Código do ${label.toLowerCase()} de ${title} no GitHub`,
        },
        github: {
            heading: {
                eyebrow: "GitHub",
                title: "Repositórios",
                highlight: "recentes",
                subtitle: "Atualizados direto da API do GitHub: os últimos repositórios em que mexi.",
            },
            loading: "Carregando repositórios…",
            error: "Não foi possível carregar os repositórios agora.",
            retry: "Tentar de novo",
            empty: "Nenhum repositório público por aqui ainda.",
            updatedAt: (date) => `Atualizado em ${date}`,
            stars: (total) => `${total} ${total === 1 ? "estrela" : "estrelas"}`,
            noDescription: "Repositório sem descrição.",
            viewAll: "Ver todos no GitHub",
        },
        certificates: {
            carouselLabel: "Certificados de cursos complementares",
            slideLabel: (index, name) => `Certificado ${index}: ${name}`,
            workload: "Carga horária",
            counter: (index, total) => `Certificado ${index} de ${total}`,
            view: "Ver certificado",
        },
        notFound: {
            heading: {
                eyebrow: "Erro 404",
                title: "Página não",
                highlight: "encontrada",
                subtitle: "O endereço que você abriu não existe ou mudou de lugar.",
            },
            back: "Voltar para o início",
        },
    },
}
