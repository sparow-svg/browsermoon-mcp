/** @type {import("tailwindcss").Config} */
// GitHub design tokens, measured 2026-12-20 from https://github.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "ink": "#000000",
        "ink-2": "#58635b",
        "canvas": "#ffffff",
        "tint": "#f2f5f3",
        "line": "#d2d9d4",
        "line-soft": "#e4ebe6",
        "green": "#08872b",
        "black-button": "#000000",
        "purple": "#c898fd",
        "pink": "#ff80d2",
      },
      fontFamily: { sans: ["Mona Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"] },
      fontSize: {
        "display": ["56px", { lineHeight: "1.1", letterSpacing: "0", fontWeight: "440" }],
        "h2": ["40px", { lineHeight: "1.2", letterSpacing: "0", fontWeight: "460" }],
        "h3": ["28px", { lineHeight: "1.35", letterSpacing: "0", fontWeight: "400" }],
        "lead": ["18px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "body": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "label": ["14px", { lineHeight: "1.5", letterSpacing: "0.21px", fontWeight: "400" }],
      },
      borderRadius: {
        "sm": "4px",
        "md": "6px",
        "lg": "8px",
        "xl": "24px",
        "full": "9999px",
      },
    },
  },
};
