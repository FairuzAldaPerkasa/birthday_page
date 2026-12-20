/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Silkscreen"', '"Press Start 2P"', 'monospace'],
        'pixel-title': ['"Press Start 2P"', '"Silkscreen"', 'monospace'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#4A3440',
        'ink-muted': '#7A5E6D',
        blush: '#FFD6E0',
        rose: '#F48FB1',
        'rose-deep': '#C96488',
        cream: '#FFFDF9',
        stage: '#FFF8FA',
        lavender: '#E4DCFF',
        mint: '#CFF2DF',
        butter: '#FFF0B8',
        sky: '#D6EEFF',
        twilight: '#1D1F36',
        'twilight-stage': '#252845',
        'twilight-card': '#2F3358',
        'twilight-border': '#777DB5',
        'twilight-ink': '#F7F5FF',
        'twilight-muted': '#C7C9EB',
        starlight: '#FFE6A7',
      },
    },
  },
  plugins: [],
};
