'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  ALL_LEAD_TYPES,
  type AllLeadStatusGroup,
  type AllLeadType,
  type AllLeadsQuery,
} from '@/services/all-leads.service'

export type AllLeadsTab = 'leads' | 'outbound'

export interface AllLeadsFilters {
  tab: AllLeadsTab
  type: AllLeadType | null
  statusGroup: AllLeadStatusGroup | null
  from: string
  to: string
  search: string
  includeInternal: boolean
  page: number
}

export const PAGE_SIZE = 50
const SEARCH_DEBOUNCE_MS = 300
const STATUS_GROUPS: AllLeadStatusGroup[] = ['NEW', 'IN_PROGRESS', 'CLOSED']
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/

// The filters live in the URL, so a copied link shows the same view.
function parse(params: URLSearchParams): AllLeadsFilters {
  const type = params.get('type')
  const status = params.get('status')
  const from = params.get('from') ?? ''
  const to = params.get('to') ?? ''
  const page = Number(params.get('page'))
  return {
    tab: params.get('tab') === 'outbound' ? 'outbound' : 'leads',
    type: (ALL_LEAD_TYPES as readonly string[]).includes(type ?? '')
      ? (type as AllLeadType)
      : null,
    statusGroup: (STATUS_GROUPS as string[]).includes(status ?? '')
      ? (status as AllLeadStatusGroup)
      : null,
    from: ISO_DAY.test(from) ? from : '',
    to: ISO_DAY.test(to) ? to : '',
    search: params.get('q')?.trim() ?? '',
    includeInternal: params.get('internal') === '1',
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  }
}

function toSearch(filters: AllLeadsFilters): string {
  const params = new URLSearchParams()
  if (filters.tab === 'outbound') params.set('tab', 'outbound')
  if (filters.type) params.set('type', filters.type)
  if (filters.statusGroup) params.set('status', filters.statusGroup)
  if (filters.from) params.set('from', filters.from)
  if (filters.to) params.set('to', filters.to)
  if (filters.search) params.set('q', filters.search)
  if (filters.includeInternal) params.set('internal', '1')
  if (filters.page > 1) params.set('page', String(filters.page))
  const search = params.toString()
  return search ? `?${search}` : ''
}

export function toQuery(filters: AllLeadsFilters): AllLeadsQuery {
  return {
    ...(filters.type && { type: filters.type }),
    ...(filters.statusGroup && { statusGroup: filters.statusGroup }),
    ...(filters.from && { from: filters.from }),
    ...(filters.to && { to: filters.to }),
    ...(filters.search && { search: filters.search }),
    ...(filters.includeInternal && { includeInternal: 'true' as const }),
    page: filters.page,
    limit: PAGE_SIZE,
  }
}

export function useAllLeadsFilters() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const filters = useMemo(
    () => parse(new URLSearchParams(searchParams.toString())),
    [searchParams]
  )
  const [searchInput, setSearchInput] = useState(filters.search)

  // Every change but paging starts again on page 1.
  const update = useCallback(
    (patch: Partial<AllLeadsFilters>) => {
      const next = { ...filters, page: 1, ...patch }
      router.replace(`${pathname}${toSearch(next)}`, { scroll: false })
    },
    [filters, pathname, router]
  )

  useEffect(() => {
    const next = searchInput.trim()
    if (next === filters.search) return
    const handle = setTimeout(
      () => update({ search: next }),
      SEARCH_DEBOUNCE_MS
    )
    return () => clearTimeout(handle)
  }, [searchInput, filters.search, update])

  const reset = useCallback(() => {
    setSearchInput('')
    update({
      type: null,
      statusGroup: null,
      from: '',
      to: '',
      search: '',
      includeInternal: false,
    })
  }, [update])

  const hasActiveFilters = Boolean(
    filters.type ||
    filters.statusGroup ||
    filters.from ||
    filters.to ||
    filters.search ||
    filters.includeInternal
  )

  return {
    filters,
    query: toQuery(filters),
    update,
    searchInput,
    setSearchInput,
    reset,
    hasActiveFilters,
  }
}
