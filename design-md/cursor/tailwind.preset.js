/** @type {import("tailwindcss").Config} */
// Cursor (Grok Build) design tokens, measured 2026-12-20 from https://www.cursor.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "paper": "#f7f7f4",
        "paper-2": "#f2f1ed",
        "paper-3": "#e6e5e0",
        "stone": "#d9d5cf",
        "ink": "#26251e",
        "ink-2": "#26251e8c",
        "orange": "#f54e00",
      },
      fontFamily: { sans: ["CursorGothic", "system-ui", "-apple-system", "sans-serif"] },
      fontSize: {
        "display": ["72px", { lineHeight: "1.1", letterSpacing: "-2.16px", fontWeight: "400" }],
        "h1": ["36px", { lineHeight: "1.2", letterSpacing: "-0.72px", fontWeight: "400" }],
        "h2": ["26px", { lineHeight: "1.25", letterSpacing: "-0.33px", fontWeight: "400" }],
        "h3": ["22px", { lineHeight: "1.3", letterSpacing: "-0.11px", fontWeight: "400" }],
        "body": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "small": ["14px", { lineHeight: "1.5", letterSpacing: "0.14px", fontWeight: "400" }],
      },
      borderRadius: {
        "sm": "4px",
        "md": "8px",
        "lg": "12px",
        "full": "9999px",
      },
    },
  },
};
