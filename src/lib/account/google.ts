import { googleClientId } from './client'

/* Google Identity Services: the "Sign in with Google" button. */
interface GoogleId {
  initialize: (o: Record<string, unknown>) => void
  renderButton: (el: HTMLElement, o: Record<string, unknown>) => void
}
declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleId } }
  }
}

let loading: Promise<GoogleId | null> | null = null

export function loadGoogle(): Promise<GoogleId | null> {
  if (loading) return loading
  loading = new Promise((resolve) => {
    if (window.google?.accounts?.id) return resolve(window.google.accounts.id)
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.onload = () => resolve(window.google?.accounts?.id ?? null)
    s.onerror = () => resolve(null)
    document.head.appendChild(s)
    setTimeout(() => resolve(window.google?.accounts?.id ?? null), 8000)
  })
  return loading
}

async function sha256Hex(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Draws Google's button into `el`. When the reader picks an account, `onToken`
 * gets Google's ID token and the raw nonce for Supabase to check.
 * Returns false if Google's script couldn't load.
 */
export async function renderGoogleButton(el: HTMLElement, width: number, onToken: (token: string, nonce: string) => void) {
  const id = await loadGoogle()
  if (!id) return false
  const raw = crypto.randomUUID() + crypto.randomUUID()
  const hashed = await sha256Hex(raw)
  id.initialize({
    client_id: googleClientId,
    nonce: hashed,
    use_fedcm_for_button: true,
    callback: (r: { credential?: string }) => r.credential && onToken(r.credential, raw),
  })
  id.renderButton(el, { type: 'standard', theme: document.documentElement.dataset.theme === 'dark' || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches) ? 'filled_black' : 'outline', size: 'large', text: 'continue_with', shape: 'rectangular', logo_alignment: 'left', width })
  return true
}

/**
 * When Google's button can't load (blocked script, strict privacy settings),
 * send the reader to Google directly. Google returns an ID token to this
 * site's own address, so its screen still names the site, not Supabase.
 */
export async function googleRedirect(returnTo: string, home: string) {
  const raw = crypto.randomUUID() + crypto.randomUUID()
  const state = crypto.randomUUID()
  sessionStorage.setItem('eigen-google', JSON.stringify({ raw, state, back: returnTo }))
  const p = new URLSearchParams({
    client_id: googleClientId,
    redirect_uri: home,
    response_type: 'id_token',
    scope: 'openid email profile',
    nonce: await sha256Hex(raw),
    state,
    prompt: 'select_account',
  })
  window.location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + p.toString())
}

/** Reads Google's reply from the address, if there is one, and cleans it up. */
export function takeGoogleReply(): { token: string; nonce: string; back: string } | null {
  const h = window.location.hash
  if (!h.includes('id_token=') && !h.includes('error=')) return null
  const saved = sessionStorage.getItem('eigen-google')
  sessionStorage.removeItem('eigen-google')
  const p = new URLSearchParams(h.slice(1))
  const s = saved ? (JSON.parse(saved) as { raw: string; state: string; back: string }) : null
  window.history.replaceState(null, '', window.location.pathname + window.location.search + (s?.back ?? '#/account'))
  const token = p.get('id_token')
  if (!s || !token || p.get('state') !== s.state) return null
  return { token, nonce: s.raw, back: s.back }
}
