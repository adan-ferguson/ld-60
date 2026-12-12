import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
	ADAPTER: {
		public: false,
		schema: (val) => (['static', 'vercel'].includes(val ?? 'vercel') ? val : 'vercel'),
	},
	PUBLIC_SUPABASE_PUBLISHABLE_KEY: {
		public: true,
		static: true,
		schema: (value) => value?.trim() || undefined,
	},
	PUBLIC_SUPABASE_URL: {
		public: true,
		static: true,
		schema: (value) => value?.trim() || undefined,
	},
	PUBLIC_TELEMETRY_SOURCE: {
		public: true,
		static: true,
		schema: (value) => value?.trim() || undefined,
	},
})
