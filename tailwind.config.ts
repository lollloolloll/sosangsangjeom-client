import type { Config } from 'tailwindcss';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const config: Config = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
        './stories/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                "Wild-Watermelon": {
                    50:  '#FEF2F3',
                    100: '#FEE5E7',
                    200: '#FCCFD5',
                    300: '#F9A8B2',
                    400: '#F35E74',
                    500: '#EC4763',
                    600: '#D8264D',
                    700: '#B61A40',
                    800: '#99183C',
                    900: '#831839',
                    950: '#49081A',
                },
                "Chateau-Green": {
                    50:  '#EEFBF3',
                    100: '#D6F5DF',
                    200: '#B0EAC4',
                    300: '#7CD9A2',
                    400: '#3CB371',
                    500: '#23A662',
                    600: '#15864E',
                    700: '#116B40',
                    800: '#105535',
                    900: '#0E462C',
                    950: '#07271A',
                },
                pink: {
                    100: '#900B09',
                    75: '#D86E79',
                    50: '#FF8EA5',
                    25: '#FCB3AD',
                    10: '#FFDDE4',
                },
                green: {
                    100: '#02542D',
                    75: '#3B8B5C',
                    50: '#64C27E',
                    25: '#A6E0B5', 
                    10: '#F0FFF4',
                },
                blue: {
                    100: '#3295A4',
                    75: '#4D9FB1', 
                    50: '#5EA3C4',
                    25: '#A5CDE0',
                    10: '#C1DFE4',
                },
                'sky-blue': {
                    100: '#82BFF0',
                },
                yellow: {
                    100: '#FFE578',
                },
                beige: {
                    100: '#EBDDD0',
                },
                gray: {
                    900: '#000000',
                    800: '#333333', 
                    600: '#777777',
                    500: '#9B9B9B',
                    400: '#C4C4C4',
                    300: '#E7E7E7',
                    200: '#F4F5F6',
                    100: '#FFFFFF', 
                },
            },
            fontFamily: {
                pretendard: ['var(--font-pretendard)'],
                suit: ['var(--font-suit)'],
            },
            fontSize: {
                'title-l': ['24px', { lineHeight: '28px', fontWeight: '500' }],
                'title': ['20px', { lineHeight: '20px', fontWeight: '500' }],
                'headline': ['18px', { lineHeight: '22px', fontWeight: '500' }],
                'body': ['16px', { lineHeight: '24px', fontWeight: '400' }],
                'callout': ['14px', { lineHeight: '19px', fontWeight: '400' }],
                'subheadline': ['12px', { lineHeight: '18px', fontWeight: '700' }],
                'footnote': ['12px', { lineHeight: '16px', fontWeight: '300' }],
                'caption-1': ['10px', { lineHeight: '13px', fontWeight: '300' }],
                'button-s': ['0.75rem', { lineHeight: '1.125rem', letterSpacing: '-0.01875rem', fontWeight: '500' }],
                'button-m': ['0.875rem', { lineHeight: '1.1875rem', letterSpacing: '-0.01875rem', fontWeight: '500' }],
                'button-l': ['1.125rem', { lineHeight: '1.35rem', letterSpacing: '-0.01875rem', fontWeight: '500' }],
            },
        },
    },
    plugins: [],
};
export default config;