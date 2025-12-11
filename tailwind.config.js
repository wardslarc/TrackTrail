/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        'trail-dark': '#1a1f2e',
        'trail-sage': '#7a8f7e',
        'trail-cyan': '#00e5ff',
        'trail-orange': '#ff6b35',
        'trail-amber': '#ffa500',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'monospace'],
        'grotesk': ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
