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
        obsidian: {
          DEFAULT: "#030305",
          950: "#030305",
          900: "#07070b",
          850: "#0b0c12",
          800: "#11121b",
          700: "#1a1b28",
        },
        surreal: {
          indigo: "#6366f1",
          emerald: "#10b981",
          violet: "#8b5cf6",
          cyan: "#06b6d4",
        },
        agitator: {
          paper: "#F4F3ED",
          "paper-light": "#FAF9F5",
          "paper-dark": "#E6E4D9",
          "paper-card": "#EFECE3",
          black: "#08080A",
          charcoal: "#16161A",
          yellow: "#FFE600",
          red: "#FF003C",
          cyan: "#00F0FF",
          lime: "#05FFA1",
          border: "#D5D2C4",
          "border-dark": "#08080A",
        },
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "Cinzel", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "GeistMono", "monospace"],
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "radial-subtle": "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08), transparent 70%)",
        "radial-emerald": "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.08), transparent 70%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
        "hazard-stripes": "repeating-linear-gradient(45deg, #FFE600, #FFE600 12px, #08080A 12px, #08080A 24px)",
        "hazard-stripes-sm": "repeating-linear-gradient(45deg, #FFE600, #FFE600 6px, #08080A 6px, #08080A 12px)",
        "hazard-stripes-red": "repeating-linear-gradient(45deg, #FF003C, #FF003C 8px, #08080A 8px, #08080A 16px)",
      },
      boxShadow: {
        "glass-glow": "0 0 30px -5px rgba(99, 102, 241, 0.15)",
        "emerald-glow": "0 0 30px -5px rgba(16, 185, 129, 0.15)",
        "monolith": "0 20px 50px rgba(0, 0, 0, 0.8)",
        "brutal": "5px 5px 0px #08080A",
        "brutal-sm": "3px 3px 0px #08080A",
        "brutal-lg": "8px 8px 0px #08080A",
        "brutal-yellow": "5px 5px 0px #FFE600",
        "brutal-red": "5px 5px 0px #FF003C",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "glitch-slice-1": "glitch1 2.5s infinite linear alternate-reverse",
        "glitch-slice-2": "glitch2 3s infinite linear alternate-reverse",
        "scanline-sweep": "scanline 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
