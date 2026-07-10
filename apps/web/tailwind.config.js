module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        voxora: {
          midnight: '#070b17',
          deep: '#0d1120',
          surface: '#111827',
          card: '#0f1629',
          border: '#1e2a45',
          glow: '#49f0e6',
          gold: '#f4c430',
          'gold-dark': '#c9a227',
          'gold-light': '#fde68a',
          rose: '#ff5ec4',
          purple: '#a855f7',
          blue: '#3b82f6',
          green: '#22c55e',
          red: '#ef4444',
          orange: '#f97316',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f4c430 0%, #c9a227 50%, #f4c430 100%)',
        'glow-gradient': 'linear-gradient(135deg, #49f0e6 0%, #3b82f6 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
        'danger-gradient': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        'success-gradient': 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
        'purple-gradient': 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
        'sidebar-gradient': 'linear-gradient(180deg, #0d1120 0%, #070b17 100%)',
      },
      boxShadow: {
        premium: '0 24px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)',
        gold: '0 0 30px rgba(244,196,48,0.25), 0 4px 20px rgba(0,0,0,0.4)',
        glow: '0 0 30px rgba(73,240,230,0.2), 0 4px 20px rgba(0,0,0,0.4)',
        card: '0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        'glow-sm': '0 0 15px rgba(73,240,230,0.15)',
        'gold-sm': '0 0 15px rgba(244,196,48,0.2)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideIn: { from: { opacity: '0', transform: 'translateX(-10px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(73,240,230,0.2)' },
          '50%': { boxShadow: '0 0 30px rgba(73,240,230,0.4)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      fontFamily: {
        voxora: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
