'use client'

import { Search, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useId } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import {
  ALL_LEAD_TYPES,
  type AllLeadStatusGroup,
  type AllLeadType,
} from '@/services/all-leads.service'

import type { AllLeadsFilters } from './use-all-leads-filters'

const ALL_TYPES_VALUE = '__all__'
const STATUS_CHIPS: Array<AllLeadStatusGroup | null> = [
  null,
  'NEW',
  'IN_PROGRESS',
  'CLOSED',
]
// No focus rings anywhere: keyboard focus shows as a dark border or an underline.
const FIELD_CLASS =
  'h-11 border-[#062E25]/20 text-base text-[#062E25] md:text-base focus-visible:ring-0 focus-visible:border-[#062E25]'

interface AllLeadsFilterBarProps {
  filters: AllLeadsFilters
  counts: Record<AllLeadType, number> | undefined
  searchInput: string
  hasActiveFilters: boolean
  onSearchChange: (value: string) => void
  onChange: (patch: Partial<AllLeadsFilters>) => void
  onReset: () => void
}

export function AllLeadsFilterBar({
  filters,
  counts,
  searchInput,
  hasActiveFilters,
  onSearchChange,
  onChange,
  onReset,
}: AllLeadsFilterBarProps) {
  const t = useTranslations('admin.allLeads')
  const internalId = useId()
  const fromId = useId()
  const toId = useId()

  return (
    <div className="flex flex-col gap-4">
      <div
        role="group"
        aria-label={t('statusGroupLabel')}
        className="flex flex-wrap gap-2"
      >
        {STATUS_CHIPS.map(group => {
          const active = filters.statusGroup === group
          return (
            <button
              key={group ?? 'ALL'}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ statusGroup: group })}
              className={cn(
                'h-10 rounded-full border px-4 text-base outline-none transition-colors focus-visible:underline underline-offset-4',
                active
                  ? 'border-[#062E25] bg-[#062E25] text-white'
                  : 'border-[#062E25]/20 bg-white text-[#062E25] hover:bg-[#F5F7EE]'
              )}
            >
              {t(`statusGroups.${group ?? 'ALL'}`)}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:items-end">
        <div className="relative col-span-2 md:min-w-72 md:flex-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-[#062E25]/60"
          />
          <Input
            type="text"
            inputMode="search"
            autoComplete="off"
            maxLength={100}
            value={searchInput}
            onChange={event => onSearchChange(event.target.value)}
            placeholder={t('searchPlaceholder')}
            aria-label={t('searchLabel')}
            className={cn(FIELD_CLASS, 'pl-10 pr-11')}
          />
          {searchInput ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t('clearSearch')}
              className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md border border-transparent text-[#062E25]/70 outline-none hover:bg-[#F5F7EE] hover:text-[#062E25] focus-visible:border-[#062E25]"
            >
              <X aria-hidden className="size-5" />
            </button>
          ) : null}
        </div>

        <Select
          value={filters.type ?? ALL_TYPES_VALUE}
          onValueChange={value =>
            onChange({
              type: value === ALL_TYPES_VALUE ? null : (value as AllLeadType),
            })
          }
        >
          <SelectTrigger
            aria-label={t('typeLabel')}
            className={cn(
              FIELD_CLASS,
              'col-span-2 w-full data-[size=default]:h-11 md:w-64'
            )}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL_TYPES_VALUE} className="py-2 text-base">
              {t('allTypes')}
            </SelectItem>
            {ALL_LEAD_TYPES.map(type => (
              <SelectItem key={type} value={type} className="py-2 text-base">
                {t(`types.${type}`)}
                {counts ? ` (${counts[type]})` : ''}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <label
          htmlFor={fromId}
          className="flex flex-col gap-1 text-base text-[#062E25]/80"
        >
          {t('from')}
          <Input
            id={fromId}
            type="date"
            value={filters.from}
            max={filters.to || undefined}
            onChange={event => onChange({ from: event.target.value })}
            className={cn(FIELD_CLASS, 'md:w-44')}
          />
        </label>
        <label
          htmlFor={toId}
          className="flex flex-col gap-1 text-base text-[#062E25]/80"
        >
          {t('to')}
          <Input
            id={toId}
            type="date"
            value={filters.to}
            min={filters.from || undefined}
            onChange={event => onChange({ to: event.target.value })}
            className={cn(FIELD_CLASS, 'md:w-44')}
          />
        </label>

        <label
          htmlFor={internalId}
          className="col-span-2 flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-[#062E25] md:col-span-1"
        >
          <Checkbox
            id={internalId}
            checked={filters.includeInternal}
            onCheckedChange={value =>
              onChange({ includeInternal: value === true })
            }
            className="size-5 border-[#062E25]/40 focus-visible:ring-0 focus-visible:border-[#062E25] focus-visible:border-2 data-[state=checked]:border-[#062E25] data-[state=checked]:bg-[#062E25]"
          />
          {t('showInternal')}
        </label>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onReset}
            className="col-span-2 min-h-11 text-left text-base font-medium text-[#062E25] underline-offset-4 outline-none hover:underline focus-visible:underline md:col-span-1"
          >
            {t('reset')}
          </button>
        ) : null}
      </div>
    </div>
  )
}
