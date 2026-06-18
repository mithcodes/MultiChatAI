/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: '#212121',
        sidebar: '#171717',
        surface: '#212121',
        panel: '#171717',
        mutedPanel: '#2f2f2f',
        borderTone: '#3d3d3d',
        softText: '#a9a9a9',
        accent: '#10a37f',
      },
      boxShadow: {
        compose: '0 0 0 1px rgba(255,255,255,.08)',
      },
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
