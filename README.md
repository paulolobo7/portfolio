# 🗂️ Portfólio — Paulo Lobo

Meu portfólio pessoal, feito em React com Vite e React Router. Ele apresenta minha trajetória, experiências, projetos e formação, em português ou inglês. Os projetos podem ser visualizados diretamente na página, sem precisar sair do portfólio.

## ✨ Funcionalidades

- **Páginas com React Router** — Início, Sobre mim, Projetos e Contato, todas dentro de um Layout com Header e Footer
- **Português e inglês** — o seletor PT | EN no header troca o idioma do app inteiro e a escolha fica salva no `localStorage`
- **Repositórios do GitHub ao vivo** — a página de projetos busca os repositórios mais recentes na API pública do GitHub
- **Visualização de projetos embutida** — abre o site do projeto em um modal com iframe
- **Carrosséis acessíveis** — setas, pontos, teclado e gesto de arrastar
- **Layout responsivo** — header fixo com menu no celular
- **Dados em arrays** — todo o conteúdo fica em `src/constants/content`, um arquivo por idioma, e é mapeado nos componentes

## 🚀 Tecnologias

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) e [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/) e [React Icons](https://react-icons.github.io/react-icons/)

## 📦 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/paulolobo7/portfolio

# Acesse a pasta
cd portfolio

# Instale as dependências
pnpm install

# Rode o servidor de desenvolvimento
pnpm dev
```

Acesse [http://localhost:5173](http://localhost:5173) no navegador. Para gerar a versão de produção, use `pnpm build` (a saída fica em `dist/`).

## 🧭 Escopo do projeto final

| Rota        | Página    | O que mostra                                                         |
| ----------- | --------- | -------------------------------------------------------------------- |
| `/`         | Início    | Apresentação e "O que eu faço", com abas por frente de trabalho      |
| `/sobre`    | Sobre mim | História, linha do tempo de experiência e formação, certificados     |
| `/projetos` | Projetos  | Carrossel de projetos em destaque e repositórios recentes do GitHub  |
| `/contato`  | Contato   | E-mail e redes para contato                                          |
| `*`         | 404       | Aviso de página não encontrada, com link para o início               |

**Nesta entrega parcial:** estrutura de pastas, roteamento com Layout (Header, Footer e `Outlet`), serviço de API conectado ao GitHub, componentes base `Button` e `Card` e troca de idioma com Context API.

**Próximos passos:** link para o currículo, formulário de contato e testes automatizados dos componentes.

## 📁 Estrutura do projeto

```
src/
├── components/
│   ├── layout/            # Layout (Header + Outlet + Footer), Header e Footer
│   ├── sections/          # Seções reutilizadas pelas páginas (hero, about, projects...)
│   ├── ui/                # Componentes base: Button, Card, Dialog, Skeleton, Iframe
│   ├── carousel.tsx       # Carrossel usado em projetos e certificados
│   ├── language-switcher.tsx # Seletor PT | EN
│   ├── section-header.tsx # Título de seção em duas cores
│   └── tag-list.tsx       # Lista de tags de skill
├── constants/
│   ├── content/           # Conteúdo por idioma (pt-br.ts, en.ts) e dados compartilhados
│   ├── social-media.ts    # Links de contato
│   └── types.ts           # Tipos do conteúdo
├── contexts/              # LanguageContext e LanguageProvider (idioma + localStorage)
├── hooks/                 # useLanguage e useGithubRepos
├── lib/                   # Utilitários (cn)
├── pages/                 # Uma página por rota: home, about, projects, contact, not-found
├── services/
│   └── api.ts             # Função de fetch base e rota da API do GitHub
├── index.css              # Estilos globais e tokens do design system
├── main.tsx               # Ponto de entrada: LanguageProvider + RouterProvider
└── router.tsx             # Definição das rotas
```

## 💬 Por que separar pages, components e services?

> Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?

Cada pasta passa a ter uma responsabilidade só, e isso faz diferença quando o projeto cresce:

- **`pages` dizem o que aparece em cada rota.** Uma página só monta peças: a de Projetos junta o carrossel e a lista de repositórios. Para entender ou mudar uma tela, abro um arquivo pequeno que mostra a estrutura dela, sem me perder em detalhes de estilo ou de requisição.
- **`components` são as peças que se repetem.** O `Button` e o `Card` aparecem em várias páginas. Se o design mudar, altero um arquivo e a mudança vale para o site inteiro, sem caçar classes copiadas e coladas. Componentes que só recebem dados por props também são mais fáceis de testar e de reaproveitar em outro projeto.
- **`services` isolam a comunicação com o mundo de fora.** A URL da API, os cabeçalhos e o tratamento de erro ficam no `api.ts`. Se a API mudar de endereço, exigir um token ou eu trocar o `fetch` por outra biblioteca, só esse arquivo muda: as páginas continuam chamando `getGithubRepos()` do mesmo jeito.

Na prática, essa divisão reduz o acoplamento: mexer em uma camada não quebra as outras. O código fica mais fácil de achar, de revisar e de dividir entre mais pessoas, porque cada um sabe onde cada coisa mora. Sem ela, cada página acabaria misturando JSX, estilos e `fetch`, e uma mudança simples, como trocar a cor de um botão ou o endereço da API, viraria uma busca por vários arquivos.

## 📬 Contato

- **GitHub:** [github.com/paulolobo7](https://github.com/paulolobo7)
- **LinkedIn:** [linkedin.com/in/paulo-lobo-2b36382b2](https://www.linkedin.com/in/paulo-lobo-2b36382b2)
- **Email:** paulorobertocabrallobo@gmail.com


## Spoiler

![Spoiler 01](./public/spoiler01.png)

![Spoiler 02](./public/spoiler02.png)