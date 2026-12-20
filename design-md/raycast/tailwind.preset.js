/** @type {import("tailwindcss").Config} */
// Raycast design tokens, measured 2026-12-20 from https://www.raycast.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#07080a",
        "grey-700": "#111214",
        "grey-500": "#2f3031",
        "grey-400": "#434345",
        "line": "#ffffff1a",
        "text": "#ffffff",
        "grey-200": "#9c9c9d",
        "grey-300": "#6a6b6c",
        "button": "#e6e6e6",
        "red": "#ff6363",
      },
      fontFamily: { sans: ["Inter", "SF Pro Text", "-apple-system", "sans-serif"] },
      fontSize: {
        "display": ["64px", { lineHeight: "1", letterSpacing: "-1.28px", fontWeight: "600" }],
        "h2": ["56px", { lineHeight: "1.17", letterSpacing: "0.2px", fontWeight: "400" }],
        "h3": ["32px", { lineHeight: "1.2", letterSpacing: "-0.8px", fontWeight: "500" }],
        "lead": ["18px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "body": ["16px", { lineHeight: "1.6", letterSpacing: "0", fontWeight: "500" }],
        "button": ["14px", { lineHeight: "1", letterSpacing: "0", fontWeight: "500" }],
      },
      borderRadius: {
        "sm": "6px",
        "md": "10px",
        "window": "12px",
        "lg": "20px",
      },
    },
  },
};
