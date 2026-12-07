import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        govNavy: {
          DEFAULT: "var(--navy-default)",
          dark: "var(--navy-dark)",
          light: "var(--navy-light)",
          subtle: "var(--navy-subtle)",
        },
        govBlue: {
          DEFAULT: "var(--blue-default)",
          light: "var(--blue-light)",
          subtle: "var(--blue-subtle)",
        },
        govSaffron: {
          DEFAULT: "var(--saffron-default)",
          light: "var(--saffron-light)",
          subtle: "var(--saffron-subtle)",
        },
        govGreen: {
          DEFAULT: "var(--green-default)",
          light: "var(--green-light)",
          subtle: "var(--green-subtle)",
        },
        govMuted: "var(--gov-muted)",
        govBorder: "var(--gov-border)",
        govCard: "var(--gov-card)",
      },
      borderRadius: {
        DEFAULT: "12px",
        md: "12px",
        lg: "16px",
        xl: "20px",
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(27, 58, 95, 0.05), 0 10px 30px -4px rgba(27, 58, 95, 0.08)",
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 10px 24px -6px rgba(27, 58, 95, 0.07)",
        elevated: "0 20px 40px -8px rgba(27, 58, 95, 0.12)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-devanagari)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Noto Sans",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
