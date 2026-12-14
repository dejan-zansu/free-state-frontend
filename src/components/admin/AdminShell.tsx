'use client'

import { useEffect, useMemo } from 'react'
import { usePathname } from 'next/navigation'
import {
  NextIntlClientProvider,
  useLocale,
  useMessages,
  useTimeZone,
  useTranslations,
} from 'next-intl'
import { toast } from 'sonner'

import { AdminCountrySwitch } from '@/components/admin/AdminCountrySwitch'
import {
  AdminSidebar,
  AdminSidebarMobileTrigger,
} from '@/components/admin/AdminSidebar'
import { PushNotificationToggle } from '@/components/admin/PushNotificationToggle'
import { UploadPanel } from '@/components/admin/workspaces/UploadPanel'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { ADMIN_COUNTRY, euroMessages } from '@/lib/admin-country'
import { useHasCapability } from '@/lib/capabilities'
import { cn } from '@/lib/utils'
import { useUser } from '@/stores/auth.store'
import { LogOut } from 'lucide-react'
import { useRouter } from '@/i18n/navigation'
import { useAuthStore } from '@/stores/auth.store'
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'

export function AdminShell({ children }: { children: React.ReactNode }) {
  const user = useUser()
  const canUseSalesTools = useHasCapability('sales.tools')
  const isInitialized = useAuthStore(s => s.isInitialized)
  const router = useRouter()
  const pathname = usePathname()
  const logout = useAuthStore(s => s.logout)
  const t = useTranslations('admin.country')
  const locale = useLocale()
  const messages = useMessages()
  const timeZone = useTimeZone()
  const shellMessages = useMemo(
    () => (ADMIN_COUNTRY === 'at' ? euroMessages(messages) : messages),
    [messages]
  )

  useEffect(() => {
    if (!isInitialized || !user) return
    if (sessionStorage.getItem('adminCountryNotice') !== 'missing') return
    sessionStorage.removeItem('adminCountryNotice')
    toast.error(t('missingAccount'))
  }, [isInitialized, user, t])

  useEffect(() => {
    if (!isInitialized || !user) return
    const capabilities = user.capabilities ?? []
    if (
      pathname.endsWith('/admin/dashboard') &&
      capabilities.includes('staff.area') &&
      !capabilities.includes('users.manage')
    ) {
      router.replace('/admin/workspaces' as any)
    }
  }, [isInitialized, user, pathname, router])

  const handleLogout = async () => {
    await logout()
    // Nicht auf die Kundenanmeldung, die laeuft passwortlos per E-Mail-Link.
    // Mitarbeitende melden sich mit Passwort unter /admin/login an.
    router.replace('/admin/login' as any)
  }

  return (
    <ProtectedRoute requiredCapability="staff.area" redirectTo="/admin/login">
      <link rel="manifest" href="/manifest.webmanifest" />
      <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
      <NextIntlClientProvider
        locale={locale}
        messages={shellMessages}
        timeZone={timeZone}
      >
        <Toaster position="bottom-left" />
        <UploadPanel />
        <div className="flex min-h-screen bg-gray-50/50">
          <AdminSidebar />
          <div className="flex-1 min-w-0 flex flex-col">
            <header
              className={cn(
                'h-14 bg-white flex items-center justify-between px-4 lg:px-6',
                ADMIN_COUNTRY === 'at'
                  ? 'border-b-2 border-[#C8102E]'
                  : 'border-b border-[#062E25]/10'
              )}
            >
              <div>
                <AdminSidebarMobileTrigger />
              </div>
              <div className="flex items-center gap-4">
                <AdminCountrySwitch />
                <span className="text-sm text-[#062E25]/75">
                  {user?.firstName} {user?.lastName}
                </span>
                {canUseSalesTools && <PushNotificationToggle />}
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </header>
            <div className="flex-1 min-w-0 p-6">{children}</div>
          </div>
        </div>
      </NextIntlClientProvider>
    </ProtectedRoute>
  )
}
