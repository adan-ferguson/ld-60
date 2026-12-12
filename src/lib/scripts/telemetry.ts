import { createClient } from '@supabase/supabase-js'
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY } from '$app/env/public'

function tryGetClient() {
	if (!PUBLIC_SUPABASE_URL || !PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
		return null
	}
	return createClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY)
}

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
		const client = tryGetClient()
		if (!client) {
			return
		}
		// client.something(event)
	},
}
