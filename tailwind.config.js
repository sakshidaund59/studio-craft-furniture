/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F5F0E8',
          light: '#FAF7F2',
          warm: '#EDE5D7',
        },
        champagne: {
          DEFAULT: '#D8C5A5',
          light: '#E7DAC2',
          dark: '#BFA782',
        },
        walnut: {
          DEFAULT: '#604735',
          light: '#7A5D47',
          dark: '#3A2B20',
          deep: '#241B14',
        },
        charcoal: {
          DEFAULT: '#242321',
          soft: '#4B4742',
          muted: '#77716A',
        },
        gilded: {
          DEFAULT: '#C29F5A',
          light: '#D7BA7E',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'luxury': '0 24px 60px -20px rgba(36, 35, 33, 0.14)',
        'luxury-hover': '0 32px 75px -18px rgba(96, 71, 53, 0.22)',
        'glass': '0 8px 32px rgba(36, 35, 33, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
        'subtle': '0 4px 20px -4px rgba(36, 35, 33, 0.06)',
      },
    },
  },
  plugins: [],
};
