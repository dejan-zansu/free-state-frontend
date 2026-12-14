'use client'

import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'

import { StatusBadge } from '@/components/admin/StatusBadge'
import { AdminPageLoader } from '@/components/admin/AdminPageLoader'
import { DataRequestsCard } from '@/components/admin/DataRequestsCard'
import { SubsidyCard } from '@/components/admin/SubsidyCard'
import { Card, CardContent } from '@/components/ui/card'
import { adminService } from '@/services/admin.service'
import { adminEquipmentService } from '@/services/admin-equipment.service'
import type { AdminContract } from '@/types/admin'
import type { SubsidyStatusValue } from '@/services/admin-project.service'
import { ADMIN_CURRENCY, ADMIN_LOCALE } from '@/lib/admin-country'

export default function AdminContractDetailPage() {
  const params = useParams()
  const t = useTranslations('admin.contracts')
  const tc = useTranslations('admin.common')
  const tp = useTranslations('admin.leads.packages')

  const { data: contract, isLoading } = useQuery<AdminContract>({
    queryKey: ['admin', 'contract', params.id],
    queryFn: () => adminService.getContractById(params.id as string),
  })

  const { data: packagesResponse } = useQuery({
    queryKey: ['admin', 'equipment', 'packages', 'all'],
    queryFn: () =>
      adminEquipmentService.listPackages({ limit: 100 }) as Promise<{
        data: { code: string; translations?: { name: string }[] }[]
      }>,
  })

  const packageNames = new Map(
    (packagesResponse?.data ?? []).map(p => [
      p.code,
      p.translations?.[0]?.name || p.code,
    ]),
  )

  const packageLabel = (code: string | null | undefined) => {
    if (!code) return '-'
    if (tp.has(code)) return tp(code)
    return packageNames.get(code) ?? code
  }

  if (isLoading) {
    return <AdminPageLoader className="h-64" />
  }

  if (!contract) {
    return <p className="text-[#062E25]">{tc('notFound')}</p>
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-[#062E25]">
          {contract.contractNumber}
        </h1>
        <StatusBadge status={contract.status} />
        <StatusBadge status={contract.contractType} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-[#062E25]/10">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('contractDetails')}
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('status')}</span>
                <StatusBadge status={contract.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('type')}</span>
                <StatusBadge status={contract.contractType} />
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('package')}</span>
                <span className="text-sm font-medium text-[#062E25]">
                  {contract.packageCode || '-'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('language')}</span>
                <span className="text-sm font-medium text-[#062E25]">
                  {contract.language.toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('created')}</span>
                <span className="text-sm font-medium text-[#062E25]">
                  {new Date(contract.createdAt).toLocaleDateString(ADMIN_LOCALE)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#062E25]/10">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('financials')}
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('grossAmount')}</span>
                <span className="text-sm font-medium text-[#062E25]">
                  {contract.grossAmount
                    ? `${ADMIN_CURRENCY} ${parseFloat(contract.grossAmount).toLocaleString(ADMIN_LOCALE)}`
                    : '-'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('subsidy')}</span>
                <span className="text-sm font-medium text-green-700">
                  {contract.subsidyAmount
                    ? `- ${ADMIN_CURRENCY} ${parseFloat(contract.subsidyAmount).toLocaleString(ADMIN_LOCALE)}`
                    : '-'}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#062E25]/10 pt-3">
                <span className="text-sm font-medium text-[#062E25]">{t('netAmount')}</span>
                <span className="text-sm font-bold text-[#062E25]">
                  {contract.netAmount
                    ? `${ADMIN_CURRENCY} ${parseFloat(contract.netAmount).toLocaleString(ADMIN_LOCALE)}`
                    : '-'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#062E25]/10">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('customer')}
            </h2>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-[#062E25]">{t('name')}</span>
                <p className="font-medium text-[#062E25]">
                  {contract.customer.user.firstName}{' '}
                  {contract.customer.user.lastName}
                </p>
              </div>
              <div>
                <span className="text-sm text-[#062E25]">{t('email')}</span>
                <p className="font-medium text-[#062E25]">
                  {contract.customer.user.email}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#062E25]/10">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('signatureStatus')}
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('signatureStatus')}</span>
                {contract.signatureStatus ? (
                  <StatusBadge status={contract.signatureStatus} />
                ) : (
                  <span className="text-sm text-[#062E25]/75">{t('notStarted')}</span>
                )}
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-[#062E25]">{t('customerSigned')}</span>
                <span className="text-sm font-medium text-[#062E25]">
                  {contract.customerSignedAt
                    ? new Date(contract.customerSignedAt).toLocaleString(ADMIN_LOCALE)
                    : '-'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#062E25]/10 lg:col-span-2">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('project')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-sm text-[#062E25]">{t('property')}</span>
                <p className="font-medium text-[#062E25]">
                  {contract.project.propertyAddress}
                </p>
              </div>
              <div>
                <span className="text-sm text-[#062E25]">{t('projectStatus')}</span>
                <p>
                  <StatusBadge status={contract.project.status} />
                </p>
              </div>
              <div>
                <span className="text-sm text-[#062E25]">{t('package')}</span>
                <p className="font-medium text-[#062E25]">
                  {packageLabel(contract.project.selectedPackage)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <DataRequestsCard
          contractId={contract.id}
          canCreate={contract.signatureStatus === 'SIGNED'}
        />

        {(() => {
          const model = contract.project.solarCalculation?.solarModel
          const isDirect =
            model === 'solar-direct' ||
            model === 'SOLAR_DIRECT' ||
            model === 'solar-abo' ||
            model === 'SOLAR_ABO'
          if (!isDirect) return null
          return (
            <div className="lg:col-span-2">
              <SubsidyCard
                projectId={contract.project.id}
                initial={{
                  subsidyStatus: (contract.project.subsidyStatus ?? 'NOT_STARTED') as SubsidyStatusValue,
                  subsidyAppliedAt: contract.project.subsidyAppliedAt ?? null,
                  subsidyApprovedAt: contract.project.subsidyApprovedAt ?? null,
                  subsidyPaidAmount: contract.project.subsidyPaidAmount ?? null,
                  subsidyReferenceNumber: contract.project.subsidyReferenceNumber ?? null,
                  subsidyNotes: contract.project.subsidyNotes ?? null,
                  estimatedSubsidyChf: contract.project.solarCalculation?.subsidiesChf ?? null,
                }}
              />
            </div>
          )
        })()}
      </div>
    </div>
  )
}
