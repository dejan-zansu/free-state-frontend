export type AdminCountry = 'ch' | 'at'
export type AdminCountryNotice = 'missing' | 'unreachable'

const STORAGE_KEY = 'adminCountry'
const NOTICE_KEY = 'adminCountryNotice'
const URL_PARAM = 'country'

function isCountry(value: unknown): value is AdminCountry {
  return value === 'ch' || value === 'at'
}

function readStorage(storage: () => Storage, key: string): string | null {
  try {
    return storage().getItem(key)
  } catch {
    return null
  }
}

function writeStorage(
  storage: () => Storage,
  key: string,
  value: string | null
): void {
  try {
    if (value === null) storage().removeItem(key)
    else storage().setItem(key, value)
  } catch {
    return
  }
}

function readCountry(): AdminCountry {
  if (typeof window === 'undefined') return 'ch'
  const fromUrl = new URLSearchParams(window.location.search).get(URL_PARAM)
  if (isCountry(fromUrl)) {
    writeStorage(() => sessionStorage, STORAGE_KEY, fromUrl)
    return fromUrl
  }
  const fromTab = readStorage(() => sessionStorage, STORAGE_KEY)
  if (isCountry(fromTab)) return fromTab
  const stored = readStorage(() => localStorage, STORAGE_KEY)
  return isCountry(stored) ? stored : 'ch'
}

export const ADMIN_COUNTRY: AdminCountry = readCountry()
export const ADMIN_LOCALE = ADMIN_COUNTRY === 'at' ? 'de-DE' : 'de-CH'
export const ADMIN_CURRENCY = ADMIN_COUNTRY === 'at' ? 'EUR' : 'CHF'
export const ADMIN_CENTS = ADMIN_COUNTRY === 'at' ? 'ct' : 'Rp'
export const ADMIN_THOUSANDS = ADMIN_COUNTRY === 'at' ? '.' : "'"
export const ADMIN_DECIMAL = ADMIN_COUNTRY === 'at' ? ',' : '.'

export function setAdminCountry(country: AdminCountry): void {
  writeStorage(() => localStorage, STORAGE_KEY, country)
  writeStorage(() => sessionStorage, STORAGE_KEY, null)
  const url = new URL(window.location.href)
  url.searchParams.delete(URL_PARAM)
  window.location.replace(url.toString())
}

export function revertToSwitzerland(notice: AdminCountryNotice): void {
  writeStorage(() => sessionStorage, NOTICE_KEY, notice)
  setAdminCountry('ch')
}

export function takeAdminCountryNotice(): AdminCountryNotice | null {
  const notice = readStorage(() => sessionStorage, NOTICE_KEY)
  writeStorage(() => sessionStorage, NOTICE_KEY, null)
  return notice === 'missing' || notice === 'unreachable' ? notice : null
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
  if (typeof messages === 'string')
    return messages.replace(/CHF/g, 'EUR').replace(/\bRp\b/g, 'ct') as T
  if (!messages || typeof messages !== 'object') return messages
  return Object.fromEntries(
    Object.entries(messages).map(([key, value]) => [key, euroMessages(value)])
  ) as T
}
