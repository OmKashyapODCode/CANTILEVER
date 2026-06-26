export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // supports class-based dark mode
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      colors: {
        // Soft custom pastel colors matching the mockup
        brand: {
          blue: {
            light: '#dbeafe',
            DEFAULT: '#3b82f6',
            dark: '#1d4ed8',
          },
          purple: {
            light: '#f3e8ff',
            DEFAULT: '#a855f7',
            dark: '#6b21a8',
          },
          yellow: {
            light: '#fef9c3',
            DEFAULT: '#eab308',
            dark: '#854d0e',
          },
          orange: {
            light: '#ffedd5',
            DEFAULT: '#f97316',
            dark: '#c2410c',
          },
          green: {
            light: '#dcfce7',
            DEFAULT: '#22c55e',
            dark: '#15803d',
          }
        }
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 8px -1px rgba(0, 0, 0, 0.03)',
        'premium-hover': '0 12px 30px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
