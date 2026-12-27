import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Accounts are optional. They switch on when the build is given the Supabase
 * project's address and its public (anon) key; see docs/ACCOUNTS.md.
 * Without them the site works as before, with progress kept in this browser.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const accountsEnabled = !!(url && anonKey)

export const supabase: SupabaseClient | null = accountsEnabled
  ? createClient(url!, anonKey!, { auth: { flowType: 'pkce', persistSession: true, detectSessionInUrl: true, storageKey: 'manifold-auth' } })
  : null

/** Where Google or GitHub sends the reader back to: the site's own root. */
export const returnAddress = () => window.location.origin + import.meta.env.BASE_URL
