'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { FileText, Send } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { AdminPageLoader } from '@/components/admin/AdminPageLoader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { outreachLettersService } from '@/services/outreach/letters.service'
import { useAuthStore } from '@/stores/auth.store'
import type {
  AtLetterKey,
  AtProspectRow,
  AtQueueResponse,
} from '@/types/outreach/letters'

function formatInt(value: number | null): string {
  return value == null
    ? '-'
    : Math.round(value)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function reasonCounts(result: AtQueueResponse): Array<[string, number]> {
  const counts: Record<string, number> = {}
  for (const row of result.skipped) {
    for (const reason of row.reasons) counts[reason] = (counts[reason] ?? 0) + 1
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}

function QueueCard({
  letterKey,
  title,
  isAdmin,
  onDone,
}: {
  letterKey: AtLetterKey
  title: string
  isAdmin: boolean
  onDone: () => void
}) {
  const t = useTranslations('admin.outreach.atLetters')
  const [limit, setLimit] = useState(20)
  const [result, setResult] = useState<AtQueueResponse | null>(null)
  const [error, setError] = useState(false)

  const run = useMutation({
    mutationFn: (dryRun: boolean) =>
      outreachLettersService.atQueue({ key: letterKey, limit, dryRun }),
    onSuccess: data => {
      setError(false)
      setResult(data)
      if (!data.dryRun) onDone()
    },
    onError: () => setError(true),
  })

  return (
    <Card className="border-[#062E25]/10">
      <CardContent className="p-6 space-y-4">
        <h2 className="text-lg font-semibold text-[#062E25]">{title}</h2>
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-sm text-[#062E25]/80">
            {t('limit')}
            <input
              type="number"
              min={1}
              max={200}
              value={limit}
              onChange={e =>
                setLimit(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
              }
              className="mt-1 block w-24 rounded-md border border-[#062E25]/20 px-3 py-2 text-base"
            />
          </label>
          <Button
            variant="outline"
            disabled={run.isPending}
            onClick={() => run.mutate(true)}
          >
            {t('check')}
          </Button>
          {isAdmin && (
            <Button
              disabled={run.isPending}
              className="bg-[#062E25] hover:bg-[#062E25]/90"
              onClick={() => {
                if (window.confirm(t('queueConfirm', { count: limit })))
                  run.mutate(false)
              }}
            >
              {t('queue')}
            </Button>
          )}
        </div>
        {error && <p className="text-red-700">{t('failed')}</p>}
        {result && (
          <div className="space-y-2 text-base text-[#062E25]">
            <p>
              {t(result.dryRun ? 'checkResult' : 'queueResult', {
                queued: result.queued.length,
                skipped: result.skipped.length,
              })}
            </p>
            {result.skipped.length > 0 && (
              <p className="text-sm text-[#062E25]/70">
                {t('skippedReasons')}{' '}
                {reasonCounts(result)
                  .map(([reason, count]) => `${reason} (${count})`)
                  .join(', ')}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function LetterChips({ row }: { row: AtProspectRow }) {
  const t = useTranslations('admin.outreach.atLetters')
  if (row.letters.length === 0) return <span>{t('none')}</span>
  return (
    <div className="flex flex-wrap gap-1">
      {row.letters.map(letter => (
        <span
          key={letter.id}
          title={letter.failedReason ?? undefined}
          className="rounded bg-[#062E25]/5 px-2 py-0.5 text-sm"
        >
          {letter.templateKey === 'letter_at_erinnerung'
            ? t('letterReminder')
            : t('letterFirst')}{' '}
          {letter.status}
        </span>
      ))}
    </div>
  )
}

function ConsentChips({ row }: { row: AtProspectRow }) {
  const t = useTranslations('admin.outreach.atLetters')
  if (row.status === 'OPTED_OUT') {
    return <span className="text-red-700">{t('objected')}</span>
  }
  const live = row.consents.filter(c => !c.revokedAt)
  if (live.length === 0) return <span>{t('none')}</span>
  return (
    <div className="flex flex-wrap gap-1">
      {live.map((c, i) => (
        <span
          key={`${c.channel}-${i}`}
          className="rounded bg-emerald-50 px-2 py-0.5 text-sm text-emerald-800"
        >
          {c.channel === 'PHONE'
            ? t('consentPhone')
            : c.confirmedAt
              ? t('consentEmail')
              : t('consentEmailPending')}
        </span>
      ))}
    </div>
  )
}

export default function AdminAtLettersPage() {
  const locale = useLocale()
  const t = useTranslations('admin.outreach.atLetters')
  const queryClient = useQueryClient()
  const isAdmin = useAuthStore(state => state.user?.role === 'ADMIN')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState<string | null>(null)

  const prospects = useQuery({
    queryKey: ['admin', 'outreach', 'at-letters'],
    queryFn: () => outreachLettersService.atProspects(),
  })

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ['admin', 'outreach'] })

  const render = useMutation({
    mutationFn: (dryRun: boolean) => outreachLettersService.atRender(dryRun),
    onSuccess: data => {
      setMessage(
        t(data.dryRun ? 'renderCheckResult' : 'renderResult', {
          rendered: data.rendered,
          cancelled: data.cancelled,
        }) +
          (Object.keys(data.skipped).length
            ? ` ${Object.entries(data.skipped)
                .map(([reason, count]) => `${reason} (${count})`)
                .join(', ')}`
            : '')
      )
      if (!data.dryRun) refresh()
    },
    onError: () => setMessage(t('failed')),
  })

  const openPreview = async (prospectId: string, key: AtLetterKey) => {
    try {
      const url = await outreachLettersService.atPreviewPdfUrl(prospectId, key)
      window.open(url, '_blank', 'noopener')
      setTimeout(() => URL.revokeObjectURL(url), 60_000)
    } catch {
      setMessage(t('pdfFailed'))
    }
  }

  const rows = useMemo(() => {
    const all = prospects.data ?? []
    const q = search.trim().toLowerCase()
    if (!q) return all
    return all.filter(row =>
      [row.companyName, row.city, row.postalCode, row.contactName, row.reference]
        .filter(Boolean)
        .some(value => String(value).toLowerCase().includes(q))
    )
  }, [prospects.data, search])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[#062E25]">{t('title')}</h1>
        <Button variant="outline" asChild className="gap-2">
          <Link href={`/${locale}/admin/outreach/letters`}>
            <Send className="w-4 h-4" />
            {t('toLetters')}
          </Link>
        </Button>
      </div>

      <div className="rounded-lg bg-amber-50 p-4 text-base text-amber-900 space-y-1">
        <p>{t('lawNote')}</p>
        <p>{t('steps')}</p>
      </div>

      {message && (
        <p className="p-3 rounded bg-[#062E25]/5 text-[#062E25]">{message}</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <QueueCard
          letterKey="letter_at_erstbrief"
          title={t('firstLetters')}
          isAdmin={isAdmin}
          onDone={refresh}
        />
        <QueueCard
          letterKey="letter_at_erinnerung"
          title={t('reminders')}
          isAdmin={isAdmin}
          onDone={refresh}
        />
        <Card className="border-[#062E25]/10">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#062E25]">
              {t('render')}
            </h2>
            <p className="text-sm text-[#062E25]/70">
              {t('renderNeedsTemplate')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                disabled={render.isPending}
                onClick={() => render.mutate(true)}
              >
                {t('renderCheck')}
              </Button>
              {isAdmin && (
                <Button
                  disabled={render.isPending}
                  className="bg-[#062E25] hover:bg-[#062E25]/90"
                  onClick={() => render.mutate(false)}
                >
                  {t('render')}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-[#062E25]/10">
        <CardContent className="p-6 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <label className="text-sm text-[#062E25]/80">
              {t('search')}
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="mt-1 block w-72 max-w-full rounded-md border border-[#062E25]/20 px-3 py-2 text-base"
              />
            </label>
            {prospects.data && (
              <p className="text-sm text-[#062E25]/70">
                {t('count', {
                  shown: rows.length,
                  total: prospects.data.length,
                })}
              </p>
            )}
          </div>
          {prospects.isLoading ? (
            <AdminPageLoader />
          ) : prospects.isError ? (
            <p className="p-3 rounded bg-red-50 text-red-700">
              {t('loadFailed')}
            </p>
          ) : rows.length === 0 ? (
            <p className="text-[#062E25]/75">{t('empty')}</p>
          ) : (
            <div className="overflow-x-auto">
              <Table className="text-base min-w-[1100px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('colCompany')}</TableHead>
                    <TableHead>{t('colPlace')}</TableHead>
                    <TableHead className="text-right">{t('colRoof')}</TableHead>
                    <TableHead>{t('colContact')}</TableHead>
                    <TableHead>{t('colLetters')}</TableHead>
                    <TableHead>{t('colConsent')}</TableHead>
                    <TableHead>{t('colNote')}</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map(row => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <div className="font-medium">{row.companyName}</div>
                        <div className="text-sm text-[#062E25]/60">
                          {row.reference}
                        </div>
                      </TableCell>
                      <TableCell>
                        {[row.postalCode, row.city].filter(Boolean).join(' ') ||
                          t('none')}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatInt(row.roofAreaM2)}
                      </TableCell>
                      <TableCell>
                        {row.contactName ? (
                          <>
                            <div>{row.contactName}</div>
                            {row.contactRole && (
                              <div className="text-sm text-[#062E25]/60">
                                {row.contactRole}
                              </div>
                            )}
                          </>
                        ) : (
                          t('none')
                        )}
                      </TableCell>
                      <TableCell>
                        <LetterChips row={row} />
                      </TableCell>
                      <TableCell>
                        <ConsentChips row={row} />
                      </TableCell>
                      <TableCell className="text-sm text-amber-800">
                        {row.letterBlockedReason
                          ? t.has(`reason.${row.letterBlockedReason}`)
                            ? t(`reason.${row.letterBlockedReason}`)
                            : row.letterBlockedReason
                          : ''}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1"
                          onClick={() =>
                            openPreview(
                              row.id,
                              row.letters.some(
                                l =>
                                  l.templateKey === 'letter_at_erstbrief' &&
                                  ['SUBMITTED', 'SENT', 'DELIVERED'].includes(
                                    l.status
                                  )
                              )
                                ? 'letter_at_erinnerung'
                                : 'letter_at_erstbrief'
                            )
                          }
                        >
                          <FileText className="w-4 h-4" />
                          {t('preview')}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
