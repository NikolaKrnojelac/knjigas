/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: "#1E1E22",
        surface: "#2A2A30",
        surface2: "#32323A",
        rosa: "#D4617A",
        "rosa-dark": "#8B3A50",
        "rosa-light": "#F0C4CE",
        teal: "#6BBFA3",
        "teal-dark": "#3D7A68",
        text: "#F0EEF4",
        "text-muted": "#9E9BAA",
        "text-hint": "#5E5B6A",
        border: "#FFFFFF14",
      },
      fontFamily: {
        serif: ["DMSerifDisplay", "serif"],
        sans: ["DMSans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
