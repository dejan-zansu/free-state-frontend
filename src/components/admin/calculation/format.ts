import { ADMIN_CURRENCY, ADMIN_LOCALE } from '@/lib/admin-country'
export function fmtNumber(n: number | null | undefined, digits = 0) {
  if (n == null || Number.isNaN(n)) return '-'
  return n.toLocaleString(ADMIN_LOCALE, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

export function fmtChf(n: number | string | null | undefined) {
  if (n == null) return '-'
  const value = typeof n === 'string' ? parseFloat(n) : n
  if (Number.isNaN(value)) return '-'
  return `${ADMIN_CURRENCY} ${value.toLocaleString(ADMIN_LOCALE, { maximumFractionDigits: 0 })}`
}

export function fmtDateTime(value: string | Date) {
  const date = typeof value === 'string' ? new Date(value) : value
  return date.toLocaleString(ADMIN_LOCALE, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
