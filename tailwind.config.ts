import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "#f9f8f2", light: "#fffef9", deep: "#efede5" },
        ink: {
          DEFAULT: "#1c1b18",
          muted: "#484742",
          faint: "#67665e",
          rule: "#b5b3a8",
          softrule: "#d6d4ca",
        },
        vermilion: "#ed421c",
        oxblood: {
          DEFAULT: "#b63416",
          dark: "#8c2914",
          light: "#ff8766",
        },
        signal: { DEFAULT: "#dedcd3", soft: "#f2efe6" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.75rem, 6.4vw, 6.75rem)",
          { lineHeight: "0.98", letterSpacing: "-0.04em" },
        ],
        "display-lg": [
          "clamp(2.25rem, 4.5vw, 4rem)",
          { lineHeight: "1.05", letterSpacing: "-0.035em" },
        ],
        "display-md": [
          "clamp(2rem, 4vw, 3rem)",
          { lineHeight: "1.05", letterSpacing: "-0.02em" },
        ],
      },
    },
  },
  plugins: [],
};

export default config;
