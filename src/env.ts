import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	ADAPTER: {
		public: false,
		schema: (val) => (['static', 'vercel'].includes(val ?? 'vercel') ? val : 'vercel'),
	},
	PUBLIC_SUPABASE_PUBLISHABLE_KEY: {
		public: true,
	},
	PUBLIC_SUPABASE_URL: {
		public: true,
	},
})
