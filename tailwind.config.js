/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep navy — primary dark surface
        navy: {
          950: "#0A0F1C",
          900: "#0D1526",
          800: "#121B33",
          700: "#1A2542",
          600: "#243258",
          500: "#334268",
        },
        // Warm gold — primary accent
        gold: {
          50: "#FBF6E9",
          100: "#F5E9C8",
          200: "#EAD494",
          300: "#DEBE6A",
          400: "#CFA84A",
          500: "#BE9339",
          600: "#9C7A2E",
          700: "#7A5F24",
        },
        // Cream — light surface
        cream: {
          50: "#FDFCF9",
          100: "#F8F5EE",
          200: "#F0EBDD",
        },
        ink: {
          900: "#161A22",
          700: "#3A3F4B",
          500: "#6B7280",
          300: "#AEB4C0",
        },
        success: "#3E7C59",
        danger: "#B3462C",
        warning: "#C08A2E",
        info: "#2E6FA7",
      },
      fontFamily: {
        sans: ["IBM Plex Sans Arabic", "IBM Plex Sans", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(10,15,28,0.04), 0 1px 12px -2px rgba(10,15,28,0.06)",
        "card-dark": "0 1px 2px 0 rgba(0,0,0,0.3), 0 8px 24px -8px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};
