/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F3A',
          light: '#132D52',
          dark: '#071426',
        },
        tealbrand: {
          DEFAULT: '#0D9488',
          dark: '#0F766E',
          light: '#14B8A6',
          soft: '#ECFDF5',
        },
        gold: {
          DEFAULT: '#C8A24D',
          light: '#DFBE6F',
          dark: '#A68334',
        },
        surface: '#F4F7FA',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(11, 31, 58, 0.08)',
        'elevated': '0 20px 50px -15px rgba(11, 31, 58, 0.16)',
        'card': '0 4px 20px rgba(11, 31, 58, 0.05)',
      }
    },
  },
  plugins: [],
}
