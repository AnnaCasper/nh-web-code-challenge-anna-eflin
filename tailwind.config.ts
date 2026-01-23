import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "gray-text": "rgb(var(--gray-text) / <alpha-value>)",
        purple: {
          light: "#f4f5fe",
          "medium-light": "#d8d9fe",
          medium: "#7670c7",
          "medium-dark": "#4e4998",
          dark: "#25225c",
        },
      },
      fontFamily: {
        steradian: ["steradian-extralight", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
