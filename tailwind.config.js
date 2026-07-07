/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F6F5F1',
        ink: '#1E2124',
        muted: '#6B6F76',
        accent: '#0F6466',
        line: '#DEDBD2',
      },
      fontFamily: {
        display: ['var(--font-serif)', 'Georgia', 'serif'],
        body: ['var(--font-sans)', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
