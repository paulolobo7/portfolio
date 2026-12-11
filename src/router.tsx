import { createBrowserRouter } from "react-router-dom"
import { Layout } from "@/components/layout/layout"
import { AboutPage } from "@/pages/about"
import { ContactPage } from "@/pages/contact"
import { HomePage } from "@/pages/home"
import { NotFoundPage } from "@/pages/not-found"
import { ProjectsPage } from "@/pages/projects"

/**
 * Rotas do portfólio. Todas ficam dentro do Layout (Header + Footer),
 * que desenha a página da rota atual no <Outlet />.
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "sobre", element: <AboutPage /> },
      { path: "projetos", element: <ProjectsPage /> },
      { path: "contato", element: <ContactPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])
