/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold: '#c8a96e',
        'gold-light': '#e8d4a0',
        dark: '#060710',
        'dark-card': 'rgba(255,255,255,0.06)',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
};
