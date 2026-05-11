import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        portal: {
          bg: "#0a0a0a",
          bg2: "#121212",
          violet: "#7c3aed",
          cyan: "#06b6d4",
          glass: "rgba(24,24,34,0.55)",
        },
      },
      borderRadius: {
        xl2: "24px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,58,237,.45), 0 20px 50px rgba(0,0,0,.5)",
      },
    },
  },
  plugins: [],
};

export default config;
