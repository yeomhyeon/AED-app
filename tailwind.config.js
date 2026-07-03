/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Nova Poshta 무드 — Red 메인
        primary: {
          DEFAULT: '#F20505',
          dark: '#C90000',
          soft: '#FFF1F1',
        },
        emergency: {
          DEFAULT: '#E60000',
          dark: '#C90000',
          soft: '#FFF1F1',
        },
        softred: '#FFB3B3',
        success: { DEFAULT: '#16A34A', soft: '#F0FDF4' },
        warning: { DEFAULT: '#F59E0B', soft: '#FFFBEB' },
        ink: '#15202B',
        graytext: '#6B7280',
        canvas: '#F4F5F7',
        cardgray: '#F8F8FA',
        blackcard: '#1E1E1E',
        darkgray: '#2A2D2F',
      },
      fontFamily: {
        sans: [
          'Pretendard',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(21,32,43,0.04), 0 10px 30px rgba(21,32,43,0.06)',
        cardHover: '0 6px 12px rgba(21,32,43,0.08), 0 20px 48px rgba(21,32,43,0.14)',
        fab: '0 10px 28px rgba(242,5,5,0.45)',
        redGlow: '0 8px 24px rgba(242,5,5,0.35)',
      },
      borderRadius: {
        '2.5xl': '20px',
        '3xl': '24px',
        '4xl': '30px',
      },
      keyframes: {
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(230,0,0,0.5)' },
          '70%': { boxShadow: '0 0 0 14px rgba(230,0,0,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(230,0,0,0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        pageIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        emergencyIn: {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
      },
      animation: {
        pulseRing: 'pulseRing 1.8s infinite',
        slideUp: 'slideUp 0.35s ease-out both',
        fadeIn: 'fadeIn 0.3s ease-out both',
        pageIn: 'pageIn 0.32s cubic-bezier(0.16,1,0.3,1) both',
        emergencyIn: 'emergencyIn 0.4s cubic-bezier(0.16,1,0.3,1) both',
        blink: 'blink 1.2s infinite',
      },
    },
  },
  plugins: [],
}
