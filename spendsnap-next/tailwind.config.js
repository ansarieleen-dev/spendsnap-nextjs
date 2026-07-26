/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./context/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        border: "var(--border)",
        jade: "var(--jade)",
        "jade-dark": "var(--jade-dark)",
        "jade-tint": "var(--jade-tint)",
        gold: "var(--gold)",
        "gold-tint": "var(--gold-tint)",
        rose: "var(--rose)",
        "rose-tint": "var(--rose-tint)",
        slate: "var(--slate)",
        "slate-tint": "var(--slate-tint)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        lg2: "var(--radius-lg)",
        md2: "var(--radius-md)",
        sm2: "var(--radius-sm)",
      },
    },
  },
  plugins: [],
};
