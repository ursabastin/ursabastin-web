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
        noir: {
          bg: "#ECE9DF",
          surface: "#F4F1E8",
          card: "#E3DFD3",
          border: "#CFCAC0",
          "border-light": "#B5AFA2",
          ash: "#4E4C46",
          dim: "#7A776E",
          bone: "#181816",
          ochre: "#9A6B10",
          "ochre-muted": "#E6DEC8",
        },
      },
      borderWidth: {
        3: "3px",
      },
      fontFamily: {
        serif: ["var(--font-cinzel)", "Cinzel", "serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "GeistMono", "monospace"],
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
