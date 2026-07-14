/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: '#060605',
        panel: '#0D0C09',
        ink: '#14120C',
        gold: {
          bright: '#F6E3AC',
          DEFAULT: '#DCB264',
          deep: '#8F6B24',
        },
        cream: '#F4EFE2',
        muted: '#A79F8A',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
        util: ['"Space Grotesk"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        micro: '0.22em',
      },
    },
  },
  plugins: [],
}
