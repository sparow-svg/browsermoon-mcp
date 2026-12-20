/** @type {import("tailwindcss").Config} */
// Linear design tokens, measured 2026-12-20 from https://linear.app by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#08090a",
        "panel": "#0f1011",
        "panel-2": "#131415",
        "line": "#23252a",
        "line-soft": "#ffffff14",
        "text-1": "#f7f8f8",
        "text-2": "#d0d6e0",
        "text-3": "#8a8f98",
        "text-4": "#62666d",
        "button": "#e5e5e6",
        "lavender": "#828fff",
      },
      fontFamily: { sans: ["Inter Variable", "SF Pro Display", "-apple-system", "sans-serif"] },
      fontSize: {
        "display": ["72px", { lineHeight: "1", letterSpacing: "-1.44px", fontWeight: "510" }],
        "h1": ["44px", { lineHeight: "1", letterSpacing: "-0.44px", fontWeight: "590" }],
        "h2": ["32px", { lineHeight: "1.25", letterSpacing: "-0.16px", fontWeight: "590" }],
        "h3": ["24px", { lineHeight: "1.33", letterSpacing: "0", fontWeight: "590" }],
        "lead": ["18px", { lineHeight: "1.56", letterSpacing: "0", fontWeight: "400" }],
        "body": ["15px", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "400" }],
        "small": ["13px", { lineHeight: "1.7", letterSpacing: "-0.13px", fontWeight: "510" }],
      },
      borderRadius: {
        "sm": "6px",
        "md": "8px",
        "lg": "20px",
        "full": "9999px",
      },
    },
  },
};
