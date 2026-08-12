/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      dropShadow: {
        'gradient-glow': '0 0 12px rgba(251, 113, 113, 0.5)',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'], 
        oswald: ['Oswald', 'sans-serif'],
      },
      keyframes: {
        typing: {
          '0%': { width: '0%' },
          '100%': { width: '100%' }, 
        },
        blink: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'black' }
        },
        'blink-dark': {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'white' }
        }
      },
      animation: {
        typing: 'typing 2.5s steps(22) forwards, blink 0.8s step-end infinite',
        'typing-dark': 'typing 2.5s steps(22) forwards, blink-dark 0.8s step-end infinite',
      }
    },
  },
  plugins: [],
}

