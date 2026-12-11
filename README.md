# 🗂️ Portfólio — Paulo Lobo

Meu portfólio pessoal desenvolvido com Next.js, apresentando minha trajetória, experiências, projetos e formação acadêmica. Os projetos podem ser visualizados diretamente na página, sem precisar sair do portfólio.

## ✨ Funcionalidades

- **Página contínua** — abertura, "O que faço", sobre, trajetória, projetos, certificados e contato
- **Visualização de projetos embutida** — abre o site do projeto em um modal com iframe
- **Carrosséis acessíveis** — setas, pontos, teclado e gesto de arrastar
- **Layout responsivo** — header fixo com menu no celular
- **Dados em arrays** — todo o conteúdo fica em `src/app/constants` e é mapeado nos componentes

## 🚀 Tecnologias

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)
- [next-themes](https://github.com/pacocoursey/next-themes)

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

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── constants/        # Dados do portfólio em arrays/objetos (perfil, projetos, experiências...)
│   ├── providers/        # ThemeProvider
│   ├── globals.css       # Estilos globais e classes de componente (botões, tags...)
│   ├── layout.tsx        # Layout raiz com fontes e metadados
│   └── page.tsx          # Página principal: monta as seções em ordem
└── components/
    ├── sections/         # Uma seção da página por arquivo (hero, services, about...)
    ├── ui/               # Componentes base (dialog, iframe, skeleton)
    ├── carousel.tsx      # Carrossel usado em projetos e certificados
    ├── section-header.tsx# Título de seção em duas cores
    ├── site-header.tsx   # Header fixo com navegação
    └── tag-list.tsx      # Lista de tags de skill
```

## 📬 Contato

- **GitHub:** [github.com/paulolobo7](https://github.com/paulolobo7)
- **LinkedIn:** [linkedin.com/in/paulo-lobo-2b36382b2](https://www.linkedin.com/in/paulo-lobo-2b36382b2)
- **Email:** paulorobertocabrallobo@gmail.com


## Spoiler

![Spoiler 01](./public/spoiler01.png)

![Spoiler 02](./public/spoiler02.png)