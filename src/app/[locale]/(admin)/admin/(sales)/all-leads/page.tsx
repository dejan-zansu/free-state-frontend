'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { FileSpreadsheet, Inbox, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Suspense, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

import { AdminPageLoader } from '@/components/admin/AdminPageLoader'
import { Button } from '@/components/ui/button'
import { useHasCapability } from '@/lib/capabilities'
import { cn } from '@/lib/utils'
import { allLeadsService, ALL_LEAD_TYPES } from '@/services/all-leads.service'

import { ErrorState } from '../residential-leads/_components/list-states'
import { PaginationBar } from '../residential-leads/_components/pagination-bar'
import { OutboundLeadList } from '../outreach/leads/_components/outbound-lead-list'
import { AllLeadsCards } from './_components/all-leads-cards'
import { AllLeadsFilterBar } from './_components/all-leads-filter-bar'
import { AllLeadsTable } from './_components/all-leads-table'
import {
  useAllLeadsFilters,
  type AllLeadsTab,
} from './_components/use-all-leads-filters'

const TABS: AllLeadsTab[] = ['leads', 'outbound']

function AllLeadsContent() {
  const t = useTranslations('admin.allLeads')
  const canOutbound = useHasCapability('outreach.manage')
  const {
    filters,
    query,
    update,
    searchInput,
    setSearchInput,
    reset,
    hasActiveFilters,
  } = useAllLeadsFilters()
  const tab: AllLeadsTab =
    filters.tab === 'outbound' && canOutbound ? 'outbound' : 'leads'
  const resultsRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)

  const list = useQuery({
    queryKey: ['all-leads', 'list', query],
    queryFn: () => allLeadsService.list(query),
    placeholderData: keepPreviousData,
    enabled: tab === 'leads',
  })

  const rows = list.data?.data ?? []
  const meta = list.data?.meta
  const counts = list.data?.counts
  const totalAll = counts
    ? ALL_LEAD_TYPES.reduce((sum, type) => sum + counts[type], 0)
    : null
  const loading = !list.data && !list.isError
  const refreshing = list.isFetching && !loading

  // A filter that shrank the list can leave the page number past the end.
  useEffect(() => {
    if (!meta || list.isPlaceholderData) return
    if (filters.page > meta.totalPages) update({ page: meta.totalPages })
  }, [meta, list.isPlaceholderData, filters.page, update])

  const exportXlsx = async () => {
    setExporting(true)
    try {
      await allLeadsService.downloadXlsx(query)
    } catch {
      toast.error(t('excelFailed'))
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 text-base text-[#062E25]">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">{t('title')}</h1>
          <p className="text-base text-[#062E25]/75">{t('subtitle')}</p>
        </div>
        {tab === 'leads' ? (
          <Button
            type="button"
            variant="outline"
            onClick={exportXlsx}
            disabled={exporting}
            className="h-11 gap-2 border-[#062E25]/20 bg-white text-base font-medium text-[#062E25] hover:bg-[#F5F7EE] focus-visible:ring-0 focus-visible:border-[#062E25] focus-visible:underline underline-offset-4 max-sm:w-full"
          >
            {exporting ? (
              <Loader2 aria-hidden className="size-5 animate-spin" />
            ) : (
              <FileSpreadsheet aria-hidden className="size-5" />
            )}
            {t('excel')}
          </Button>
        ) : null}
      </header>

      {canOutbound ? (
        <div
          role="tablist"
          aria-label={t('title')}
          className="flex gap-6 border-b border-[#062E25]/15"
        >
          {TABS.map(item => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => update({ tab: item })}
              className={cn(
                '-mb-px border-b-2 px-1 pb-2.5 text-lg font-medium outline-none underline-offset-4 focus-visible:underline',
                tab === item
                  ? 'border-[#062E25] text-[#062E25]'
                  : 'border-transparent text-[#062E25]/60 hover:text-[#062E25]'
              )}
            >
              {t(`tabs.${item}`)}
              {item === 'leads' && totalAll !== null ? ` (${totalAll})` : ''}
            </button>
          ))}
        </div>
      ) : null}

      {tab === 'outbound' ? (
        <OutboundLeadList embedded />
      ) : (
        <>
          <section className="rounded-xl border border-[#062E25]/10 bg-white p-4 sm:p-5">
            <AllLeadsFilterBar
              filters={filters}
              counts={counts}
              searchInput={searchInput}
              hasActiveFilters={hasActiveFilters}
              onSearchChange={setSearchInput}
              onChange={update}
              onReset={reset}
            />
          </section>

          <div
            ref={resultsRef}
            aria-busy={loading || refreshing}
            className="flex scroll-mt-4 flex-col gap-4"
          >
            {list.isError ? (
              <ErrorState
                compact={Boolean(list.data)}
                retrying={list.isFetching}
                onRetry={() => list.refetch()}
              />
            ) : null}
            {list.isError && !list.data ? null : loading || rows.length > 0 ? (
              <>
                <div
                  className={cn(
                    'flex flex-col gap-4 transition-opacity',
                    refreshing && 'opacity-60'
                  )}
                >
                  <AllLeadsTable rows={rows} loading={loading} />
                  <AllLeadsCards rows={rows} loading={loading} />
                </div>
                {meta ? (
                  <PaginationBar
                    page={meta.page}
                    totalPages={meta.totalPages}
                    total={meta.total}
                    onPageChange={page => {
                      update({ page })
                      resultsRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      })
                    }}
                  />
                ) : null}
              </>
            ) : (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-[#062E25]/20 bg-white px-6 py-14 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-[#F5F7EE]">
                  <Inbox aria-hidden className="size-7" />
                </span>
                <h2 className="text-lg font-semibold">
                  {t(
                    hasActiveFilters ? 'empty.filteredTitle' : 'empty.noneTitle'
                  )}
                </h2>
                <p className="max-w-md text-base text-[#062E25]/75">
                  {t(
                    hasActiveFilters ? 'empty.filteredText' : 'empty.noneText'
                  )}
                </p>
                {hasActiveFilters ? (
                  <Button
                    type="button"
                    onClick={reset}
                    className="mt-1 h-11 bg-[#062E25] px-5 text-base text-white hover:bg-[#062E25]/90 focus-visible:ring-0 focus-visible:underline underline-offset-4"
                  >
                    {t('reset')}
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default function AllLeadsPage() {
  return (
    <Suspense fallback={<AdminPageLoader />}>
      <AllLeadsContent />
    </Suspense>
  )
}
