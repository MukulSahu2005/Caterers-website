

export default  {

  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF37",
          light: "#e8c84a",
          dark: "#a8891e",
        },
        royal: {
          DEFAULT: "#3B0A45",
          light: "#5a1268",
          dark: "#25062c",
          deeper: "#0f0314",
        },
        ivory: {
          DEFAULT: "#F8F4E3",
          dark: "#ede7cc",
        },
      },
      fontFamily: {
        cinzel: ["Cinzel", "serif"],
        cormorant: ['"Cormorant Garamond"', "serif"],
        raleway: ["Raleway", "sans-serif"],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        pulseGold: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(212,175,55,0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(212,175,55,0)" },
        },
        rotateSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee:{
          "0%": {transform:"translateX(0%)"},
          "100%":{ transform:"translateX(-50%)"},
        },
      },
      
      animation: {
        shimmer: "shimmer 4s linear infinite",
        float: "float 3s ease-in-out infinite",
        fadeUp: "fadeUp 0.9s ease forwards",
        fadeIn: "fadeIn 1.2s ease forwards",
        pulseGold: "pulseGold 2s ease infinite",
        rotateSlow: "rotateSlow 30s linear infinite",
        marquee:"marquee 10s linear infinite"
      },
    },

  },

  plugins: [],
}