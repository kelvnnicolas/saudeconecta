import type { Config } from "tailwindcss";

// Tokens semânticos de cor e elevação do design system SaúdeConecta.
// Cores resolvem em CSS custom properties definidas em app/globals.css (:root
// + prefers-color-scheme + [data-theme]), então claro/escuro são o mesmo
// arquivo de tokens — nada aqui muda entre temas, só os valores das variáveis.
// Os tokens são var(--x) puros e o Tailwind 3 não consegue aplicar o
// modificador de opacidade (bg-surface/90, border-outline-variant/30) a eles:
// a classe simplesmente não é gerada. Com color-mix a mesma classe funciona.
function comTransparencia(cores: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(cores).map(([nome, valor]) => [
      nome,
      valor.startsWith("var(")
        ? ({ opacityValue }: { opacityValue?: string }) =>
            opacityValue === undefined
              ? valor
              : `color-mix(in srgb, ${valor} calc(${opacityValue} * 100%), transparent)`
        : valor,
    ]),
  ) as unknown as Record<string, string>; // os tipos do Tailwind não declaram a forma função, que ele aceita
}

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: comTransparencia({
        "on-surface": "var(--ink)",
        "on-surface-variant": "var(--ink-soft)",
        "surface-container-lowest": "var(--surface-lowest)",
        "surface-container-low": "var(--surface-low)",
        "surface-container": "var(--surface-container)",
        "surface-container-high": "var(--surface-high)",
        "surface-container-highest": "var(--surface-highest)",
        surface: "var(--bg)",
        "surface-variant": "var(--surface-container)",
        "surface-bright": "var(--surface-lowest)",
        "surface-dim": "var(--surface-high)",
        "surface-tint": "var(--accent)",
        background: "var(--bg)",
        "on-background": "var(--ink)",
        outline: "var(--ink-mute)",
        "outline-variant": "var(--line)",
        "outline-control": "var(--control-line)",

        primary: "var(--accent)",
        "primary-container": "var(--accent-2)",
        "on-primary": "var(--accent-ink)",
        "on-primary-container": "var(--accent-ink)",
        "primary-fixed": "var(--accent-soft)",
        "primary-fixed-dim": "var(--accent-soft)",
        "on-primary-fixed": "var(--accent)",
        "on-primary-fixed-variant": "var(--accent)",

        secondary: "var(--secondary)",
        "secondary-container": "var(--secondary-soft)",
        "on-secondary-container": "var(--on-secondary-soft)",
        "secondary-fixed": "var(--secondary-fill)",
        "secondary-fixed-dim": "var(--secondary-soft)",
        "on-secondary-fixed": "var(--secondary)",
        "on-secondary-fixed-variant": "var(--secondary)",

        tertiary: "var(--tertiary)",
        "tertiary-container": "var(--tertiary-soft)",
        "on-tertiary": "var(--tertiary-ink)",
        "on-tertiary-container": "var(--tertiary)",
        "tertiary-fixed": "var(--tertiary-soft)",
        "tertiary-fixed-dim": "var(--tertiary-soft)",
        "on-tertiary-fixed": "var(--tertiary)",
        "on-tertiary-fixed-variant": "var(--tertiary)",

        error: "var(--error)",
        "error-container": "var(--error-soft)",
        "on-error": "var(--error-ink)",
        "on-error-container": "var(--on-error-soft)",

        "inverse-surface": "var(--ink)",
        "inverse-on-surface": "var(--bg)",
        "inverse-primary": "var(--accent-soft)",
      }),
      boxShadow: {
        neu: "var(--shadow-surface)",
        "neu-sm": "var(--shadow-control)",
        "neu-inset": "var(--shadow-inset)",
        "neu-inset-sm": "var(--shadow-inset)",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },
      spacing: {
        gutter: "1rem",
        "gutter-sm": "0.75rem",
        "gutter-lg": "1.5rem",
        margin: "1rem",
        "margin-sm": "0.75rem",
        "margin-lg": "2rem",
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "1.5rem",
        "space-xl": "2rem",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        "body-lg": ["var(--font-inter)"],
        caption: ["var(--font-inter)"],
        "body-md": ["var(--font-inter)"],
        "label-md": ["var(--font-inter)"],
        "label-sm": ["var(--font-inter)"],
        brand: ["var(--font-quicksand)", "var(--font-inter)", "sans-serif"],
        "title-md": ["var(--font-titulo, var(--font-inter))", "sans-serif"],
        "headline-xl": ["var(--font-titulo, var(--font-inter))", "sans-serif"],
        "headline-md": ["var(--font-titulo, var(--font-inter))", "sans-serif"],
        "headline-lg": ["var(--font-titulo, var(--font-inter))", "sans-serif"],
        "display-rating": ["var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        "body-lg": ["1rem", { lineHeight: "1.5rem", fontWeight: "400" }],
        caption: ["0.75rem", { lineHeight: "1rem", fontWeight: "400" }],
        "body-md": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "400" }],
        "label-md": ["0.875rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        "title-md": ["1.125rem", { lineHeight: "1.625rem", fontWeight: "600" }],
        "headline-xl": [
          "2rem",
          { lineHeight: "2.5rem", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "headline-md": [
          "1.25rem",
          { lineHeight: "1.75rem", letterSpacing: "-0.01em", fontWeight: "600" },
        ],
        "headline-lg": [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "label-sm": ["0.75rem", { lineHeight: "1rem", fontWeight: "500" }],
        // Único momento de peso tipográfico grande do sistema — reservado pra
        // nota média de avaliação (o dado mais decisivo pra confiança num
        // marketplace de serviços). Ver /profissional/[id]. Inspirado no
        // rating-display do DESIGN.md da Airbnb (awesome-claude-design).
        "display-rating": [
          "2.5rem",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
      },
    },
  },
  plugins: [],
};

export default config;
