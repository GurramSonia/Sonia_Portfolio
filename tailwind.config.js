/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        slatebg: '#020617',
        primary: '#2563EB',
        secondary: '#7C3AED',
        accent: '#06B6D4',
        text: '#F8FAFC'
      },
      boxShadow: {
        premium: '0 20px 80px rgba(37, 99, 235, 0.25)'
      }
    }
  },
  plugins: []
};
