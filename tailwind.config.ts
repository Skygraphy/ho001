import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
				display: ['Space Grotesk', 'system-ui', 'sans-serif']
			},
			animation: {
				'fade-in': 'fadeIn 0.5s ease-out',
				'slide-up': 'slideUp 0.4s ease-out',
				'pulse-slow': 'pulse 3s infinite'
			},
			keyframes: {
				fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
				slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } }
			}
		}
	},
	plugins: [require('daisyui')],
	daisyui: {
		themes: [
			{
				printforge: {
					primary: '#6366f1',
					'primary-content': '#ffffff',
					secondary: '#f59e0b',
					'secondary-content': '#000000',
					accent: '#10b981',
					'accent-content': '#ffffff',
					neutral: '#1e1e2e',
					'neutral-content': '#cdd6f4',
					'base-100': '#0f0f1a',
					'base-200': '#1a1a2e',
					'base-300': '#252540',
					'base-content': '#e2e8f0',
					info: '#38bdf8',
					success: '#4ade80',
					warning: '#fbbf24',
					error: '#f87171'
				}
			}
		],
		darkTheme: 'printforge',
		base: true,
		styled: true,
		utils: true,
		logs: false
	}
} satisfies Config;
