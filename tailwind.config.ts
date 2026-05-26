import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#070706",
        carbon: "#11100e",
        concrete: "#7c7b76",
        travertine: "#d6cab7",
        warm: "#f3efe7",
        titanium: "#b7b9b4",
        carabobo: "#940003",
        copper: "#b87345"
      },
      fontFamily: {
        heading: ["var(--font-sora)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(184, 115, 69, 0.16)",
        soft: "0 18px 60px rgba(0,0,0,0.18)"
      }
    }
  },
  plugins: []
};

export default config;
