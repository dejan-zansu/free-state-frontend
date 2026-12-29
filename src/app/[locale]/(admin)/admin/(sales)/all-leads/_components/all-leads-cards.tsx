'use client'

import { useLocale } from 'next-intl'
import Link from 'next/link'

import { LeadOfferButton } from '@/components/admin/LeadOfferButton'
import { LeadPdfButton } from '@/components/admin/LeadPdfButton'
import { Skeleton } from '@/components/ui/skeleton'
import type { AllLeadRow } from '@/services/all-leads.service'

import {
  EmailLink,
  formatReceived,
  leadName,
  leadPlace,
  PhoneLink,
  StatusLabel,
  TypeLabel,
} from './lead-row-parts'

export function AllLeadsCards({
  rows,
  loading,
}: {
  rows: AllLeadRow[]
  loading: boolean
}) {
  const locale = useLocale()

  if (loading) {
    return (
      <div className="flex flex-col gap-3 md:hidden">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-36 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3 md:hidden">
      {rows.map(row => {
        const name = leadName(row)
        return (
          <li
            key={`${row.type}-${row.id}`}
            className="flex flex-col gap-2 rounded-xl border border-[#062E25]/10 bg-white p-4 text-base text-[#062E25]"
          >
            <div className="flex items-start justify-between gap-3">
              <Link
                href={`/${locale}${row.detailPath}`}
                className="text-lg font-semibold underline-offset-4 outline-none hover:underline focus-visible:underline"
              >
                {name ?? row.company ?? row.ref}
              </Link>
              <span className="shrink-0 tabular-nums text-[#062E25]/70">
                {formatReceived(row.receivedAt)}
              </span>
            </div>
            {name && row.company ? (
              <div className="text-[#062E25]/70">{row.company}</div>
            ) : null}
            <TypeLabel row={row} />
            {leadPlace(row) ? <div>{leadPlace(row)}</div> : null}
            <div className="flex flex-col gap-1">
              <PhoneLink phone={row.phone} />
              <EmailLink email={row.email} />
            </div>
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-[#062E25]/80">
                <StatusLabel status={row.status} />
                {row.assignee ? ` · ${row.assignee}` : ''}
              </span>
              <div className="flex gap-2">
                {row.hasOffer && (
                  <LeadOfferButton type={row.type} id={row.id} />
                )}
                <LeadPdfButton type={row.type} id={row.id} />
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
