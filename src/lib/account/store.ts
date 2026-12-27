import type { Session, User } from '@supabase/supabase-js'
import { create } from 'zustand'
import { useProgress } from '../progress'
import { accountsEnabled, returnAddress, supabase } from './client'
import { takeGoogleReply } from './google'
import { emptyRecord, mergeRecords, pick, type SyncedRecord } from './merge'

export type Provider = 'google' | 'github'
export type SyncState = 'off' | 'syncing' | 'saved' | 'error'

export interface Profile {
  name: string
  email?: string
  avatar?: string
  provider?: string
  joined?: string
}

interface AccountState {
  ready: boolean
  user: User | null
  profile: Profile | null
  sync: SyncState
  lastSaved: number | null
  error: string | null
  signIn: (p: Provider) => Promise<void>
  signOut: () => Promise<void>
  signInWithGoogleToken: (token: string, nonce: string) => Promise<void>
}

const profileOf = (u: User): Profile => {
  const m = u.user_metadata ?? {}
  return {
    name: m.full_name || m.name || m.user_name || (u.email ? u.email.split('@')[0] : 'Reader'),
    email: u.email ?? undefined,
    avatar: m.avatar_url || m.picture || undefined,
    provider: u.app_metadata?.provider,
    joined: u.created_at,
  }
}

export const useAccount = create<AccountState>()((set) => ({
  ready: !accountsEnabled,
  user: null,
  profile: null,
  sync: 'off',
  lastSaved: null,
  error: null,
  signIn: async (provider) => {
    if (!supabase) return
    sessionStorage.setItem('manifold-return', window.location.hash || '#/')
    const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: returnAddress() } })
    if (error) set({ error: error.message })
  },
  signInWithGoogleToken: async (token, nonce) => {
    if (!supabase) return
    const { error } = await supabase.auth.signInWithIdToken({ provider: 'google', token, nonce })
    if (error) set({ error: error.message })
  },
  signOut: async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    set({ user: null, profile: null, sync: 'off', lastSaved: null })
  },
}))

let unsubscribeProgress: (() => void) | null = null
let timer: ReturnType<typeof setTimeout> | null = null

async function save(userId: string) {
  if (!supabase) return
  useAccount.setState({ sync: 'syncing' })
  const record = pick(useProgress.getState())
  const { error } = await supabase.from('progress').upsert({ user_id: userId, record, updated_at: new Date().toISOString() })
  useAccount.setState(error ? { sync: 'error', error: error.message } : { sync: 'saved', lastSaved: Date.now(), error: null })
}

async function startSync(user: User) {
  if (!supabase) return
  useAccount.setState({ sync: 'syncing' })
  const { data, error } = await supabase.from('progress').select('record').eq('user_id', user.id).maybeSingle()
  if (error) {
    useAccount.setState({ sync: 'error', error: error.message })
    return
  }
  const saved = (data?.record as SyncedRecord | undefined) ?? emptyRecord()
  useProgress.setState(mergeRecords(pick(useProgress.getState()), saved))
  await save(user.id)
  unsubscribeProgress?.()
  unsubscribeProgress = useProgress.subscribe((s, prev) => {
    if (s.toast !== prev.toast && s.lessons === prev.lessons && s.practice === prev.practice && s.checks === prev.checks && s.marks === prev.marks && s.days === prev.days && s.pythonRuns === prev.pythonRuns) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => void save(user.id), 1500)
  })
}

function stopSync() {
  unsubscribeProgress?.()
  unsubscribeProgress = null
  if (timer) clearTimeout(timer)
}

function onSession(session: Session | null) {
  const user = session?.user ?? null
  const was = useAccount.getState().user
  useAccount.setState({ ready: true, user, profile: user ? profileOf(user) : null })
  if (user && user.id !== was?.id) void startSync(user)
  if (!user) stopSync()
}

/** Call once at start-up. */
export function initAccount() {
  if (!supabase) return
  // Coming back from Google's own sign-in page (the fallback when Google's
  // button can't load): finish signing in with the token it returned.
  const reply = takeGoogleReply()
  if (reply) void useAccount.getState().signInWithGoogleToken(reply.token, reply.nonce)
  // After Google or GitHub sends the reader back, drop ?code= from the address
  // and return to the page they signed in from.
  // Supabase exchanges ?code= and cleans the address itself, so go by the
  // page saved before leaving for Google or GitHub.
  supabase.auth.onAuthStateChange((event, session) => {
    onSession(session)
    const back = sessionStorage.getItem('manifold-return')
    if (session && back && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
      sessionStorage.removeItem('manifold-return')
      if (window.location.hash !== back) {
        window.history.replaceState(null, '', returnAddress() + back)
        window.dispatchEvent(new HashChangeEvent('hashchange'))
      }
    }
  })
  void supabase.auth.getSession().then(({ data }) => onSession(data.session))
}
