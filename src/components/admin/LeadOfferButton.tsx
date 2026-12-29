'use client'

import { useQuery } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { FileText, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useId, useState } from 'react'
import { toast } from 'sonner'

import { LEAD_FILE_BUTTON_CLASS } from '@/components/admin/LeadPdfButton'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ADMIN_COUNTRY } from '@/lib/admin-country'
import { cn } from '@/lib/utils'
import {
  allLeadsService,
  type AllLeadType,
  type OfferTarget,
} from '@/services/all-leads.service'
import { salesLeadService } from '@/services/sales-lead.service'

interface LeadOfferButtonProps {
  type: AllLeadType | 'outbound'
  id: string
  className?: string
}

const NUMBER = new Intl.NumberFormat('de-CH', { maximumFractionDigits: 1 })

function parseAmount(value: string): number | null {
  const cleaned = value.replace(/[’'\s]/g, '').replace(',', '.')
  if (cleaned === '') return null
  const amount = Number(cleaned)
  return Number.isFinite(amount) && amount > 0 ? amount : Number.NaN
}

function TriggerButton({
  busy,
  onClick,
  className,
}: {
  busy: boolean
  onClick: (event: React.MouseEvent) => void
  className?: string
}) {
  const t = useTranslations('admin.allLeads.offer')
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      disabled={busy}
      aria-label={t('buttonLabel')}
      className={cn(LEAD_FILE_BUTTON_CLASS, className)}
    >
      {busy ? (
        <Loader2 aria-hidden className="size-4 animate-spin" />
      ) : (
        <FileText aria-hidden className="size-4" />
      )}
      {t('button')}
    </Button>
  )
}

function PriceField({
  label,
  hint,
  value,
  invalid,
  onChange,
}: {
  label: string
  hint?: string
  value: string
  invalid: boolean
  onChange: (value: string) => void
}) {
  const t = useTranslations('admin.allLeads.offer')
  const id = useId()
  return (
    <div className="space-y-1">
      <Label htmlFor={id} className="text-base">
        {label}
      </Label>
      <Input
        id={id}
        inputMode="decimal"
        value={value}
        aria-invalid={invalid}
        onChange={event => onChange(event.target.value)}
        className="h-10 text-base md:text-base"
      />
      {invalid ? (
        <p className="text-base text-red-700">{t('invalid')}</p>
      ) : hint ? (
        <p className="text-base text-[#062E25]/70">{hint}</p>
      ) : null}
    </div>
  )
}

function OfferDialog({
  target,
  onClose,
}: {
  target: OfferTarget
  onClose: () => void
}) {
  const t = useTranslations('admin.allLeads.offer')
  const summary = useQuery({
    queryKey: ['lead-offer', target.type, target.id],
    queryFn: () => allLeadsService.offerSummary(target),
    retry: false,
  })
  const [solarFree, setSolarFree] = useState<string | null>(null)
  const [purchase, setPurchase] = useState('')
  const [rent, setRent] = useState('')
  const [busy, setBusy] = useState(false)

  const data = summary.data
  const solarFreeValue =
    solarFree ??
    (data?.defaultSolarFreeRpKwh != null
      ? String(data.defaultSolarFreeRpKwh)
      : '')
  const prices = {
    solarFreeRpKwh: parseAmount(solarFreeValue),
    purchaseChf: parseAmount(purchase),
    rentChfYear: parseAmount(rent),
  }
  const invalid = Object.values(prices).some(value => Number.isNaN(value))
  const noRoofData =
    isAxiosError(summary.error) && summary.error.response?.status === 422

  const create = async () => {
    setBusy(true)
    try {
      await allLeadsService.downloadOffer(target, prices)
      onClose()
    } catch {
      toast.error(t('failed'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog
      open
      onOpenChange={open => {
        if (!open && !busy) onClose()
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg">{t('title')}</DialogTitle>
          <DialogDescription className="text-base">
            {data ? (
              <span className="block font-semibold text-[#062E25]">
                {`${data.company} · ${data.ref}`}
              </span>
            ) : null}
            {t('description')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 text-base text-[#062E25]">
          {summary.isPending ? (
            <p className="flex items-center gap-2">
              <Loader2 aria-hidden className="size-4 animate-spin" />
              {t('loading')}
            </p>
          ) : summary.isError ? (
            <p role="alert" className="text-red-700">
              {noRoofData ? t('noRoofData') : t('loadFailed')}
            </p>
          ) : data ? (
            <>
              <div className="space-y-1">
                <p>
                  {t('plant', {
                    kwp: NUMBER.format(data.kwp),
                    kwh: NUMBER.format(Math.round(data.kwhYear)),
                  })}
                </p>
                <p>
                  {data.tariff
                    ? t('tariff', {
                        rp: NUMBER.format(data.tariff.rpKwh),
                        municipality: data.tariff.municipality,
                        year: data.tariff.year,
                      })
                    : t('noTariff')}
                </p>
              </div>
              <PriceField
                label={t('solarFree')}
                hint={data.tariff ? t('solarFreeHint') : undefined}
                value={solarFreeValue}
                invalid={Number.isNaN(prices.solarFreeRpKwh)}
                onChange={setSolarFree}
              />
              <PriceField
                label={t('purchase')}
                value={purchase}
                invalid={Number.isNaN(prices.purchaseChf)}
                onChange={setPurchase}
              />
              <PriceField
                label={t('rent')}
                value={rent}
                invalid={Number.isNaN(prices.rentChfYear)}
                onChange={setRent}
              />
            </>
          ) : null}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            size="lg"
            onClick={onClose}
            disabled={busy}
            className="border-[#062E25]/20 text-base text-[#062E25] hover:bg-[#062E25]/5"
          >
            {t('cancel')}
          </Button>
          <Button
            size="lg"
            onClick={create}
            disabled={busy || !data || invalid}
            className="bg-[#062E25] text-base text-white hover:bg-[#062E25]/90"
          >
            {busy && <Loader2 className="animate-spin" />}
            {t('create')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function LeadOfferButton({ type, id, className }: LeadOfferButtonProps) {
  const t = useTranslations('admin.allLeads')
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)

  if (ADMIN_COUNTRY === 'at') return null

  if (type === 'calculator') {
    const download = async (event: React.MouseEvent) => {
      event.stopPropagation()
      if (busy) return
      setBusy(true)
      try {
        await salesLeadService.downloadReport(id)
      } catch {
        toast.error(t('pdfFailed'))
      } finally {
        setBusy(false)
      }
    }
    return (
      <TriggerButton busy={busy} onClick={download} className={className} />
    )
  }

  if (type !== 'commercial' && type !== 'outbound') return null

  return (
    <span className="contents" onClick={event => event.stopPropagation()}>
      <TriggerButton
        busy={false}
        onClick={() => setOpen(true)}
        className={className}
      />
      {open && (
        <OfferDialog target={{ type, id }} onClose={() => setOpen(false)} />
      )}
    </span>
  )
}
