import type { Config } from "tailwindcss"
import plugin from "tailwindcss/plugin"

/**
 * Tokens do design system "Paulo Lobo" (tema escuro, violeta + azul).
 * Os nomes seguem o tokens.json do design system:
 *   bg-base / bg-deep        -> page / page-deep (evita colidir com text-base)
 *   surface / surface-hover  -> surface / surface-hover
 *   tint-violet / tint-blue  -> tint-violet / tint-blue
 *   border-subtle / -interactive -> line / line-strong
 *   text-primary / secondary / muted -> ink / ink-secondary / ink-muted
 *   accent-*                 -> brand-*
 */
const tokens = {
  page: "#0a0813",
  "page-deep": "#1b1038",
  surface: "#141029",
  "surface-hover": "#1b1636",
  "tint-violet": "#251a4d",
  "tint-blue": "#15294d",
  line: "#272145",
  "line-strong": "#6b5da6",
  ink: "#f5f3ff",
  "ink-secondary": "#cac3e8",
  "ink-muted": "#9d94c4",
  "ink-on-accent": "#0a0813",
  "brand-violet": "#a78bfa",
  "brand-violet-strong": "#7c3aed",
  "brand-blue": "#7dd3fc",
  "brand-blue-strong": "#2563eb",
}

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ...tokens,
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        border: "var(--border)",
      },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
        "brand-gradient-soft": "linear-gradient(145deg, #7c3aed 0%, #2563eb 55%, #7dd3fc 100%)",
        "page-gradient": "linear-gradient(135deg, #0a0813 0%, #0a0813 55%, #1b1038 100%)",
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(0, 0, 0, 0.5)",
        "card-hover": "0 8px 30px -4px rgba(0, 0, 0, 0.7)",
        accent: "0 10px 32px -8px rgba(124, 58, 237, 0.7)",
        glow: "0 28px 70px -26px rgba(124, 58, 237, 0.75)",
        focus: "0 0 0 2px #0a0813, 0 0 0 4px #7dd3fc",
      },
      keyframes: {
        morph: {
          "0%, 100%": { borderRadius: "62% 38% 46% 54% / 54% 48% 52% 46%" },
          "33%": { borderRadius: "48% 52% 60% 40% / 44% 58% 42% 56%" },
          "66%": { borderRadius: "56% 44% 38% 62% / 62% 42% 58% 38%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "0.85" },
          "50%": { opacity: "0.35" },
        },
        orbit: {
          from: { transform: "rotate(var(--orbit-start, 0deg)) translateX(var(--orbit-r))" },
          to: { transform: "rotate(calc(var(--orbit-start, 0deg) + 360deg)) translateX(var(--orbit-r))" },
        },
      },
      animation: {
        morph: "morph 18s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        "soft-pulse": "soft-pulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [
    plugin(({ addComponents, theme }) => {
      addComponents({
        ".custom_container": {
          padding: theme("spacing.8"),
          width: theme("width.full"),
          maxWidth: theme("screens.xl"),
          margin: theme("margin.auto"),
        },
      })
    }),
  ],
}

export default config
