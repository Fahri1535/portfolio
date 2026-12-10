const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.js'],
  theme: {
    extend: {
      colors: { bg: c('bg'), surface: c('surface'), fg: c('fg'), muted: c('muted'), line: c('line'), accent: c('accent') },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
