'use client'

import { Check, ChevronDown } from 'lucide-react'
import { useTranslations } from 'next-intl'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  ADMIN_COUNTRY,
  type AdminCountry,
  setAdminCountry,
} from '@/lib/admin-country'

function Flag({ country }: { country: AdminCountry }) {
  if (country === 'ch') {
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-5! w-5! rounded-[2px]"
      >
        <rect width="32" height="32" fill="#DA291C" />
        <rect x="13" y="6" width="6" height="20" fill="#fff" />
        <rect x="6" y="13" width="20" height="6" fill="#fff" />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden="true"
      className="h-5! w-[30px]! rounded-[2px] border border-black/10"
    >
      <rect width="30" height="20" fill="#C8102E" />
      <rect y="6.667" width="30" height="6.667" fill="#fff" />
    </svg>
  )
}

export function AdminCountrySwitch() {
  const t = useTranslations('admin.country')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('label')}
        className="flex items-center gap-2 rounded-md border border-[#062E25]/20 bg-white px-3 py-1.5 text-base text-[#062E25] outline-none hover:bg-gray-50 focus-visible:border-[#062E25] data-[state=open]:border-[#062E25]"
      >
        <span className="flex w-[30px] justify-center">
          <Flag country={ADMIN_COUNTRY} />
        </span>
        {t(ADMIN_COUNTRY)}
        <ChevronDown className="h-4 w-4 text-[#062E25]/60" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[200px]">
        {(['ch', 'at'] as const).map(country => (
          <DropdownMenuItem
            key={country}
            onSelect={() =>
              country !== ADMIN_COUNTRY && setAdminCountry(country)
            }
            className="gap-3 px-3 py-2 text-base text-[#062E25]"
          >
            <span className="flex w-[30px] justify-center">
              <Flag country={country} />
            </span>
            <span className="flex-1">{t(country)}</span>
            {country === ADMIN_COUNTRY && (
              <Check className="h-4 w-4 text-[#062E25]" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
