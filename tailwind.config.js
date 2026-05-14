/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "2rem",
        "2xl": "3rem"
      }
    },
    extend: {
      colors: {
        party: {
          bg: "#f7f5fb",
          ink: "#17141f",
          muted: "#6c6578",
          glass: "rgba(255,255,255,0.8)",
          violet: "#6d5dfc",
          pink: "#ec2fa3",
          coral: "#ff486f",
          mint: "#74e0a4"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glass: "0 24px 70px rgba(89, 71, 128, 0.16)",
        glow: "0 18px 50px rgba(236, 47, 163, 0.28)",
        soft: "0 14px 45px rgba(38, 28, 74, 0.10)"
      },
      backgroundImage: {
        "party-gradient": "linear-gradient(135deg, #ec2fa3 0%, #ff486f 52%, #6d5dfc 100%)",
        "violet-gradient": "linear-gradient(135deg, #7b61ff 0%, #5139df 100%)",
        "soft-radial": "radial-gradient(circle at top left, rgba(124, 97, 255, .18), transparent 32%), radial-gradient(circle at bottom left, rgba(255, 206, 87, .22), transparent 30%), radial-gradient(circle at top right, rgba(236, 47, 163, .14), transparent 36%)"
      },
      animation: {
        scan: "scan 2.2s ease-in-out infinite",
        pulseSoft: "pulseSoft 2.4s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite"
      },
      keyframes: {
        scan: {
          "0%, 100%": { transform: "translateY(-55%)", opacity: ".1" },
          "45%, 55%": { opacity: ".95" },
          "50%": { transform: "translateY(55%)" }
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: ".8" },
          "50%": { transform: "scale(1.06)", opacity: "1" }
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" }
        }
      },
      screens: {
        xs: "420px",
        "3xl": "1760px"
      }
    }
  },
  plugins: []
};
