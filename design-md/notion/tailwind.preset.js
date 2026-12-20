/** @type {import("tailwindcss").Config} */
// Notion design tokens, measured 2026-12-20 from https://www.notion.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "ink": "#000000f2",
        "ink-2": "#0000008a",
        "warm-grey": "#78736f",
        "canvas": "#ffffff",
        "warm": "#f6f5f4",
        "line": "#0000001a",
        "button": "#000000",
        "blue": "#2383e2",
      },
      fontFamily: { sans: ["Die Grotesk", "Inter", "-apple-system", "Segoe UI", "sans-serif"] },
      fontSize: {
        "display": ["80px", { lineHeight: "1", letterSpacing: "0", fontWeight: "500" }],
        "h2": ["54px", { lineHeight: "1.04", letterSpacing: "0", fontWeight: "500" }],
        "h3": ["32px", { lineHeight: "1.25", letterSpacing: "0", fontWeight: "700" }],
        "lead": ["18px", { lineHeight: "1.56", letterSpacing: "0", fontWeight: "400" }],
        "body": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "button": ["16px", { lineHeight: "1", letterSpacing: "0", fontWeight: "500" }],
      },
      borderRadius: {
        "sm": "6px",
        "md": "8px",
        "lg": "12px",
        "full": "9999px",
      },
    },
  },
};
