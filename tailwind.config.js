// tailwind.config.js
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          600: '#0056b3',
        },
        orange: {
          500: '#ff6b35',
        },
        red: {
          600: '#d32f2f',
        },
      },
    },
  },
  plugins: [],
}