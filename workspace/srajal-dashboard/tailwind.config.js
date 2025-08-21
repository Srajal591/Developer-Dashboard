/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		'./src/**/*.{js,jsx}'
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif']
			},
			colors: {
				brand: {
					DEFAULT: '#6C5CE7',
					soft: '#A29BFE',
					dark: '#4B42B3'
				}
			},
			boxShadow: {
				soft: '0 10px 30px -12px rgba(0,0,0,0.25)'
			},
			backgroundImage: {
				'dots': "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
				'grid': "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)"
			},
			backgroundSize: {
				'dots': '16px 16px',
				'grid': '48px 48px'
			}
		}
	},
	plugins: []
}

