module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#D2691E", // orange-600 - Warm saffron for cultural warmth and appetite appeal
          50: "#FFF8F0", // orange-50
          100: "#FFECD1", // orange-100
          200: "#FFD4A3", // orange-200
          300: "#FFB366", // orange-300
          400: "#FF9A33", // orange-400
          500: "#FF8000", // orange-500
          600: "#D2691E", // orange-600
          700: "#B8571A", // orange-700
          800: "#9E4716", // orange-800
          900: "#7A3A14", // orange-900
        },
        secondary: {
          DEFAULT: "#8B4513", // amber-800 - Rich terracotta for grounding and sophistication
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          200: "#FDE68A", // amber-200
          300: "#FCD34D", // amber-300
          400: "#FBBF24", // amber-400
          500: "#F59E0B", // amber-500
          600: "#D97706", // amber-600
          700: "#B45309", // amber-700
          800: "#8B4513", // amber-800
          900: "#78350F", // amber-900
        },
        accent: {
          DEFAULT: "#FFD700", // yellow-400 - Golden highlights for premium moments and CTAs
          50: "#FEFCE8", // yellow-50
          100: "#FEF9C3", // yellow-100
          200: "#FEF08A", // yellow-200
          300: "#FDE047", // yellow-300
          400: "#FFD700", // yellow-400
          500: "#EAB308", // yellow-500
          600: "#CA8A04", // yellow-600
          700: "#A16207", // yellow-700
          800: "#854D0E", // yellow-800
          900: "#713F12", // yellow-900
        },
        background: "#FFF8F0", // orange-50 - Warm cream canvas for comfortable reading
        surface: "#F5F5DC", // stone-100 - Subtle beige for card depth and section separation
        text: {
          primary: "#2F1B14", // stone-900 - Dark brown for extended comfortable reading
          secondary: "#6B4423", // stone-600 - Medium brown for clear information hierarchy
        },
        success: {
          DEFAULT: "#228B22", // green-600 - Natural green for positive confirmations and freshness
          50: "#F0FDF4", // green-50
          100: "#DCFCE7", // green-100
          500: "#22C55E", // green-500
          600: "#228B22", // green-600
        },
        warning: {
          DEFAULT: "#FF8C00", // orange-500 - Warm orange for gentle urgency without alarm
          50: "#FFF7ED", // orange-50
          100: "#FFEDD5", // orange-100
          500: "#FF8C00", // orange-500
          600: "#EA580C", // orange-600
        },
        error: {
          DEFAULT: "#CD5C5C", // red-400 - Muted red for helpful concern without panic
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          400: "#CD5C5C", // red-400
          500: "#EF4444", // red-500
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'], // Elegant serif for headlines and cultural storytelling
        inter: ['Inter', 'sans-serif'], // Clean sans-serif for body text and CTAs
        crimson: ['Crimson Text', 'serif'], // Refined serif for accents and quotes
        sans: ['Inter', 'sans-serif'], // Default sans-serif
        serif: ['Playfair Display', 'serif'], // Default serif
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(210, 105, 30, 0.1)', // Subtle warm shadow
        'warm-lg': '0 8px 30px rgba(210, 105, 30, 0.15)', // Deeper warm shadow for interactive elements
      },
      transitionTimingFunction: {
        'organic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // Organic easing for natural feel
      },
      transitionDuration: {
        '300': '300ms', // Standard organic transition duration
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        DEFAULT: '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}