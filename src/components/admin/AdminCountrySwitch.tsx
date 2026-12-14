'use client'

import { useTranslations } from 'next-intl'

import {
  ADMIN_COUNTRY,
  type AdminCountry,
  setAdminCountry,
} from '@/lib/admin-country'
import { cn } from '@/lib/utils'

const ACTIVE_CLASS: Record<AdminCountry, string> = {
  ch: 'bg-[#062E25] text-white border-[#062E25]',
  at: 'bg-[#C8102E] text-white border-[#C8102E]',
}

export function AdminCountrySwitch() {
  const t = useTranslations('admin.country')

  return (
    <div role="group" aria-label={t('label')} className="flex">
      {(['ch', 'at'] as const).map((country, index) => {
        const active = country === ADMIN_COUNTRY
        return (
          <button
            key={country}
            type="button"
            aria-pressed={active}
            onClick={() => !active && setAdminCountry(country)}
            className={cn(
              'border px-3 py-1 text-base outline-none focus-visible:underline focus-visible:underline-offset-4',
              index === 0 ? 'rounded-l-md' : 'rounded-r-md -ml-px',
              active
                ? ACTIVE_CLASS[country]
                : 'bg-white text-[#062E25]/75 border-[#062E25]/20 hover:bg-gray-50 focus-visible:border-[#062E25]'
            )}
          >
            {t(country)}
          </button>
        )
      })}
    </div>
  )
}
