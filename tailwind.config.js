/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#123C69",
        steel: "#94A3B8",
        cyan: "#34D5F6",
        frost: "#EAF7FB",
        graphite: "#E8F6FA",
      },
      boxShadow: {
        glow: "0 0 42px rgba(52, 213, 246, 0.18)",
        metal: "inset 0 1px 0 rgba(255,255,255,.14), 0 22px 60px rgba(2,8,23,.18)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(148,163,184,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.14) 1px, transparent 1px)",
        radialGlow: "radial-gradient(circle at 50% 0%, rgba(52,213,246,.24), transparent 44%)",
      },
      screens: {
        "3xl": "1800px",
      },
    },
  },
  plugins: [],
};
