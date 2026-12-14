'use client'

import { BarChart3, Calculator, FileText, Mail, MessageSquareText, Newspaper, Ticket, TrendingUp, Users } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useQuery } from '@tanstack/react-query'

import { Card, CardContent } from '@/components/ui/card'
import { AdminPageLoader } from '@/components/admin/AdminPageLoader'
import CommercialPipelineWidget from '@/components/admin/CommercialPipelineWidget'
import { adminService } from '@/services/admin.service'
import type { DashboardStats } from '@/types/admin'
import { ADMIN_CURRENCY, ADMIN_LOCALE } from '@/lib/admin-country'

export default function AdminDashboardPage() {
  const t = useTranslations('admin.dashboard')
  const tc = useTranslations('admin.common')
  const tl = useTranslations('admin.statusLabels')

  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: () => adminService.getDashboardStats(),
  })

  if (isLoading) {
    return <AdminPageLoader className="h-64" />
  }

  if (!stats) {
    return <p className="text-[#062E25]">{tc('failedToLoad')}</p>
  }

  const cards = [
    {
      label: t('totalUsers'),
      value: stats.users.total,
      icon: Users,
      detail: `${stats.users.byRole.CUSTOMER || 0} ${t('customers')}, ${stats.users.byRole.SALES_REP || 0} ${t('reps')}`,
    },
    {
      label: t('activeLeads'),
      value: stats.leads.total,
      icon: BarChart3,
      detail: `${stats.leads.byStatus.NEW || 0} ${t('new')}, ${stats.leads.byStatus.QUALIFIED || 0} ${t('qualified')}`,
    },
    ...(stats.projects
      ? [
          {
            label: t('calculatorProjects'),
            value: stats.projects.withCalculation,
            icon: Calculator,
            detail: `${stats.projects.withoutOffer} ${t('projectsWithoutOffer')}, ${stats.projects.last7d} ${t('projectsLast7d')}`,
          },
        ]
      : []),
    {
      label: t('contracts'),
      value: stats.contracts.total,
      icon: FileText,
      detail: `${stats.contracts.byStatus.SIGNED || 0} ${t('signed')}, ${stats.contracts.byStatus.PENDING_SIGNATURE || 0} ${t('pending')}`,
    },
    {
      label: t('supportTickets'),
      value: stats.supportTickets.total,
      icon: Ticket,
      detail: `${stats.supportTickets.byStatus.OPEN || 0} ${t('open')}`,
    },
    {
      label: t('blogPosts'),
      value: stats.blogPosts.total,
      icon: Newspaper,
      detail: t('totalPublished'),
    },
    {
      label: t('contactSubmissions'),
      value: stats.contactSubmissions.total,
      icon: MessageSquareText,
      detail: t('totalReceived'),
    },
    {
      label: t('newsletterSubscribers'),
      value: stats.newsletterSubscriptions.total,
      icon: Mail,
      detail: t('totalSubscribed'),
    },
    {
      label: t('revenueSigned'),
      value: `${ADMIN_CURRENCY} ${Math.round(stats.revenue.totalSigned).toLocaleString(ADMIN_LOCALE)}`,
      icon: TrendingUp,
      detail: t('totalNet'),
    },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#062E25] mb-6">{t('title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {cards.map(card => (
          <Card key={card.label} className="border-[#062E25]/10">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <card.icon className="h-5 w-5 text-[#062E25]/40" />
                <span className="text-sm text-[#062E25]">{card.label}</span>
              </div>
              <p className="text-2xl font-bold text-[#062E25] mb-1">
                {card.value}
              </p>
              <p className="text-sm text-[#062E25]/75">{card.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mb-6">
        <CommercialPipelineWidget />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-[#062E25]/10">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('leadsByStatus')}
            </h2>
            <div className="space-y-3">
              {Object.entries(stats.leads.byStatus).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm text-[#062E25]">
                    {tl.has(status) ? tl(status) : status.replace(/_/g, ' ')}
                  </span>
                  <span className="text-sm font-medium text-[#062E25]">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-[#062E25]/10">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-[#062E25] mb-4">
              {t('contractsByStatus')}
            </h2>
            <div className="space-y-3">
              {Object.entries(stats.contracts.byStatus).map(
                ([status, count]) => (
                  <div
                    key={status}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-[#062E25]">
                      {tl.has(status) ? tl(status) : status.replace(/_/g, ' ')}
                    </span>
                    <span className="text-sm font-medium text-[#062E25]">
                      {count}
                    </span>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
