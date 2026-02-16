/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        acid: {
          DEFAULT: '#CCFF00',
          400: '#B8E600',
          500: '#CCFF00',
          600: '#A3CC00',
        },
        'off-white': '#F5F5F0',
        'deep-black': '#0A0A0A',
        'dark-gray': '#2D2D2D',
        'safety-orange': '#FF6B00',
      },
      fontFamily: {
        anton: ['Anton', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
        'ibm-plex': ['IBM Plex Sans', 'sans-serif'],
        'space-mono': ['Space Mono', 'monospace'],
      },
      borderWidth: {
        'raw': '3px',
      },
      boxShadow: {
        'hard': '6px 6px 0px 0px currentColor',
        'hard-lg': '10px 10px 0px 0px currentColor',
        'hard-sm': '3px 3px 0px 0px currentColor',
        'hard-accent': '6px 6px 0px 0px #CCFF00',
      },
      spacing: {
        '128': '32rem',
      },
      zIndex: {
        '9999': '9999',
      },
    },
  },
  plugins: [],
}
