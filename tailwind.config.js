/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          emerald: '#075B42',
          cream: '#FFF1E3',
          pink: '#F32683',
          forest: '#17251F',
          travertine: '#DCC8AD',
          rose: '#E9A5BD',
          sand: '#EFE5D9',
          terracotta: '#D97757',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 50px -10px rgba(7, 91, 66, 0.15)',
        'glow-pink': '0 0 35px rgba(243, 38, 131, 0.35)',
        'glow-emerald': '0 0 35px rgba(7, 91, 66, 0.35)',
      }
    },
  },
  plugins: [],
}
