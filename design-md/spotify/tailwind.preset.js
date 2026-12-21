/** @type {import("tailwindcss").Config} */
// Spotify design tokens, measured 2026-12-20 from https://www.spotify.com by BrowserMoon
module.exports = {
  theme: {
    extend: {
      colors: {
        "bg": "#121212",
        "sidebar": "#000000",
        "raised": "#1f1f1f",
        "control": "#333333",
        "text": "#ffffff",
        "muted": "#b3b3b3",
        "green": "#1ed760",
      },
      fontFamily: { sans: ["Figtree", "Circular", "-apple-system", "sans-serif"] },
      fontSize: {
        "section": ["24px", { lineHeight: "1.2", letterSpacing: "0", fontWeight: "700" }],
        "title": ["16px", { lineHeight: "1.3", letterSpacing: "0", fontWeight: "700" }],
        "body": ["16px", { lineHeight: "1.5", letterSpacing: "0", fontWeight: "400" }],
        "small": ["14px", { lineHeight: "1.4", letterSpacing: "0", fontWeight: "400" }],
      },
      borderRadius: {
        "sm": "4px",
        "card": "6px",
        "panel": "8px",
        "pill": "9999px",
        "round": "50%",
      },
    },
  },
};
