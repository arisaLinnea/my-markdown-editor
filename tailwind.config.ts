import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            pre: {
              backgroundColor: "transparent", // Låt highlight.js sköta bakgrunden
              padding: "0",
            },
            code: {
              backgroundColor: "transparent",
            },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
