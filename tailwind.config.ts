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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        navy: {
          DEFAULT: "#1A3A5C",
          50: "#EDF1F5",
          100: "#D4DFEA",
          200: "#A9BFCF",
          300: "#7E9FB5",
          400: "#537F9A",
          500: "#305F80",
          600: "#284F6B",
          700: "#1F3F56",
          800: "#172F41",
          900: "#1A3A5C",
          950: "#0B1D33",
        },
        amber: {
          DEFAULT: "#C8860A",
          50: "#FEF9F0",
          100: "#FCF0D4",
          200: "#F8DFA8",
          300: "#F0C96E",
          400: "#E8A832",
          500: "#C8860A",
          600: "#A97009",
          700: "#8A5A07",
          800: "#6B4506",
          900: "#4D3104",
        },
        cream: "#F0EAE0",
        warmwhite: "#FAF7F2",
        parchment: "#F5EFE3",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};
export default config;
