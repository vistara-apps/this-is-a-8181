/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 15% 10%)',
        accent: 'hsl(10 80% 50%)',
        primary: 'hsl(220 80% 50%)',
        surface: 'hsl(220 15% 15%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(0 0% 75%)',
        'broadphase-debug': 'hsla(20, 80%, 50%, 0.3)',
        'narrowphase-debug': 'hsla(120, 80%, 50%, 0.4)',
        'collision-indicator': 'hsl(60 80% 60%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0 0% 0% / 0.1)',
        'focus': '0 0 0 3px hsl(220 80% 50% / 0.6)',
      },
    },
  },
  plugins: [],
}