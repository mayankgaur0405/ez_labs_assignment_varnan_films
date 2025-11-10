/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'peach': '#FDF7F4',
        'coral': '#E9A89B',
        'orange-red': '#E53935',
        'dark-blue': '#4A5568',
        'navy': '#1E3A8A',
        'yellow-note': '#FEF9C3',
        'text-dark': '#212121',
        'text-gray': '#333333',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'script': ['Dancing Script', 'cursive'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

