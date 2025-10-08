/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,html}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(96, 32, 0)',
        secondary: 'rgb(251, 191, 36)',
      },
      fontFamily: {
        Caveat: ['Caveat', 'cursive'],
        Berkshire: ['cursive', 'Caveat'],
      },
    },
  },
  plugins: [],
};
