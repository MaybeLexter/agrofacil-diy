import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0f7f2",
          100: "#d5eadb",
          200: "#aed5bc",
          300: "#7bb994",
          400: "#4a9c6f",
          500: "#2d7d52",
          600: "#1e6340",
          700: "#1a4f33",
          800: "#163f29",
          900: "#0d2b1a",
          950: "#081a10",
        },
        terra: {
          50: "#fdf3ee",
          100: "#fae3d4",
          200: "#f4c4a5",
          300: "#eca070",
          400: "#e07a42",
          500: "#c4622d",
          600: "#a84e22",
          700: "#8b3d1c",
          800: "#6f2f16",
          900: "#54220f",
        },
        cream: {
          50: "#fdfaf3",
          100: "#f9f2e3",
          200: "#f2e5c8",
          300: "#e8d4a8",
          400: "#dbbf84",
          500: "#ceaa62",
        },
        bark: {
          100: "#e8ddd0",
          200: "#d4c4b0",
          300: "#b8a08a",
          400: "#9c7d63",
          500: "#7a5c3f",
          600: "#5e4230",
          700: "#432e20",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-out",
        "slide-up": "slideUp 0.35s cubic-bezier(0.16,1,0.3,1)",
        "scale-in": "scaleIn 0.25s ease-out",
        "card-in": "cardIn 0.4s cubic-bezier(0.16,1,0.3,1)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(24px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.96)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        cardIn: {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      boxShadow: {
        card: "0 2px 8px 0 rgba(15,45,28,0.08), 0 1px 2px 0 rgba(15,45,28,0.04)",
        "card-hover":
          "0 8px 24px 0 rgba(15,45,28,0.14), 0 2px 6px 0 rgba(15,45,28,0.06)",
        modal:
          "0 24px 64px 0 rgba(8,26,16,0.28), 0 8px 24px 0 rgba(8,26,16,0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
