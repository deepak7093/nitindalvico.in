/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#0A2342",
        "secondary": "#B8860B",
        "background-light": "#FFFFFF",
        "background-dark": "#111621",
        "light-gray": "#F4F7F6",
        "dark-text": "#333333",
        "accent": "#B98B4C",
        "text-light": "#0e121b",
        "text-dark": "#f8f9fc",
        "border-light": "#e7ebf3",
        "border-dark": "#333842",
      },
      fontFamily: {
        "display": ["Manrope", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}

