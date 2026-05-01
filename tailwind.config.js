/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        cream: 'hsl(42 30% 97%)',
        'cream-dark': 'hsl(42 20% 92%)',
        navy: 'hsl(210 30% 12%)',
        'navy-light': 'hsl(210 20% 25%)',
        accent: 'hsl(210 55% 34%)',
        'accent-light': 'hsl(210 55% 44%)',
        'accent-muted': 'hsl(210 30% 70%)',
        'text-muted': 'hsl(210 10% 45%)',
        border: 'hsl(210 15% 88%)',
      },
      borderRadius: {
        DEFAULT: '10px',
        sm: '6px',
        md: '10px',
        lg: '10px',
        xl: '10px',
        '2xl': '10px',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
