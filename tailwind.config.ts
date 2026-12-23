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
    },
    animation: {
      marquee: "marquee 34s linear infinite",
      floaty: "floaty 5s ease-in-out infinite",
      "floaty-slow": "floaty 7s ease-in-out infinite",
    },
  }},
  plugins: [],
};
export default config;
