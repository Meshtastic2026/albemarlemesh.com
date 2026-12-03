/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                paper: '#ffffff',
                ink: '#16201b',
                moss: '#3c5a47',
                signal: '#e2531b',
                line: '#e2e5e1',
            },
            fontFamily: {
                sans: ['"Inter"', 'system-ui', 'sans-serif'],
            },
            typography: ({ theme }) => ({
                mesh: {
                    css: {
                        '--tw-prose-body': theme('colors.ink'),
                        '--tw-prose-headings': theme('colors.ink'),
                        '--tw-prose-links': theme('colors.ink'),
                        '--tw-prose-bold': theme('colors.ink'),
                        '--tw-prose-counters': theme('colors.signal'),
                        '--tw-prose-bullets': theme('colors.signal'),
                        '--tw-prose-code': theme('colors.moss'),
                        h2: {
                            fontWeight: '700',
                            fontSize: '2rem',
                            lineHeight: '1.2',
                            letterSpacing: '-0.02em',
                            textWrap: 'balance',
                        },
                        a: {
                            fontWeight: '500',
                            textDecorationColor: 'rgb(226 83 27 / 0.55)',
                            textDecorationThickness: '0.09em',
                            textUnderlineOffset: '0.2em',
                            textDecorationSkipInk: 'auto',
                        },
                        'a:hover': { textDecorationColor: theme('colors.signal') },
                        code: {
                            backgroundColor: '#eef1ed',
                            padding: '0.15em 0.4em',
                            borderRadius: '0.25rem',
                            fontWeight: '500',
                        },
                        'code::before': { content: 'none' },
                        'code::after': { content: 'none' },
                    },
                },
            }),
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
