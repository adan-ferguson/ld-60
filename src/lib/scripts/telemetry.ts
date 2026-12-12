import { createClient } from '@supabase/supabase-js'
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY } from '$app/env/public'

const client =
	PUBLIC_SUPABASE_URL && PUBLIC_SUPABASE_PUBLISHABLE_KEY
		? createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY)
		: null

type TrackProps =
	| {
			kind: 'died'
			wave: number
	  }
	| {
			kind: 'wave_completed'
			wave: number
			treasure: boolean
	  }
	| {
			kind: 'game_completed'
			treasures: number
	  }

export const Telemetry = {
	track(event: TrackProps) {
		if (!client) {
			return
		}
		// client.something(event)
	},
}
