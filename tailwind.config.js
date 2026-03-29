/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './src/**/*.{js,ts,jsx,tsx,mdx}',
      './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
      extend: {
        colors: {
          bg: {
            DEFAULT: '#0C0C0C',
            2: '#111111',
            3: '#161616',
          },
          silver: {
            DEFAULT: '#C8C8C8',
            dim: '#8B8B8B',
            muted: '#5A5A5A',
          },
          bronze: {
            DEFAULT: '#8B7355',
            light: '#B89A72',
            lighter: '#D4B896',
          },
          text: {
            DEFAULT: '#F0F0F0',
            dim: '#9A9A9A',
            muted: '#5A5A5A',
          },
          surface: 'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.08)',
        },
        fontFamily: {
          display: ['Fraunces', 'serif'],
          body: ['DM Sans', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace'],
        },
        fontSize: {
          '2xs': '0.625rem',
          hero: 'clamp(3.5rem, 9vw, 8rem)',
          display: 'clamp(2.5rem, 5vw, 4.5rem)',
          section: 'clamp(2rem, 4vw, 3.5rem)',
        },
        borderRadius: {
          '4xl': '2rem',
          '5xl': '2.5rem',
        },
        backgroundImage: {
          'metallic': 'linear-gradient(135deg, #E8E8E8 0%, #C0C0C0 30%, #A8A8A8 50%, #D0D0D0 70%, #E0E0E0 100%)',
          'bronze-grad': 'linear-gradient(135deg, #D4B896 0%, #B89A72 40%, #8B7355 70%, #C4A882 100%)',
          'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,115,85,0.12) 0%, transparent 60%)',
          'surface-hover': 'rgba(255,255,255,0.07)',
        },
        animation: {
          'bar-rotate': 'barRotate 12s linear infinite',
          'float-pulse': 'floatPulse 3s ease-in-out infinite',
          'fade-up': 'fadeUpIn 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        },
        backdropBlur: {
          xs: '2px',
        },
      },
    },
    plugins: [],
  };