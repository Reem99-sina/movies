/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
    "./src/*.{ts,tsx,js,jsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function ({ addComponents }) {
      addComponents({
        ".container": {
          "@screen 2xl": {
            maxWidth: "1920px",
            paddingRight: "2rem",
            paddingLeft: "2rem",
            paddingTop: "1rem" /* 16px */,
            paddingBottom: "1rem" /* 16px */,
            margin: "0 auto",
          },
        },

        ".container-lg": {
          maxWidth: "1470px",
          paddingRight: "2rem" /* 32px */,
          paddingLeft: "2rem" /* 32px */,

          "@media (min-width: 540px)": {
            maxWidth: "540px",
            paddingRight: "1rem" /* 16px */,
            paddingLeft: "1rem" /* 16px */,
          },

          "@media (min-width: 720px)": {
            maxWidth: "720px",
          },

          "@media (min-width: 960px)": {
            maxWidth: "960px",
            paddingRight: "2rem" /* 32px */,
            paddingLeft: "2rem" /* 32px */,
          },

          "@media (min-width: 1140px)": {
            maxWidth: "1140px",
            paddingRight: "2rem" /* 32px */,
            paddingLeft: "2rem" /* 32px */,
          },

          "@media (min-width: 1320px)": {
            maxWidth: "1320px",
            paddingRight: "2rem" /* 32px */,
            paddingLeft: "2rem" /* 32px */,
          },

          "@screen xl": {
            maxWidth: "1450px",
          },
        },
      });
    },
  ],
};
