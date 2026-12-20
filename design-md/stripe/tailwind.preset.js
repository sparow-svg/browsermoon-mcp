/** @type {import("tailwindcss").Config} */
// Stripe design tokens, measured 2026-12-20 from https://stripe.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "primary": "#533afd",
        "primary-border": "#b9b9f9",
        "ink": "#061b31",
        "body": "#50617a",
        "muted": "#64748d",
        "canvas": "#ffffff",
        "canvas-soft": "#f8fafd",
        "hairline": "#e5edf5",
        "navy": "#0d1738",
      },
      fontFamily: { sans: ["sohne-var", "SF Pro Display", "-apple-system", "sans-serif"] },
      fontSize: {
        "display": ["56px", { lineHeight: "1.03", letterSpacing: "-1.4px", fontWeight: "300" }],
        "h1": ["48px", { lineHeight: "1.15", letterSpacing: "-0.96px", fontWeight: "300" }],
        "h2": ["32px", { lineHeight: "1.1", letterSpacing: "-0.64px", fontWeight: "300" }],
        "h3": ["26px", { lineHeight: "1.12", letterSpacing: "-0.26px", fontWeight: "300" }],
        "body": ["16px", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "300" }],
        "button": ["16px", { lineHeight: "1", letterSpacing: "0", fontWeight: "400" }],
      },
      borderRadius: {
        "sm": "4px",
        "md": "6px",
        "lg": "16px",
      },
    },
  },
};
