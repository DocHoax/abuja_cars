import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#D7192D",
        "primary-hover": "#B91426",
        "primary-light": "#FCE8EB",
        secondary: "#101820",
        "secondary-light": "#19232D",
        background: "#FFFFFF",
        "background-alt": "#F5F6F7",
        "background-dark": "#0D141C",
        surface: "#FFFFFF",
        "surface-muted": "#F7F7F7",
        "text-primary": "#111111",
        "text-secondary": "#555B61",
        "text-muted": "#777777",
        "text-inverse": "#FFFFFF",
        border: "#E5E5E5",
        divider: "#2A323A",
        overlay: "rgba(7, 13, 19, 0.65)",
        "overlay-light": "rgba(7, 13, 19, 0.25)",
        success: "#198754",
        warning: "#E8A317",
      },
      fontFamily: {
        heading: ["'Montserrat'", "Arial", "sans-serif"],
        body: ["'Inter'", "Arial", "sans-serif"],
        navigation: ["'Montserrat'", "Arial", "sans-serif"],
      },
      fontSize: {
        xs: "11px",
        sm: "12px",
        base: "14px",
        md: "16px",
        lg: "18px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "42px",
        hero: "64px",
      },
      letterSpacing: {
        normal: "0px",
        heading: "-1px",
        uppercase: "0.8px",
        navigation: "0.3px",
      },
      borderRadius: {
        none: "0px",
        small: "3px",
        medium: "5px",
        large: "8px",
      },
      boxShadow: {
        card: "0 2px 12px rgba(0,0,0,0.06)",
        hover: "0 8px 28px rgba(0,0,0,0.12)",
        navigation: "0 2px 10px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};
export default config;
