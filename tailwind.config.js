/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#050A15",
        "electric-blue": "#007BFF",
        "electric-blue-bright": "#2E9BFF",
        "slate-text": "#94A3B8",
      },
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
      },
      boxShadow: {
        "glow-sm": "0 0 15px rgba(0, 123, 255, 0.3)",
        "glow-md": "0 0 30px rgba(0, 123, 255, 0.45)",
        "glow-lg": "0 0 60px rgba(0, 123, 255, 0.5)",
        "glow-xl": "0 0 80px rgba(0, 123, 255, 0.6)",
      },
      backgroundImage: {
        "blue-radial":
          "radial-gradient(ellipse at 20% 50%, rgba(0, 123, 255, 0.15) 0%, transparent 60%)",
        "blue-radial-hero":
          "radial-gradient(ellipse at 10% 60%, rgba(0, 123, 255, 0.2) 0%, transparent 55%)",
        "grid-pattern":
          "linear-gradient(rgba(0,123,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,123,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-size": "60px 60px",
      },
      animation: {
        pulse: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-ring": "pulse-ring 2.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(0, 123, 255, 0.5)" },
          "70%": { transform: "scale(1)", boxShadow: "0 0 0 14px rgba(0, 123, 255, 0)" },
          "100%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(0, 123, 255, 0)" },
        },
      },
    },
  },
  plugins: [],
};
