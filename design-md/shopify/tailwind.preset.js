/** @type {import("tailwindcss").Config} */
// Shopify design tokens, measured 2026-12-20 from https://www.shopify.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#000000",
        "panel": "#02090a",
        "panel-green": "#041e18",
        "panel-blue": "#000a1e",
        "text": "#ffffff",
        "body": "#9dabad",
        "muted": "#a1a1aa",
        "button": "#ffffff",
        "mint": "#36f4a4",
      },
      fontFamily: { sans: ["Inter", "Helvetica", "Arial", "sans-serif"] },
      fontSize: {
        "display": ["56px", { lineHeight: "1.08", letterSpacing: "-1.68px", fontWeight: "330" }],
        "h3": ["44px", { lineHeight: "1.1", letterSpacing: "-1.3px", fontWeight: "330" }],
        "lead": ["24px", { lineHeight: "1.3", letterSpacing: "0", fontWeight: "400" }],
        "title": ["20px", { lineHeight: "1.3", letterSpacing: "0", fontWeight: "450" }],
        "body": ["18px", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "400" }],
        "button": ["18px", { lineHeight: "1", letterSpacing: "0", fontWeight: "550" }],
      },
      borderRadius: {
        "sm": "4px",
        "md": "8px",
        "lg": "12px",
        "pill": "9999px",
      },
    },
  },
};
