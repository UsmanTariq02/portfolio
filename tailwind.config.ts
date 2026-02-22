import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "hsl(var(--bg) / <alpha-value>)",
        fg: "hsl(var(--fg) / <alpha-value>)",
        muted: "hsl(var(--muted) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        accent: "hsl(var(--accent) / <alpha-value>)",
        card: "hsl(var(--card) / <alpha-value>)",
        success: "hsl(var(--success) / <alpha-value>)"
      },
      boxShadow: {
        glow: "0 0 0 1px hsl(var(--accent) / 0.3), 0 24px 80px -32px hsl(var(--accent) / 0.45)"
      },
      backgroundImage: {
        "soft-grid": "linear-gradient(hsl(var(--border) / 0.24) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.24) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
