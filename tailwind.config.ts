import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0f7f1",
          100: "#dceedf",
          200: "#bcdcc2",
          300: "#8fc299",
          400: "#5fa26d",
          500: "#3f854f",
          600: "#2e6a3d",
          700: "#265532",
          800: "#20442a",
          900: "#1b3823",
          950: "#0d1f12",
        },
        earth: {
          50: "#faf8f3",
          100: "#f3eedf",
          200: "#e6dabc",
          300: "#d5c192",
          400: "#c4a468",
          500: "#b78f4f",
          600: "#a17742",
          700: "#825d38",
          800: "#6c4d33",
          900: "#5a402d",
          950: "#332218",
        },
        moss: {
          50: "#f4f7ed",
          100: "#e6ecd6",
          200: "#cedab0",
          300: "#aec282",
          400: "#90a85d",
          500: "#728d44",
          600: "#587034",
          700: "#44572b",
          800: "#384627",
          900: "#303c23",
          950: "#181f10",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "slow-zoom": "slowZoom 20s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          from: { transform: "scale(1)" },
          to: { transform: "scale(1.1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      backgroundImage: {
        "leaf-pattern":
          "radial-gradient(circle at 1px 1px, rgba(143, 194, 153, 0.15) 1px, transparent 0)",
        "gradient-radial":
          "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
