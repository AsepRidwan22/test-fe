/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f5f8fc',
          100: '#e1e9f5',
          200: '#c3d4eb',
          300: '#a4bee1',
          400: '#7d9ecd',
          500: '#5575A5',
          600: '#3e5b84',
          700: '#2e4464',
          800: '#1d2d44',
          900: '#0d1624',
          DEFAULT: '#5575A5',
        },
        'border-form': '#F0F0F0',
        'gray-dark': '#1D1D1D',
        
        // Flattened font colors
        'font-primary': '#111827',
        'font-secondary': '#6b7280',
        'font-light': '#ffffff',

        // Flattened background colors
        'background-overlay': '#FFFFFF0D',
        'background-dark': '#1f2937',
        'background-light': '#ffffff',
        'background-section': '#5575A50A',
      },
      boxShadow: {
        'custom-light': '0px 1px 2px 0px #00000012',
        'custom-medium': '0px 4px 20px 0px #0000000A',
      },
    },
  },
  plugins: [],
}
