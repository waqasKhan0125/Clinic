import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      border: "hsl(var(--border))", input: "hsl(var(--input))", ring: "hsl(var(--ring))",
      background: "hsl(var(--background))", foreground: "hsl(var(--foreground))",
      primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
      secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
      muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
      accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
      card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      pine: {50:"#eefaf5",100:"#d7f2e6",200:"#b2e4cf",300:"#7fcdb1",400:"#47ad8d",500:"#27906f",600:"#17745a",700:"#125d49",800:"#0f4a3c",900:"#0a352c",950:"#06231d"},
      mint: {50:"#f4fbf8",100:"#e8f6f0",200:"#d2ecdf"},
      cream: "#fbf9f4",
      gold: {300:"#ecd28a",400:"#e3b94e",500:"#d4a017",600:"#b8860b"},
      teal2: {50:"#eefaf5",100:"#d7f2e6",500:"#27906f",600:"#17745a",700:"#125d49",800:"#0f4a3c",900:"#0a352c"},
    },
    fontFamily: { sans: ["var(--font-inter)","system-ui","sans-serif"], serif: ["var(--font-fraunces)","Georgia","serif"] },
    borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
    boxShadow: {
      soft: "0 1px 2px rgba(6,35,29,.04), 0 12px 32px -12px rgba(6,35,29,.14)",
      lift: "0 2px 4px rgba(6,35,29,.05), 0 24px 48px -16px rgba(6,35,29,.22)",
      glow: "0 18px 40px -14px rgba(23,116,90,.45)",
    },
    keyframes: {
      marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-9px)" } },
      blob: {
        "0%,100%": { transform: "translate(0,0) scale(1)" },
        "33%": { transform: "translate(36px,-28px) scale(1.12)" },
        "66%": { transform: "translate(-28px,22px) scale(0.94)" },
      },
      "blob-slow": {
        "0%,100%": { transform: "translate(0,0) scale(1)" },
        "50%": { transform: "translate(-44px,-30px) scale(1.16)" },
      },
      "pulse-ring": {
        "0%": { boxShadow: "0 0 0 0 rgba(16,185,129,.55)" },
        "70%": { boxShadow: "0 0 0 7px rgba(16,185,129,0)" },
        "100%": { boxShadow: "0 0 0 0 rgba(16,185,129,0)" },
      },
      "bar-grow": { from: { transform: "scaleY(0)" }, to: { transform: "scaleY(1)" } },
    },
    animation: {
      marquee: "marquee 34s linear infinite",
      floaty: "floaty 5s ease-in-out infinite",
      "floaty-slow": "floaty 7s ease-in-out infinite",
      blob: "blob 16s ease-in-out infinite",
      "blob-slow": "blob-slow 22s ease-in-out infinite",
      "pulse-ring": "pulse-ring 2s ease-out infinite",
      "bar-grow": "bar-grow .8s cubic-bezier(.22,1,.36,1) both",
    },
  }},
  plugins: [],
};
export default config;
