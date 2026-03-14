/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          '50': '#f0f9f0',
          '100': '#d9f0d9',
          '200': '#b3e5b3',
          '300': '#7bc956',
          '400': '#5a9c3a',
          '500': '#4a7c2b',
          '600': '#3d6624',
          '700': '#2d5016',
          '800': '#1f3a10',
          '900': '#12240a',
        },
        maroon: {
          '50': '#fdf2f2',
          '100': '#fde8e8',
          '200': '#fbd5d5',
          '300': '#f8b4b4',
          '400': '#f98080',
          '500': '#ed5555',
          '600': '#d93636',
          '700': '#b91c1c',
          '800': '#A52A2A',
          '900': '#700000',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
