/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#0e2416",
          900: "#14331f",
          800: "#1B4329", // Primary Deep Forest
          700: "#236836", // Primary Accent Forest
          600: "#2d7e44",
          500: "#3d9b58",
          100: "#d9e8dc",
          50: "#eef5f0",
        },
        canvas: {
          DEFAULT: "#FBF9F5", // Warm Linen Canvas
          subtle: "#F7F5F0",  // Off-White Section Canvas
          elevated: "#FFFFFF",
          muted: "#EFECE6",
        },
        sage: {
          light: "#E8EFE6", // Accent Mint/Sage
          DEFAULT: "#C3D9C0", // Sage
          dark: "#8EA98A",
          deep: "#526B4E",
        },
        charcoal: {
          DEFAULT: "#192019", // Deep Charcoal Text (high contrast)
          muted: "#3E4A3E",   // Rich readable editorial text
          soft: "#667566",    // Refined tertiary captions
        },
        border: {
          subtle: "#E6EAE2",
          strong: "#C8D1C4",
        },
      },
      fontFamily: {
        serif: [
          "var(--font-inter)",
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        editorial: [
          "var(--font-inter)",
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        sans: [
          "var(--font-inter)",
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      letterSpacing: {
        tighter: "-0.03em",
        tight: "-0.02em",
        normal: "0",
        wide: "0.025em",
        wider: "0.06em",
        widest: "0.14em",
      },
      boxShadow: {
        botanical: "0 10px 30px -10px rgba(27, 67, 41, 0.08)",
        "botanical-lg": "0 20px 40px -15px rgba(27, 67, 41, 0.12)",
        "botanical-card": "0 2px 12px 0 rgba(25, 32, 25, 0.04)",
      },
    },
  },
  plugins: [],
};
