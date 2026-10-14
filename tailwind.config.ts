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
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "Cinzel", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "GeistMono", "monospace"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "radial-subtle": "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.08), transparent 70%)",
        "radial-emerald": "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.08), transparent 70%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      boxShadow: {
        "glass-glow": "0 0 30px -5px rgba(99, 102, 241, 0.15)",
        "emerald-glow": "0 0 30px -5px rgba(16, 185, 129, 0.15)",
        "monolith": "0 20px 50px rgba(0, 0, 0, 0.8)",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float 8s ease-in-out infinite",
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
