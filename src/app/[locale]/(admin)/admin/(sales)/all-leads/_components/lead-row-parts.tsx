'use client'

import { useTranslations } from 'next-intl'

import type { AllLeadRow } from '@/services/all-leads.service'

const DATE_TIME = new Intl.DateTimeFormat('de-CH', {
  timeZone: 'Europe/Zurich',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

export const formatReceived = (iso: string) => DATE_TIME.format(new Date(iso))
export const leadName = (row: AllLeadRow) =>
  [row.firstName, row.lastName].filter(Boolean).join(' ') || null
export const leadPlace = (row: AllLeadRow) =>
  [row.postalCode, row.city].filter(Boolean).join(' ') || null

const stop = (event: React.MouseEvent) => event.stopPropagation()
const LINK_CLASS =
  'break-words text-[#062E25] underline-offset-4 outline-none hover:underline focus-visible:underline'

export function PhoneLink({ phone }: { phone: string | null }) {
  return phone ? (
    <a
      href={`tel:${phone.replace(/\s+/g, '')}`}
      onClick={stop}
      className={LINK_CLASS}
    >
      {phone}
    </a>
  ) : null
}

export function EmailLink({ email }: { email: string | null }) {
  return email ? (
    <a href={`mailto:${email}`} onClick={stop} className={LINK_CLASS}>
      {email.split('@')[0]}
      <wbr />@{email.split('@').slice(1).join('@')}
    </a>
  ) : null
}

export function TypeLabel({ row }: { row: AllLeadRow }) {
  const t = useTranslations('admin.allLeads')
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {t(`types.${row.type}`)}
      {row.origin === 'outbound' ? (
        <span className="rounded-full bg-[#062E25]/10 px-2 py-0.5 text-sm font-medium">
          {t('originOutbound')}
        </span>
      ) : null}
    </span>
  )
}

export function StatusLabel({ status }: { status: string }) {
  const tl = useTranslations('admin.statusLabels')
  return <>{tl.has(status) ? tl(status) : status}</>
}
