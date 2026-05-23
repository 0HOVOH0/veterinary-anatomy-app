import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        surface: "#F4F8FB",
        ink: "#10243E",
        vessel: {
          heart: "#D9467A",
          artery: "#D64545",
          vein: "#2C6AB6",
          lymph: "#2F9E72",
          nerve: "#D9A404"
        }
      },
      boxShadow: {
        soft: "0 16px 40px rgba(16, 36, 62, 0.08)"
      },
      backgroundImage: {
        "medical-grid":
          "radial-gradient(circle at 1px 1px, rgba(16,36,62,0.08) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
