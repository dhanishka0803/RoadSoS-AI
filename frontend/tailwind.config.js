/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        emergency: {
          red: "#DC2626",
          orange: "#EA580C",
          yellow: "#D97706",
          green: "#16A34A",
        },
      },
      animation: {
        "emergency-pulse": "emergencyPulse 2s infinite",
        "voice-wave": "voiceWave 0.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
