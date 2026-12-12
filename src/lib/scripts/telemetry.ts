import { createClient } from '@supabase/supabase-js'
import { PUBLIC_TELEMETRY_SOURCE } from '$app/env/public'

const SUPABASE_URL = 'https://sfhqtpvzdykhgmxrdnbd.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_pq6j9itvLtgIBJ_pJ-tEtQ_6fmexryP'

const client =
	SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY && PUBLIC_TELEMETRY_SOURCE
		? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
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
