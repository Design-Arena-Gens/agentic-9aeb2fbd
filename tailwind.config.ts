import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1B63FF",
        accent: "#00E0FF",
        dark: "#05060A",
        light: "#F1F5F9"
      },
      fontFamily: {
        sans: ["'Poppins'", "ui-sans-serif", "system-ui"],
        display: ["'Playfair Display'", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
