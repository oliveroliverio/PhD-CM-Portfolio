module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(0, 0%, 25%)",
        input: "hsl(0, 0%, 25%)",
        ring: "hsl(280, 100%, 70%)",
        background: "hsl(0, 0%, 7%)",
        foreground: "hsl(0, 0%, 90%)",
        primary: {
          DEFAULT: "hsl(270, 100%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(270, 65%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        tertiary: {
          DEFAULT: "hsl(200, 90%, 55%)",
          foreground: "hsl(0, 0%, 7%)",
        },
        neutral: {
          DEFAULT: "hsl(0, 0%, 7%)",
          foreground: "hsl(0, 0%, 90%)",
        },
        success: "hsl(145, 70%, 43%)",
        warning: "hsl(36, 100%, 50%)",
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(0, 0%, 15%)",
          foreground: "hsl(0, 0%, 60%)",
        },
        accent: {
          DEFAULT: "hsl(145, 70%, 55%)",
          foreground: "hsl(0, 0%, 7%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 10%)",
          foreground: "hsl(0, 0%, 90%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 10%)",
          foreground: "hsl(0, 0%, 90%)",
        },
        gray: {
          50: "hsl(0, 0%, 95%)",
          100: "hsl(0, 0%, 90%)",
          200: "hsl(0, 0%, 70%)",
          300: "hsl(0, 0%, 60%)",
          400: "hsl(0, 0%, 45%)",
          500: "hsl(0, 0%, 35%)",
          600: "hsl(0, 0%, 25%)",
          700: "hsl(0, 0%, 15%)",
          800: "hsl(0, 0%, 10%)",
          900: "hsl(0, 0%, 5%)",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ['"Space Grotesk"', "sans-serif"],
      },
      fontSize: {
        h1: "3rem",
        h2: "2.12rem",
        h3: "1.5rem",
        body: "1rem",
        "body-lg": "1.25rem",
        "body-xl": "1.56rem",
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      letterSpacing: {
        headline: "-0.025em",
      },
      lineHeight: {
        headline: "1.2",
        body: "1.5",
      },
      backgroundImage: {
        "gradient-1": "linear-gradient(135deg, hsl(270, 100%, 60%) 0%, hsl(200, 90%, 55%) 100%)",
        "gradient-2": "linear-gradient(135deg, hsl(320, 100%, 55%) 0%, hsl(260, 90%, 60%) 100%)",
        "button-border-gradient": "linear-gradient(90deg, hsl(270, 100%, 60%) 0%, hsl(200, 90%, 55%) 100%)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(2rem)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "progress": {
          "0%": {
            width: "0%",
          },
          "100%": {
            width: "100%",
          },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
