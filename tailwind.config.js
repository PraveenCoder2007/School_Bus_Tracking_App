export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#0066CC',
        secondary: '#FF9900',
        sidebar: '#232F3E',
        textPrimary: '#232F3E',
        textSecondary: '#687078',
        success: '#31A31C',
        warning: '#FF9900',
        error: '#D13212',
        border: '#D5DBDB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
