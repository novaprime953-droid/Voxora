module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        voxora: {
          midnight: '#0f172a',
          glow: '#49f0e6',
          gold: '#f4c430',
          rose: '#ff5ec4',
          surface: '#111827',
        },
      },
      boxShadow: {
        premium: '0 24px 80px rgba(20, 25, 54, 0.15)',
      },
      fontFamily: {
        voxora: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
