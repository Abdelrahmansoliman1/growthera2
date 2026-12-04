/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // hover: styles only apply on devices with a real pointer, so a tap on a
  // phone doesn't leave a card stuck in its hover state.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      // Brand palette from the Growth Era Company Profile 2026.
      colors: {
        ink: "#080808", // primary background
        surface: "#171717", // cards, secondary surfaces
        line: "#292929", // borders and dividers
        muted: "#A0A0A0", // secondary text
        era: {
          green: "#8BE600", // primary accent
        },
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        label: "0.28em",
      },
      maxWidth: {
        site: "80rem",
      },
    },
  },
  plugins: [],
};
