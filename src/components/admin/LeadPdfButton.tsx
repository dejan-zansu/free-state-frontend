'use client'

import { FileDown, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { ADMIN_COUNTRY } from '@/lib/admin-country'
import { cn } from '@/lib/utils'
import { allLeadsService, type AllLeadType } from '@/services/all-leads.service'
import { salesLeadService } from '@/services/sales-lead.service'

interface LeadPdfButtonProps {
  type: AllLeadType | 'outbound'
  id: string
  offer?: boolean
  className?: string
}

export function LeadPdfButton({
  type,
  id,
  offer = false,
  className,
}: LeadPdfButtonProps) {
  const t = useTranslations('admin.allLeads')
  const [busy, setBusy] = useState(false)

  if (ADMIN_COUNTRY === 'at') return null

  const download = async (event: React.MouseEvent) => {
    event.stopPropagation()
    if (busy) return
    setBusy(true)
    try {
      await (offer
        ? salesLeadService.downloadReport(id)
        : type === 'outbound'
          ? allLeadsService.downloadOutboundPdf(id)
          : allLeadsService.downloadPdf(type, id))
    } catch {
      toast.error(t('pdfFailed'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={download}
      disabled={busy}
      aria-label={t(offer ? 'offerLabel' : 'pdfLabel')}
      className={cn(
        'h-10 gap-2 border-[#062E25]/20 bg-white px-3 text-base text-[#062E25] hover:bg-[#F5F7EE] focus-visible:ring-0 focus-visible:border-[#062E25] focus-visible:underline underline-offset-4',
        className
      )}
    >
      {busy ? (
        <Loader2 aria-hidden className="size-4 animate-spin" />
      ) : (
        <FileDown aria-hidden className="size-4" />
      )}
      {t(offer ? 'offer' : 'pdf')}
    </Button>
  )
}
