import type { Certification, Content, Experience } from "../types"
import { assets, email, githubProfileUrl, routinesLinks, tools } from "./shared"

import { LuCode, LuServer, LuSmartphone, LuLayers, LuCodeXml, LuMonitor } from "react-icons/lu"

// Work experience
const experiencias: Experience[] = [
    {
        id: 3,
        empresa: "SEEDS Tecnologia — CEUMA Junior Enterprise",
        cargo: "Developer",
        date: "Since 10/2026",
        description: "I build features and handle other software-related demands across SEEDS projects.",
        skills: ["React.js", "Next.js", "TypeScript", "Node.js"],
    },
    {
        id: 4,
        empresa: "OAB",
        cargo: "Intern — Technical Support",
        date: "Since 07/2026",
        description: "First-line user support and help with basic IT requests.",
        skills: ["Technical support", "User support"],
    },
    {
        id: 1,
        empresa: "Rádio 92",
        cargo: "Intern — Fullstack Developer",
        date: "04/2026 — 07/2026",
        description: "I built and maintained the station's web applications: responsive interfaces in React.js and back-end features in Node.js. I worked with a multidisciplinary team on the station's products.",
        skills: ["React.js", "Next.js", "TypeScript", "Node.js", "React Native", "Fastify", "PostgreSQL", "Docker"],
    },
    {
        id: 2,
        empresa: "IEMA — Board of Directors",
        cargo: "Intern — Technical Support",
        date: "08/2025 — 12/2025",
        description: "I supported users with computers, systems and networks, and provided technical support for equipment and systems during events.",
        skills: ["Technical support", "Network management", "Hardware maintenance"],
    },
]

const certificados: Certification[] = [
    {
        id: 1,
        name: "Incode Tech School",
        institution: "Training Module",
        date: "07/2026",
        hours: "48h",
        img: assets.certificates.incode,
        link: assets.certificates.incode,
        description: "Hands-on foundation in web development, from version control to the interface.",
        topics: ["Python", "Git", "GitHub", "Figma", "HTML5", "CSS3", "JavaScript"],
    },
    {
        id: 2,
        name: "StackUp Bootcamp",
        institution: "CEUMA · Oxygeni Hub · TechX",
        date: "2026",
        hours: "20h",
        img: assets.certificates.bootcamp,
        link: assets.certificates.bootcamp,
        description: "Hands-on immersion in front-end and back-end, with a final project.",
        topics: ["Front-end", "Back-end", "Final project"],
    },
    {
        id: 3,
        name: "Opening Lecture — Trilhas 2026",
        institution: "SECTI · FAPEMA · Inova Maranhão",
        date: "09/2026",
        hours: "4h",
        img: assets.certificates.trilhas,
        link: assets.certificates.trilhas,
        description: "Trilhas 2026 program, by Maranhão's Department of Science, Technology and Innovation.",
        topics: ["SECTI", "FAPEMA", "Inova Maranhão"],
    },
]

// Total certificate hours shown in the section title
const totalHours = certificados.reduce((sum, cert) => sum + (parseInt(cert.hours ?? "", 10) || 0), 0)

export const en: Content = {
    profile: {
        name: "Paulo Lobo",
        firstName: "Paulo",
        role: "Junior Fullstack Developer",
        bio: "I build web applications with React, TypeScript and Node.js. I started in technical support, worked on Rádio 92's applications and I'm now a developer at SEEDS Tecnologia.",
        photo: assets.profilePhoto,
        photoAlt: "Profile photo of Paulo Lobo",
        location: "São Luís, Maranhão, Brazil",
        // cvUrl: "/curriculo-paulo-lobo.pdf",
    },

    // Education — most recent first
    educacao: [
        {
            id: 2,
            institution: "CEUMA",
            curso: "Systems Analysis and Development",
            date: "2026 — 2028",
            description: "Associate degree in progress, focused on software development and engineering.",
        },
        {
            id: 1,
            institution: "IEMA — Gonçalves Dias",
            curso: "Computer Networks Technician",
            date: "2023 — 2025",
            description: "Technical course focused on networking, security and IT infrastructure.",
        },
    ],

    experiencias,

    projetos: [
        {
            id: 1,
            title: "Routines",
            status: "Live",
            description: "Web app to organize recurring tasks, keep track of daily routines and time focus sessions with the Pomodoro technique.",
            skills: ["TypeScript", "React.js", "Next.js", "Tailwind CSS"],
            iframeUrl: routinesLinks.preview,
            link: routinesLinks.site,
            repositories: [
                { label: "Front-end", href: routinesLinks.front },
                { label: "Back-end", href: routinesLinks.back },
            ],
            img: assets.routinesCover,
            imgAlt: "Routines screen with the Pomodoro timer at 25 minutes over a sunset landscape",
        },
        {
            id: 2,
            title: "Rádio 92 · MVP",
            description: "Listeners can read Rádio 92's news in the app and keep listening to the live broadcast with the app in the background. Through the Next.js web dashboard, journalists publish the stories that show up in the app's feed.",
            skills: ["React Native", "Expo", "NativeWind", "Zustand", "Next.js", "TypeScript", "Node.js", "Fastify", "Prisma", "PostgreSQL", "Docker"],
        },
        {
            id: 3,
            title: "IOA/ITC Portal · MVP",
            description: "Portal for the partnership between IOA, ITC and Ceuma University. People looking for a course can browse the catalog, meet the faculty and register their interest. The team manages courses and follows up on leads from the dashboard.",
            skills: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
        },
    ],

    // Last slide of the projects carousel
    projetosCta: {
        title: "More projects on GitHub",
        text: "Browse the repositories and the code behind my projects.",
        href: githubProfileUrl,
        label: "Visit GitHub",
    },

    // Main menu — each item is a React Router page
    navLinks: [
        { to: "/", label: "Home", mobileShortcut: true },
        { to: "/sobre", label: "About me", mobileShortcut: true },
        { to: "/projetos", label: "Projects", mobileShortcut: true },
    ],

    contactCta: { to: "/contato", label: "Let's talk" },

    certificados,

    // Section headings: white title + violet highlight
    sectionHeadings: {
        sobre: {
            eyebrow: "About me",
            title: "I started out fixing",
            highlight: "computers",
        },
        experiencia: {
            eyebrow: "Journey",
            title: "Experience",
            highlight: "and education",
            subtitle: "Experience in technical support and software development.",
        },
        projetos: {
            eyebrow: "Projects",
            title: "What I've",
            highlight: "built",
            subtitle: "Personal projects and applications I built as part of a team.",
        },
        certificados: {
            eyebrow: "Certificates",
            title: `${totalHours} hours`,
            highlight: "of training",
            subtitle: "What I studied outside college, with a certificate.",
        },
        servicos: {
            eyebrow: "What I do",
            title: "Solid code, ",
            highlight: "lively interfaces",
            subtitle: "Explore each area to see what I deliver and the stacks I use.",
        },
    },

    // Work areas in the "What I do" section
    servicos: [
        {
            id: "front",
            label: "Front-end",
            icon: LuCode,
            description: "Responsive, accessible interfaces, built component by component and tested on mobile before going live.",
            usedAt: "Rádio 92 · Routines · Incode Tech School · Seeds",
            tools: [tools.react, tools.next, tools.typescript, tools.tailwind, tools.html, tools.css, tools.javascript, tools.figma],
        },
        {
            id: "back",
            label: "Back-end",
            icon: LuServer,
            description: "APIs and business rules in Node.js, with the database modeled before the first screen is designed.",
            usedAt: "Rádio 92 · personal projects",
            tools: [tools.node, tools.fastify, tools.java, tools.springBoot, tools.postgres, { ...tools.restApi, name: "REST APIs" }, tools.python],
        },
        {
            id: "mobile",
            label: "Mobile",
            icon: LuSmartphone,
            description: "Mobile apps in React Native, reusing the logic and components that already exist in the web codebase.",
            usedAt: "Rádio 92",
            tools: [tools.reactNative, tools.typescript, { ...tools.restApi, name: "REST APIs" }],
        },
        {
            id: "infra",
            label: "Tools and infra",
            icon: LuLayers,
            description: "Version control every day, containerized environments that run the same on any machine, AI-assisted development to speed up tasks, and the networking and hardware background I come from.",
            usedAt: "IEMA · Rádio 92",
            tools: [tools.git, tools.github, tools.docker, tools.claudeCode, tools.codex, { ...tools.network, name: "Networking" }, tools.hardware],
        },
    ],

    // "About me" section
    sobre: {
        paragraphs: [
            "I started in technical support at IEMA, helping users and solving problems with computers, systems and networks. Since July 2026, I've been providing basic IT support to OAB's users.",
            "I study Systems Analysis and Development at CEUMA. At Rádio 92, I built interfaces in React and back-end features in Node.js. Today I work at SEEDS Tecnologia and maintain Routines, a personal project.",
        ],
        photos: [
            { src: assets.aboutPhoto, alt: "Profile photo of Paulo Lobo", badge: "Who I am" },
        ],
        badge: {
            value: `${experiencias.length} ${experiencias.length === 1 ? "role" : "roles"}`,
            label: "in the field since 2025",
        },
        skillGroups: [
            { title: "Front-end", icon: LuCodeXml, items: "React.js, Next.js, TypeScript, Tailwind CSS" },
            { title: "Back-end", icon: LuServer, items: "Node.js, Fastify, Java, Spring Boot, PostgreSQL", highlight: true },
            { title: "Tools", icon: LuLayers, items: "Git, GitHub, Docker, Figma, Claude Code, Codex" },
            { title: "Infra and support", icon: LuMonitor, items: "Networking, hardware, user support", highlight: true },
        ],
    },

    // Closing call to action. The links (GitHub, LinkedIn, WhatsApp) come from social-media.ts
    contato: {
        title: ["Looking for a ", "Junior", "or Freelance Developer?"],
        text: "I'm open to freelance projects and to internships or fullstack development roles.",
        email,
    },

    // Interface strings: buttons, states and screen reader labels
    ui: {
        meta: {
            title: "Paulo Lobo — Fullstack Developer",
            description: "Portfolio of Paulo Lobo, junior fullstack developer: TypeScript and React on the front-end, Node.js, Java and Spring Boot on the back-end.",
        },
        nav: {
            main: "Pages",
            shortcuts: "Shortcuts",
            openMenu: "Open the menu",
            closeMenu: "Close the menu",
            language: "Language",
        },
        hero: {
            greeting: "Hi, I'm",
            contact: "Get in touch",
            downloadCv: "Download CV",
            wave: "Waving hand",
        },
        services: {
            tablist: "Work areas",
            usedAt: "Where I used it",
            tools: "Tools",
            toolCount: (total) => `${total} ${total === 1 ? "tool" : "tools"}`,
        },
        about: {
            whatIBuild: "What I build",
            seeProjects: "See projects",
        },
        carousel: {
            roleDescription: "carousel",
            slideRoleDescription: "slide",
            slideOf: (current, total) => `${current} of ${total}`,
            previous: "Previous",
            next: "Next",
            chooseSlide: "Choose slide",
        },
        projects: {
            carouselLabel: "Projects",
            slideLabel: (index, title) => `Project ${index}: ${title}`,
            moreSlideLabel: "More projects",
            preview: "Take a look",
            openInNewTab: "Open in a new tab",
            closePreview: "Close the project preview",
            previewDescription: (title) => `Interactive preview of the ${title} project.`,
            repositoryAria: (label, title) => `${title} ${label.toLowerCase()} code on GitHub`,
        },
        github: {
            heading: {
                eyebrow: "GitHub",
                title: "Recent",
                highlight: "repositories",
                subtitle: "Pulled straight from the GitHub API: the latest repositories I've worked on.",
            },
            loading: "Loading repositories…",
            error: "Couldn't load the repositories right now.",
            retry: "Try again",
            empty: "No public repositories here yet.",
            updatedAt: (date) => `Updated on ${date}`,
            stars: (total) => `${total} ${total === 1 ? "star" : "stars"}`,
            noDescription: "No description.",
            viewAll: "See all on GitHub",
        },
        certificates: {
            carouselLabel: "Certificates from complementary courses",
            slideLabel: (index, name) => `Certificate ${index}: ${name}`,
            workload: "Workload",
            counter: (index, total) => `Certificate ${index} of ${total}`,
            view: "View certificate",
        },
        notFound: {
            heading: {
                eyebrow: "Error 404",
                title: "Page not",
                highlight: "found",
                subtitle: "The address you opened doesn't exist or has moved.",
            },
            back: "Back to home",
        },
    },
}
