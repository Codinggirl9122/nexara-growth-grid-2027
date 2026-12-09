/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#061B42',
        'navy-deep': '#04122D',
        royal: '#0755B8',
        sky: '#35A9F5',
        ice: '#F5F9FF',
        gold: '#D9AA43',
        'gold-soft': '#F5D98D',
      },
      fontFamily: {
        display: ['Outfit', 'DM Sans', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
      },
    },
  },
  plugins: [],
}
