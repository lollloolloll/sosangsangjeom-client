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
                'green': {
                    primary: '#64C27E',
                    secondary: '#D0EDD8',
                },
                'pink': {
                    primary: '#FF8EA5',
                    secondary: '#FFDDE4',
                },
                'deep-green': {
                    primary: '#3295A4',
                    secondary: '#C1DFE4',
                },
                'skyblue': {
                    primary: '#82BFF0'
                },
                'yellow': {
                    primary: '#FFE578'
                },
                'beige': {
                    primary: '#EBDDD0'
                },
                gray: {
                    333: '#333333',
                    777: '#777777',
                }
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
            },
        },
    },
    plugins: [],
};
export default config;