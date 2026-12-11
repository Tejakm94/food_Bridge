import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#174C38",
        leaf: "#2F805A",
        cream: "#F8F7F1",
        ink: "#17251E"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 76, 56, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
