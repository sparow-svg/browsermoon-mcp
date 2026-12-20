/** @type {import("tailwindcss").Config} */
// Framer design tokens, measured 2026-12-20 from https://www.framer.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#000000",
        "panel": "#121212",
        "line": "#ffffff14",
        "fill": "#ffffff1a",
        "text": "#ffffff",
        "text-2": "#ffffff99",
        "text-3": "#999999",
        "blue": "#0099ff",
      },
      fontFamily: { sans: ["GT Walsheim", "Inter Variable", "Inter", "-apple-system", "sans-serif"] },
      fontSize: {
        "display": ["54px", { lineHeight: "1", letterSpacing: "-2.16px", fontWeight: "500" }],
        "h2": ["44px", { lineHeight: "1.1", letterSpacing: "-1.76px", fontWeight: "500" }],
        "lead": ["18px", { lineHeight: "1.35", letterSpacing: "-0.2px", fontWeight: "400" }],
        "body": ["15px", { lineHeight: "1.35", letterSpacing: "-0.1px", fontWeight: "400" }],
        "button": ["12px", { lineHeight: "1", letterSpacing: "0", fontWeight: "500" }],
      },
      borderRadius: {
        "xs": "3px",
        "sm": "6px",
        "md": "8px",
        "lg": "18px",
      },
    },
  },
};
