/** @type {import("tailwindcss").Config} */
// Figma design tokens, measured 2026-12-20 from https://www.figma.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "black": "#000000",
        "white": "#ffffff",
        "grey": "#e6e6e6",
        "white-60": "#ffffff99",
        "line": "#00000029",
      },
      fontFamily: { sans: ["figmaSans", "SF Pro Display", "-apple-system", "sans-serif"] },
      fontSize: {
        "display": ["72px", { lineHeight: "1", letterSpacing: "-1.44px", fontWeight: "400" }],
        "h2": ["44px", { lineHeight: "1.1", letterSpacing: "-0.66px", fontWeight: "400" }],
        "h3": ["30px", { lineHeight: "1.2", letterSpacing: "-0.66px", fontWeight: "400" }],
        "lead": ["18px", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "330" }],
        "body": ["16px", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "400" }],
        "label": ["16px", { lineHeight: "1.3", letterSpacing: "0.48px", fontWeight: "400" }],
      },
      borderRadius: {
        "xs": "2px",
        "sm": "8px",
        "lg": "24px",
        "full": "9999px",
      },
    },
  },
};
