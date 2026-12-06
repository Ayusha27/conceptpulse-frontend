/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'ombre-dark': 'linear-gradient(135deg, #000000 0%, #121214 50%, #27272a 100%)',
        'ombre-light': 'linear-gradient(135deg, #ffffff 0%, #f4f4f5 52%, #e4e4e7 100%)',
        'card-dark': 'linear-gradient(145deg, #09090b 0%, #18181b 100%)',
        'card-light': 'linear-gradient(145deg, #ffffff 0%, #f4f4f5 100%)',
      },
    },
  },
  plugins: [],
};