import type { Config } from "tailwindcss";

/**
 * AgencyFour design tokens.
 *
 * Colors map to CSS variables defined in `app/globals.css` so light/dark
 * theming works at runtime without rebuilding utility classes. Core brand
 * values (Razorpay-inspired):
 *   --brand:        #2F6FED  core brand blue
 *   --brand-dark:   #1E4FB8  hover / active
 *   --brand-soft:   #EEF3FE  light blue backgrounds
 *   --accent:       #6C5CE7  purple used inside gradients
 *   --surface:      #F4F7FE  soft blue-gray sections
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        elevated: "var(--elevated)",
        foreground: "var(--text-primary)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        brand: {
          DEFAULT: "var(--brand)",
          dark: "var(--brand-dark)",
          soft: "var(--brand-soft)",
        },
        accent: "var(--accent)",
        success: "var(--success)",`n        "success-soft": "var(--success-soft)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        navy: "var(--navy)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // 4px-base scale; fluid where it matters
        xs: ["0.75rem", { lineHeight: "1rem" }], // 12 micro
        sm: ["0.875rem", { lineHeight: "1.25rem" }], // 14 caption
        base: ["1rem", { lineHeight: "1.5rem" }], // 16 body
        lg: ["1.125rem", { lineHeight: "1.75rem" }], // 18 large body
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        h4: ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em" }], // 20
        h3: ["1.75rem", { lineHeight: "2.25rem", letterSpacing: "-0.015em" }], // 28
        h2: ["clamp(1.875rem, 1.4rem + 1.6vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }], // 36
        h1: ["clamp(2.25rem, 1.5rem + 2.6vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }], // 48
        display: [
          "clamp(2.5rem, 1.6rem + 3.4vw, 4rem)",
          { lineHeight: "1.05", letterSpacing: "-0.03em" },
        ], // 64/72
      },
      spacing: {
        section: "clamp(5rem, 4rem + 3vw, 8rem)", // 96–128 vertical
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        pill: "999px",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        elevated: "var(--shadow-elevated)",
        "button-hover": "var(--shadow-button-hover)",
        focus: "0 0 0 3px var(--focus-ring)",
      },
      backgroundImage: {
        "brand-gradient": "var(--brand-gradient)",
        "brand-mesh":
          "radial-gradient(at 18% 18%, rgba(47,111,237,0.18) 0px, transparent 50%), radial-gradient(at 82% 12%, rgba(108,92,231,0.16) 0px, transparent 50%), radial-gradient(at 60% 90%, rgba(47,111,237,0.10) 0px, transparent 50%)",
      },
      transitionTimingFunction: {
        "out-quart": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "fade-up": "fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
