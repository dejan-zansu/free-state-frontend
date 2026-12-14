'use client'

import { useTranslations } from 'next-intl'

import { EquipmentListPage } from '@/components/admin/EquipmentListPage'
import { StatusBadge } from '@/components/admin/StatusBadge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { adminEquipmentService } from '@/services/admin-equipment.service'
import { ADMIN_CURRENCY, ADMIN_LOCALE } from '@/lib/admin-country'

export default function AdminPackagesPage() {
  const t = useTranslations('admin.equipment')

  return (
    <EquipmentListPage
      title={t('titles.packages')}
      queryKey="packages"
      fetcher={adminEquipmentService.listPackages.bind(adminEquipmentService)}
      basePath="/admin/equipment/packages"
      createPath="/admin/equipment/packages/new"
      getKey={(item: any) => item.id}
      extraFilters={(filters, setFilter) => (
        <Select
          value={filters.solarModel ?? '__all__'}
          onValueChange={v =>
            setFilter('solarModel', v === '__all__' ? undefined : v)
          }
        >
          <SelectTrigger className="w-36">
            <SelectValue placeholder={t('allSolarModels')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__all__">{t('allSolarModels')}</SelectItem>
            <SelectItem value="SOLAR_DIRECT">{t('solarDirect')}</SelectItem>
            <SelectItem value="SOLAR_ABO">{t('solarAbo')}</SelectItem>
            <SelectItem value="SOLAR_FREE">{t('solarFree')}</SelectItem>
          </SelectContent>
        </Select>
      )}
      columns={[
        { header: t('columns.code'), accessor: (item: any) => <span className="font-mono">{item.code}</span> },
        { header: t('columns.name'), accessor: (item: any) => item.translations?.[0]?.name || item.code },
        { header: t('columns.pricePerKwp'), accessor: (item: any) => item.pricePerKwp ? `${item.currency || ADMIN_CURRENCY} ${Number(item.pricePerKwp).toLocaleString(ADMIN_LOCALE)}` : '-' },
        { header: t('columns.items'), accessor: (item: any) => item._count?.items ?? 0 },
        { header: t('columns.minKwp'), accessor: (item: any) => item.minCapacityKwp ?? '-' },
        { header: t('columns.maxKwp'), accessor: (item: any) => item.maxCapacityKwp ?? '-' },
        { header: t('columns.status'), accessor: (item: any) => <StatusBadge status={item.isActive ? 'ACTIVE' : 'INACTIVE'} /> },
      ]}
    />
  )
}
