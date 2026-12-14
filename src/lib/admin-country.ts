export type AdminCountry = 'ch' | 'at'

const STORAGE_KEY = 'adminCountry'
const URL_PARAM = 'country'

function isCountry(value: unknown): value is AdminCountry {
  return value === 'ch' || value === 'at'
}

function readCountry(): AdminCountry {
  if (typeof window === 'undefined') return 'ch'
  const fromUrl = new URLSearchParams(window.location.search).get(URL_PARAM)
  if (isCountry(fromUrl)) {
    localStorage.setItem(STORAGE_KEY, fromUrl)
    return fromUrl
  }
  const stored = localStorage.getItem(STORAGE_KEY)
  return isCountry(stored) ? stored : 'ch'
}

export const ADMIN_COUNTRY: AdminCountry = readCountry()
export const ADMIN_LOCALE = ADMIN_COUNTRY === 'at' ? 'de-AT' : 'de-CH'
export const ADMIN_CURRENCY = ADMIN_COUNTRY === 'at' ? 'EUR' : 'CHF'
export const ADMIN_CENTS = ADMIN_COUNTRY === 'at' ? 'ct' : 'Rp'

export function setAdminCountry(country: AdminCountry): void {
  localStorage.setItem(STORAGE_KEY, country)
  const url = new URL(window.location.href)
  url.searchParams.delete(URL_PARAM)
  window.location.replace(url.toString())
}

export function bridgedPath(url: string | undefined): string | undefined {
  if (
    ADMIN_COUNTRY !== 'at' ||
    !url?.startsWith('/') ||
    typeof window === 'undefined' ||
    !window.location.pathname.includes('/admin') ||
    url.startsWith('/at/') ||
    url.startsWith('/admin/push')
  ) {
    return url
  }
  const isMe = url === '/auth/me' || url.startsWith('/auth/me?')
  if (url.startsWith('/auth/') && !isMe) return url
  return `/at${url}`
}

export function euroMessages<T>(messages: T): T {
  if (typeof messages === 'string') return messages.replace(/CHF/g, 'EUR').replace(/\bRp\b/g, 'ct') as T
  if (!messages || typeof messages !== 'object') return messages
  return Object.fromEntries(
    Object.entries(messages).map(([key, value]) => [key, euroMessages(value)])
  ) as T
}
