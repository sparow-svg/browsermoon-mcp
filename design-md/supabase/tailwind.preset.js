/** @type {import("tailwindcss").Config} */
// Supabase design tokens, measured 2026-12-20 from https://supabase.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#fdfdfd",
        "card": "#ffffff",
        "line": "#00000014",
        "ink": "#030303",
        "body": "#696969",
        "strong": "#464646",
        "brand": "#0e7e4e",
        "on-brand": "#fafcfb",
        "brand-text": "#15593b",
      },
      fontFamily: { sans: ["Manrope", "system-ui (headlines); Inter", "system-ui", "sans-serif (text)"] },
      fontSize: {
        "display": ["46px", { lineHeight: "1", letterSpacing: "0", fontWeight: "500" }],
        "h2": ["34px", { lineHeight: "1.2", letterSpacing: "0", fontWeight: "600" }],
        "title": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "600" }],
        "body": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "450" }],
        "small": ["14px", { lineHeight: "1.43", letterSpacing: "0", fontWeight: "450" }],
      },
      borderRadius: {
        "sm": "5px",
        "md": "8px",
        "card": "10.7px",
        "lg": "16px",
        "xl": "21px",
        "pill": "9999px",
      },
    },
  },
};
