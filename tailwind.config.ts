import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Taken from the logo: the roof, the M and the chimney.
        roof: { DEFAULT: "#034b45", light: "#0b625a" },
        navy: "#02103a",
        chimney: { DEFAULT: "#17803a", bright: "#7be495" },
        frost: "#e9f3ee",
        line: "#c9dbd2",
        alert: "#b42318",
      },
      fontFamily: { sans: ['"Archivo Variable"', "system-ui", "sans-serif"] },
      maxWidth: { page: "76rem" },
      keyframes: {
        booked: { from: { opacity: "0", transform: "translateY(-10px)" } },
      },
      animation: { booked: "booked .45s cubic-bezier(.2,.8,.3,1) backwards" },
    },
  },
} satisfies Config;
