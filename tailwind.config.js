/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        // Ensure this points to your source code
        './app/**/*.{js,tsx,ts,jsx}',
        './src/**/*.{js,tsx,ts,jsx}'
        // Do the same with `components`, `hooks`, `styles`, or any other top-level directories
    ],
    presets: [require('nativewind/preset')],
    theme: {
        extend: {
            fontFamily: {
                inter: ['Inter-VariableFont_opsz,wght'],
                interItalic: ['Inter-Italic-VariableFont_opsz,wght'],
            },
            fontSize: {
                '18pt': 18,
                '24pt': 24,
                '28pt': 28,
            },
        },
    },
    plugins: [],
};