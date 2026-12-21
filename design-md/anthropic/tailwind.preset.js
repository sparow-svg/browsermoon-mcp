/** @type {import("tailwindcss").Config} */
// Anthropic design tokens, measured 2026-12-20 from https://www.anthropic.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#faf9f5",
        "bg-soft": "#f5f4ed",
        "line": "#e8e6dc",
        "line-strong": "#dedcd1",
        "panel-dark": "#141413",
        "ink": "#141413",
        "body": "#30302e",
        "muted": "#5e5d59",
        "faint": "#87867f",
      },
      fontFamily: { sans: ["Source Serif 4", "Georgia", "serif (headlines); Inter", "-apple-system", "sans-serif (text)"] },
      fontSize: {
        "display": ["48px", { lineHeight: "1.16", letterSpacing: "0", fontWeight: "350" }],
        "title": ["16px", { lineHeight: "1.25", letterSpacing: "0", fontWeight: "700" }],
        "body": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "small": ["13px", { lineHeight: "1.54", letterSpacing: "0", fontWeight: "400" }],
      },
      borderRadius: {
        "sm": "4px",
        "md": "8px",
        "lg": "16px",
        "pill": "9999px",
      },
    },
  },
};
