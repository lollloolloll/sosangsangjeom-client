import type { Config } from "tailwindcss";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore

import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./stories/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      height: {
        "safe-screen": "calc(var(--vh, 1vh) * 100)",
      },
      colors: {
        "Wild-Watermelon": {
          50: "#FEF2F3",
          100: "#FEE5E7",
          200: "#FCCFD5",
          300: "#F9A8B2",
          400: "#F35E74",
          500: "#EC4763",
          600: "#D8264D",
          700: "#B61A40",
          800: "#99183C",
          900: "#831839",
          950: "#49081A",
        },
        "Chateau-Green": {
          50: "#EEFBF3",
          100: "#D6F5DF",
          200: "#B0EAC4",
          300: "#7CD9A2",
          400: "#3CB371",
          500: "#23A662",
          600: "#15864E",
          700: "#116B40",
          800: "#105535",
          900: "#0E462C",
          950: "#07271A",
        },
        gray: {
          900: "#000000",
          800: "#333333",
          700: "#595959",
          600: "#777777",
          500: "#9B9B9B",
          400: "#C4C4C4",
          300: "#E7E7E7",
          200: "#F4F5F6",
          100: "#FFFFFF",
        },
      },
      fontFamily: {
        pretendard: ["var(--font-pretendard)", "sans-serif"],
        nps: ["var(--font-nps)", "sans-serif"],
        suit: ["var(--font-suit)", "sans-serif"],
      },
      // 기본값: Pretendard 기준 (건드리지 않음)
      fontSize: {
        "title-l": [
          "28px",
          { lineHeight: "42px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        "title-l-2": [
          "24px",
          { lineHeight: "32px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        title: [
          "20px",
          { lineHeight: "24px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        headline: [
          "18px",
          { lineHeight: "24px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        body: [
          "16px",
          { lineHeight: "24px", fontWeight: "400", letterSpacing: "-0.3px" },
        ],
        callout: [
          "14px",
          { lineHeight: "21px", fontWeight: "400", letterSpacing: "-0.3px" },
        ],
        subheadline: [
          "12px",
          { lineHeight: "18px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        footnote: [
          "12px",
          { lineHeight: "16px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        "caption-1": [
          "10px",
          { lineHeight: "13px", fontWeight: "500", letterSpacing: "-0.3px" },
        ],
        "button-s": [
          "12px",
          {
            lineHeight: "18px",
            fontWeight: "500",
            letterSpacing: "-0.3px",
          },
        ],
        "button-m": [
          "14px",
          {
            lineHeight: "19px",
            fontWeight: "500",
            letterSpacing: "-0.3px",
          },
        ],
        "button-l": [
          "18px",
          {
            lineHeight: "21.6px",
            fontWeight: "500",
            letterSpacing: "-0.3px",
          },
        ],
      },
    },
  },

  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        ".h-safe-screen": {
          height: "100vh", // 기본값: 데스크탑 등
        },
        "@media (max-width: 768px)": {
          ".h-safe-screen": {
            height: "calc(var(--vh, 1vh) * 100)",
          },
        },
      });
    }),
    // 언어별 폰트 및 사이즈 자동 적용 플러그인
    plugin(function ({ addBase, addUtilities }) {
      // 1. 기본 폰트 패밀리 설정
      addBase({
        'html[lang="ko"] body': {
          fontFamily: "var(--font-pretendard), sans-serif",
        },
        'html[lang="en"] body': {
          fontFamily: "var(--font-suit), sans-serif",
        },
      });

      // 2.Suit (영어) 폰트 사이즈 오버라이드

      addUtilities({
        'html[lang="en"] .text-title-l': {
          fontSize: "24px",
          lineHeight: "28px",
          letterSpacing: "-0.3px",
          fontWeight: "500",
        },
        'html[lang="en"] .text-title': {
          fontSize: "20px",
          lineHeight: "20px",
          letterSpacing: "-0.3px",
          fontWeight: "500",
        },
        'html[lang="en"] .text-headline': {
          fontSize: "18px",
          lineHeight: "22px",
          letterSpacing: "-0.3px",
          fontWeight: "500",
        },
        'html[lang="en"] .text-body': {
          fontSize: "16px",
          lineHeight: "24px",
          letterSpacing: "-0.3px",
          fontWeight: "400",
        },
        'html[lang="en"] .text-callout': {
          fontSize: "14px",
          lineHeight: "19px",
          letterSpacing: "-0.3px",
          fontWeight: "400",
        },
        'html[lang="en"] .text-subheadline': {
          fontSize: "12px",
          lineHeight: "18px",
          letterSpacing: "-0.3px",
          fontWeight: "500",
        },
        'html[lang="en"] .text-footnote': {
          fontSize: "12px",
          lineHeight: "16px",
          letterSpacing: "-0.3px",
          fontWeight: "500",
        },
        'html[lang="en"] .text-caption-1': {
          fontSize: "10px",
          lineHeight: "13px",
          letterSpacing: "-0.3px",
          fontWeight: "500",
        },
      });
    }),
  ],
};
export default config;
