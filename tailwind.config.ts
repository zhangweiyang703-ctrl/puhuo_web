import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#07090d",
        desk: "#131318",
        paper: "#f6f4ef",
        paperdim: "#ece9e1",
        ink: "#14161c",
        inksoft: "#4b5563",
        cyan: { DEFAULT: "#22d3ee", deep: "#0891b2" }
      },
      fontFamily: {
        sans: [
          "PingFang SC",
          "Microsoft YaHei",
          "Noto Sans SC",
          "-apple-system",
          "Segoe UI",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        mono: ["SF Mono", "Cascadia Mono", "Consolas", "Liberation Mono", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;
