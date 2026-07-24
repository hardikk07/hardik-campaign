/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0D10',
        surface: '#12171C',
        surface2: '#171D23',
        ivory: '#F2EFE9',
        muted: '#7C8791',
        gold: {
          DEFAULT: '#C9A15C',
          light: '#E4C486',
          dark: '#9C7A3F'
        },
        leaf: {
          DEFAULT: '#4C7A63',
          light: '#6C9B82',
          dark: '#33564A'
        }
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      letterSpacing: {
        widest2: '.35em'
      }
    }
  },
  plugins: []
}
