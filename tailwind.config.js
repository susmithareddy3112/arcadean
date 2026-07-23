/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#14213D',      // deep academic navy — primary text/surfaces
        parchment: '#EFEDE6', // warm paper background
        brass: '#B08D57',     // credential-gold accent
        slate: '#5C6470',     // secondary text
        seal: '#8B3A3A',      // wax-seal red, used sparingly
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
      },
      backgroundImage: {
        perforation:
          'repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(20,33,61,0.18) 6px, rgba(20,33,61,0.18) 7px)',
      },
    },
  },
  plugins: [],
};
