'use client'

import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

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

const HEAD_CLASS = 'px-3 py-3 text-left text-base font-semibold text-[#062E25]'
const CELL_CLASS = 'px-3 py-3 align-top text-base text-[#062E25]'
const COLUMNS = [
  'date',
  'type',
  'name',
  'place',
  'phone',
  'email',
  'status',
  'assignee',
  'pdf',
] as const

export function AllLeadsTable({
  rows,
  loading,
}: {
  rows: AllLeadRow[]
  loading: boolean
}) {
  const t = useTranslations('admin.allLeads')
  const locale = useLocale()
  const router = useRouter()

  return (
    <div className="hidden overflow-x-auto rounded-xl border border-[#062E25]/10 bg-white md:block">
      <table className="w-full min-w-[960px] border-collapse">
        <thead className="bg-[#F5F7EE]">
          <tr>
            {COLUMNS.map(column => (
              <th key={column} scope="col" className={HEAD_CLASS}>
                {column === 'pdf' ? (
                  <span className="sr-only">{t('col.pdf')}</span>
                ) : (
                  t(`col.${column}`)
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 6 }, (_, index) => (
                <tr key={index} className="border-t border-[#062E25]/10">
                  <td colSpan={COLUMNS.length} className="px-3 py-3">
                    <Skeleton className="h-6 w-full" />
                  </td>
                </tr>
              ))
            : rows.map(row => {
                const href = `/${locale}${row.detailPath}`
                const name = leadName(row)
                return (
                  <tr
                    key={`${row.type}-${row.id}`}
                    onClick={() => router.push(href)}
                    className="cursor-pointer border-t border-[#062E25]/10 hover:bg-[#F5F7EE]/70"
                  >
                    <td
                      className={`${CELL_CLASS} whitespace-nowrap tabular-nums`}
                    >
                      {formatReceived(row.receivedAt)}
                    </td>
                    <td className={CELL_CLASS}>
                      <TypeLabel row={row} />
                    </td>
                    <td className={CELL_CLASS}>
                      <Link
                        href={href}
                        onClick={event => event.stopPropagation()}
                        className="font-medium underline-offset-4 outline-none hover:underline focus-visible:underline"
                      >
                        {name ?? row.company ?? row.ref}
                      </Link>
                      {name && row.company ? (
                        <div className="text-[#062E25]/70">{row.company}</div>
                      ) : null}
                    </td>
                    <td className={CELL_CLASS}>{leadPlace(row)}</td>
                    <td className={`${CELL_CLASS} whitespace-nowrap`}>
                      <PhoneLink phone={row.phone} />
                    </td>
                    <td className={CELL_CLASS}>
                      <EmailLink email={row.email} />
                    </td>
                    <td className={CELL_CLASS}>
                      <StatusLabel status={row.status} />
                    </td>
                    <td className={CELL_CLASS}>{row.assignee}</td>
                    <td className={`${CELL_CLASS} text-right`}>
                      <div className="flex justify-end gap-2">
                        {row.hasOffer && (
                          <LeadOfferButton type={row.type} id={row.id} />
                        )}
                        <LeadPdfButton type={row.type} id={row.id} />
                      </div>
                    </td>
                  </tr>
                )
              })}
        </tbody>
      </table>
    </div>
  )
}
