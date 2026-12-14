'use client'

import { useEffect, useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'

import { AdminPageLoader } from '@/components/admin/AdminPageLoader'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  adminReferenceMarketPricesService,
  type AdminReferenceMarketPriceRow,
} from '@/services/admin-reference-market-prices.service'
import { ADMIN_CENTS, ADMIN_CURRENCY, ADMIN_LOCALE } from '@/lib/admin-country'

const ALL = '__all__'

const TECH_KEYS: Record<string, 'techPhotovoltaik' | 'techWasserkraft' | 'techWindenergie' | 'techBiomasse'> = {
  photovoltaik: 'techPhotovoltaik',
  wasserkraft: 'techWasserkraft',
  windenergie: 'techWindenergie',
  biomasse: 'techBiomasse',
}

function fmtRp(chfPerMwh: number): string {
  return (chfPerMwh / 10).toLocaleString(ADMIN_LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function fmtChfMwh(n: number): string {
  return n.toLocaleString(ADMIN_LOCALE, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function fmtVolume(n: number | null): string {
  if (n == null) return '-'
  return Math.round(n).toLocaleString(ADMIN_LOCALE)
}

export default function AdminReferenceMarketPricesPage() {
  const t = useTranslations('admin.resources.referenceMarketPrices')
  const [rows, setRows] = useState<AdminReferenceMarketPriceRow[]>([])
  const [technologies, setTechnologies] = useState<string[]>([])
  const [years, setYears] = useState<number[]>([])
  const [technology, setTechnology] = useState<string>('photovoltaik')
  const [year, setYear] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  const techLabel = (tech: string): string => {
    const key = TECH_KEYS[tech]
    return key ? t(key) : tech
  }

  useEffect(() => {
    setLoading(true)
    adminReferenceMarketPricesService
      .list({
        technology: technology || undefined,
        year: year ?? undefined,
      })
      .then(res => {
        setRows(res.rows)
        setTechnologies(res.summary.technologies)
        setYears(res.summary.years)
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [technology, year])

  const latestPv = useMemo(
    () =>
      rows.find(r => r.technology === 'photovoltaik') ??
      rows[0] ??
      null,
    [rows],
  )

  if (loading && rows.length === 0) return <AdminPageLoader />

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#062E25] mb-2">
        {t('title')}
      </h1>
      <p className="text-base text-[#062E25] mb-6">
        {t('descriptionPrefix')}
        <a
          href="https://opendata.swiss/de/dataset/referenz-marktpreise-gemass-art-15-enfv"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          opendata.swiss (BFE-DS-0020)
        </a>
        {t('descriptionMiddle')}
        <code className="text-sm bg-[#062E25]/5 px-1 rounded">
          scripts/import-bfe-reference-market-prices.ts
        </code>
        {t('descriptionSuffix')}
      </p>

      {latestPv && (
        <Card className="border-[#062E25]/10 mb-6">
          <CardContent className="p-6">
            <p className="text-sm text-[#062E25]/75 uppercase tracking-wider mb-2">
              {t('latestValue', { tech: techLabel(latestPv.technology) })}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <p className="text-sm text-[#062E25]">{t('quarter')}</p>
                <p className="text-base font-semibold text-[#062E25]">
                  {latestPv.year} {latestPv.period}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#062E25]">{t('price')}</p>
                <p className="text-base font-semibold text-[#062E25] tabular-nums">
                  {fmtRp(latestPv.priceChfPerMwh)} {ADMIN_CENTS}/kWh
                </p>
                <p className="text-sm text-[#062E25]/75 tabular-nums">
                  {fmtChfMwh(latestPv.priceChfPerMwh)} {ADMIN_CURRENCY}/MWh
                </p>
              </div>
              <div>
                <p className="text-sm text-[#062E25]">{t('volume')}</p>
                <p className="text-base font-semibold text-[#062E25] tabular-nums">
                  {fmtVolume(latestPv.volumeMwh)} MWh
                </p>
              </div>
              <div>
                <p className="text-sm text-[#062E25]">{t('imported')}</p>
                <p className="text-base font-semibold text-[#062E25]">
                  {new Date(latestPv.importedAt).toLocaleDateString(ADMIN_LOCALE)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-[#062E25]/10">
        <CardContent className="p-6">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Select
              value={technology || ALL}
              onValueChange={v => setTechnology(v === ALL ? '' : v)}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder={t('techPlaceholder')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t('allTechnologies')}</SelectItem>
                {technologies.map(tech => (
                  <SelectItem key={tech} value={tech}>
                    {techLabel(tech)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={year ? String(year) : ALL}
              onValueChange={v => setYear(v === ALL ? null : Number(v))}
            >
              <SelectTrigger className="w-32">
                <SelectValue placeholder={t('yearPlaceholder')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL}>{t('allYears')}</SelectItem>
                {years.map(y => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('tableYear')}</TableHead>
                <TableHead>{t('tableQuarter')}</TableHead>
                <TableHead>{t('tableTechnology')}</TableHead>
                <TableHead className="text-right">{t('tableRpKwh')}</TableHead>
                <TableHead className="text-right">{t('tableChfMwh')}</TableHead>
                <TableHead className="text-right">{t('tableVolume')}</TableHead>
                <TableHead className="text-right">{t('tableDays')}</TableHead>
                <TableHead>{t('tableImported')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(r => (
                <TableRow key={r.id}>
                  <TableCell className="tabular-nums">{r.year}</TableCell>
                  <TableCell>{r.period}</TableCell>
                  <TableCell>{techLabel(r.technology)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {fmtRp(r.priceChfPerMwh)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {fmtChfMwh(r.priceChfPerMwh)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {fmtVolume(r.volumeMwh)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.days ?? '-'}
                  </TableCell>
                  <TableCell className="text-sm text-[#062E25]">
                    {new Date(r.importedAt).toLocaleDateString(ADMIN_LOCALE)}
                  </TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center text-[#062E25]/75 py-8"
                  >
                    {t('empty')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
