/** @type {import("tailwindcss").Config} */
// Apple design tokens, measured 2026-12-20 from https://www.apple.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "ink": "#1d1d1f",
        "ink-2": "#6e6e73",
        "on-dark": "#f5f5f7",
        "canvas": "#ffffff",
        "tile": "#f5f5f7",
        "tile-dark": "#000000",
        "blue": "#0071e3",
        "link": "#0066cc",
        "link-on-dark": "#2997ff",
      },
      fontFamily: { sans: ["SF Pro Display", "SF Pro Text", "-apple-system", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"] },
      fontSize: {
        "hero": ["56px", { lineHeight: "1.07", letterSpacing: "-0.28px", fontWeight: "600" }],
        "tile": ["40px", { lineHeight: "1.1", letterSpacing: "0", fontWeight: "600" }],
        "subtitle": ["21px", { lineHeight: "1.19", letterSpacing: "0", fontWeight: "400" }],
        "body": ["17px", { lineHeight: "1.24", letterSpacing: "0", fontWeight: "400" }],
        "button": ["17px", { lineHeight: "1", letterSpacing: "0", fontWeight: "400" }],
        "small": ["12px", { lineHeight: "1.33", letterSpacing: "-0.12px", fontWeight: "400" }],
      },
      borderRadius: {
        "pill": "980px",
        "sm": "8px",
        "card": "18px",
      },
    },
  },
};
