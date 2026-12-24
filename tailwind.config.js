/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#08080A',
          950: '#050507',
          900: '#08080A',
          800: '#100E15',
          700: '#171320',
        },
        gold: {
          DEFAULT: '#C6B16F',
          light: '#DDD0A0',
          muted: '#9D8B55',
          dim: '#6E613B',
        },
        plum: {
          DEFAULT: '#21172F',
          deep: '#140E1D',
          mid: '#2C1F3E',
          soft: '#3B2B52',
        },
        mist: {
          DEFAULT: '#AAA6B0',
          light: '#D2CFD7',
          dark: '#6F6B76',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widePlus: '0.24em',
      },
      backgroundImage: {
        'veliam-radial':
          'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(33, 23, 47, 0.72), transparent 72%)',
        'veliam-gold-line':
          'linear-gradient(90deg, transparent 0%, rgba(198, 177, 111, 0.45) 50%, transparent 100%)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
