/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          orange: '#FF6B35',
          'orange-light': '#FF8A5B',
          'orange-dark': '#E55A2B',
        },
        dark: {
          bg: '#0F0F0F',
          'bg-light': '#1A1A1A',
          'bg-lighter': '#2A2A2A',
          text: '#FFFFFF',
          'text-secondary': '#B0B0B0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    },
  },
  plugins: [],
}

