import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: {
          50: '#EBF1FF',
          100: '#D6E3FF',
          200: '#B3CCFF',
          300: '#80B0FF',
          400: '#4D8FFF',
          500: '#2463BA',
          600: '#1A4B8F',
          700: '#123562',
          800: '#0C2544',
          900: '#061426',
        },
        secondary: {
          50: '#FFF9F5',
          100: '#FFF3EB',
          200: '#FFE7D6',
          300: '#FFD6B8',
          400: '#FFC299',
          500: '#FF9E66',
          600: '#F27C3D',
          700: '#D96020',
          800: '#B34D15',
          900: '#8A3A0F',
        },
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
        success: '#10B981',
        warning: '#F59E0B',
      },
      backgroundColor: {
        'dark-bg': '#0F1117',
        'dark-surface': '#1A1D28',
        'dark-surface-hover': '#252937',
        'light-bg': '#F9FAFB',
      },
      borderColor: {
        'dark-border': '#2D3142',
      },
      textColor: {
        'dark-primary': '#F9FAFB',
        'dark-secondary': '#D1D5DB',
        'dark-tertiary': '#9CA3AF',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
