
const colors = require('tailwindcss/colors');

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: '#800000',
        golden: '#D4AF37',
      },
      fontFamily: {
        'the-seasons': ['"The Seasons"', 'serif'],
      },
    },
  },
  plugins: [],
};
