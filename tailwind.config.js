/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ws: {
          dune: '#32302F',
          white: '#FFFFFF',
          graphite: '#3D3B39',
          fog: '#8A8785',
          cloud: '#F7F5F2',
          copper: '#C8704A',
          success: '#2DB87B',
          error: '#E05D50',
          cream: '#FFF8ED',
          sand: '#E8E0D4',
        }
      },
      fontFamily: {
        sans: ['Jost', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        'eyebrow': ['11px', { lineHeight: '16px', letterSpacing: '0.15em', fontWeight: '500' }],
        'label': ['14px', { lineHeight: '20px', fontWeight: '500', letterSpacing: '0.01em' }],
        'body': ['16px', { lineHeight: '26px', fontWeight: '400', letterSpacing: '0.01em' }],
        'subtext': ['18px', { lineHeight: '28px', fontWeight: '500' }],
        'headline': ['32px', { lineHeight: '38px', fontWeight: '700', letterSpacing: '-0.01em' }],
        'headline-lg': ['44px', { lineHeight: '48px', fontWeight: '700', letterSpacing: '-0.02em' }],
        'big-number': ['56px', { lineHeight: '60px', fontWeight: '700', letterSpacing: '-0.02em' }],
        'big-number-lg': ['64px', { lineHeight: '68px', fontWeight: '700', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        'card': '16px',
        'button': '100px',
      },
      boxShadow: {
        'card': '0 2px 16px rgba(50, 48, 47, 0.12)',
        'card-hover': '0 8px 32px rgba(50, 48, 47, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'count-up': 'countUp 1s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
