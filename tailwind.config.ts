import type { Config } from "tailwindcss";

const config: Config = {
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
                surface: "var(--bg-surface)",
                elevated: "var(--bg-elevated)",
                accent: {
                    DEFAULT: "var(--accent-primary)",
                    dim: "var(--accent-dim)",
                },
                border: {
                    DEFAULT: "var(--border-default)",
                    glow: "var(--border-glow)",
                },
                text: {
                    primary: "var(--text-primary)",
                    muted: "var(--text-muted)",
                    subtle: "var(--text-subtle)",
                },
            },
            fontFamily: {
                mono: ["var(--font-jetbrains-mono)", "monospace"],
                sans: ["var(--font-inter)", "sans-serif"],
            },
            boxShadow: {
                "glow-sm": "0 0 20px rgba(212, 255, 0, 0.15)",
                "glow-md": "0 0 40px rgba(212, 255, 0, 0.25)",
                "glow-lg": "0 0 60px rgba(212, 255, 0, 0.4), 0 0 120px rgba(212, 255, 0, 0.1)",
            },
            backgroundImage: {
                "hero-grid": "linear-gradient(to right, #27272a 1px, transparent 1px), linear-gradient(to bottom, #27272a 1px, transparent 1px)",
            },
            animation: {
                shimmer: "shimmer 2s linear infinite",
                glitch: "glitch 1s linear infinite",
            },
            keyframes: {
                shimmer: {
                    "0%": { backgroundPosition: "0 0" },
                    "100%": { backgroundPosition: "-200% 0" },
                },
                glitch: {
                    "0%, 100%": { transform: "translate(0)" },
                    "33%": { transform: "translate(-5px, 2px)" },
                    "66%": { transform: "translate(5px, -2px)" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
