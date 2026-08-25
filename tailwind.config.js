/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#EFEBE2',    // warm stone paper, main background
        ink: '#211F1A',      // near-black warm ink, primary text
        charcoal: '#1B1A16', // dark section background
        moss: '#4B5842',     // muted sage, primary accent
        sand: '#C7B89C',     // dim secondary tone, hairlines/borders
        rust: '#9C5B3C',     // muted clay, sparing use only
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(0.82)', opacity: '0.55' },
          '45%': { transform: 'scale(1)', opacity: '1' },
          '55%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0.82)', opacity: '0.55' },
        },
      },
      animation: {
        breathe: 'breathe 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
