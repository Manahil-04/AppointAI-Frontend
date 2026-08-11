/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // adjust based on your project
  ],
  darkMode: 'class', // enables class-based dark mode support
  theme: {
    extend: {
    //   colors: {
    //     phunmed: {
    //     'ultra_violet': { DEFAULT: '#654597', 100: '#140e1e', 200: '#281c3c', 300: '#3c295a', 400: '#503778', 500: '#654597', 600: '#8160b6', 700: '#a088c8', 800: '#c0afda', 900: '#dfd7ed' },
    //     'royal_blue': { DEFAULT: '#222a68', 100: '#070815', 200: '#0d112a', 300: '#14193e', 400: '#1b2253', 500: '#222a68', 600: '#3441a0', 700: '#5664c8', 800: '#8f97db', 900: '#c7cbed' },
    //     'mauve': { DEFAULT: '#e2adf2', 100: '#390b47', 200: '#73168f', 300: '#ac21d6', 400: '#c864e7', 500: '#e2adf2', 600: '#e7bcf5', 700: '#edcdf7', 800: '#f3ddfa', 900: '#f9eefc' },
    //     'lavender': { DEFAULT: '#ab81cd', 100: '#23132f', 200: '#45265f', 300: '#68398e', 400: '#8a50b9', 500: '#ab81cd', 600: '#bb99d6', 700: '#ccb2e0', 800: '#ddcceb', 900: '#eee5f5' },
    //     'dark_violet': { DEFAULT: '#9209D1', 100: '#1d022a', 200: '#3b0454', 300: '#58057e', 400: '#7507a8', 500: '#9209d1', 600: '#b220f6', 700: '#c558f8', 800: '#d88ffa', 900: '#ecc7fd' }
    //   }
    // },
      colors: {
        phunmed: {
          light: '#60A5FA',     // Tailwind's blue-400 (optional for hover)
          DEFAULT: '#1D4ED8',   // blue-700 (base)
          dark: '#1E3A8A',      // blue-900 (active)
          text: '#1D4ED8',      // for text-blue-700
          hover: '#2563EB',     // blue-600
          whiteText: '#FFFFFF',  // for tooltips and white text
          phunmed: "#6B46C1",
          phunmedlight: "#9F7AEA"
        }
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
        90: '90',
        100: '100', // for tooltips, modals, etc.
      }
    }
  },
  plugins: []
}
