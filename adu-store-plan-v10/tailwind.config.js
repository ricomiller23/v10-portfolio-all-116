/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pine: {
          50: '#f2f7f4',
          100: '#e1ede6',
          700: '#225241',
          800: '#1b4335',
          900: '#16352a', // Deep Pine brand sidebar
        },
        paper: '#f6f4ee', // Warm paper canvas
        blueprint: {
          500: '#27537d', // Blueprint blue primary
          600: '#1f4366',
        },
        amberbrand: '#dd8420', // Amber hot accent
        garden: '#2f7d54', // Garden green success
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
