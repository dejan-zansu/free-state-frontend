import api from '@/lib/api'

export const ALL_LEAD_TYPES = [
  'calculator',
  'contact',
  'offer',
  'roof',
  'roof_check',
  'calculator_pending',
  'quote',
  'maintenance',
  'pv_service',
  'commercial',
] as const
export type AllLeadType = (typeof ALL_LEAD_TYPES)[number]
export type AllLeadStatusGroup = 'NEW' | 'IN_PROGRESS' | 'CLOSED'

export interface AllLeadRow {
  type: AllLeadType
  id: string
  ref: string
  origin: 'website' | 'outbound'
  receivedAt: string
  salutation: string | null
  firstName: string | null
  lastName: string | null
  company: string | null
  street: string | null
  postalCode: string | null
  city: string | null
  phone: string | null
  email: string | null
  status: string
  statusGroup: AllLeadStatusGroup
  assignee: string | null
  note: string | null
  detailPath: string
  hasOffer: boolean
}

export interface AllLeadsQuery {
  type?: AllLeadType
  statusGroup?: AllLeadStatusGroup
  from?: string
  to?: string
  search?: string
  includeInternal?: 'true'
  page?: number
  limit?: number
}

export interface AllLeadsResponse {
  data: AllLeadRow[]
  meta: { page: number; limit: number; total: number; totalPages: number }
  counts: Record<AllLeadType, number>
}

const BASE = '/admin/all-leads'

export async function downloadFile(
  path: string,
  params?: object,
  body?: object
): Promise<void> {
  const config = { params, responseType: 'blob' as const, timeout: 60000 }
  const response = body
    ? await api.post(path, body, config)
    : await api.get(path, config)
  const match = /filename="(.+)"/.exec(
    response.headers['content-disposition'] ?? ''
  )
  const url = window.URL.createObjectURL(response.data as Blob)
  const link = document.createElement('a')
  link.href = url
  link.download = match?.[1] ?? 'download'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.URL.revokeObjectURL(url)
}

export interface OfferTarget {
  type: 'commercial' | 'outbound'
  id: string
}

export interface OfferSummary {
  ref: string
  company: string
  kwp: number
  kwhYear: number
  tariff: { rpKwh: number; municipality: string; year: number } | null
  defaultSolarFreeRpKwh: number | null
}

export interface OfferPrices {
  solarFreeRpKwh: number | null
  purchaseChf: number | null
  rentChfYear: number | null
}

const offerPath = (target: OfferTarget) =>
  target.type === 'outbound'
    ? `/admin/outreach/leads/${target.id}/offer`
    : `${BASE}/commercial/${target.id}/offer`

export const allLeadsService = {
  async list(query: AllLeadsQuery): Promise<AllLeadsResponse> {
    const response = await api.get<{ success: boolean } & AllLeadsResponse>(
      BASE,
      { params: query }
    )
    const { data, meta, counts } = response.data
    return { data, meta, counts }
  },
  downloadXlsx(query: AllLeadsQuery) {
    return downloadFile(`${BASE}/export.xlsx`, query)
  },
  downloadPdf(type: AllLeadType, id: string) {
    return downloadFile(`${BASE}/${type}/${id}/pdf`)
  },
  downloadOutboundXlsx(query: object) {
    return downloadFile('/admin/outreach/leads/export.xlsx', query)
  },
  downloadOutboundPdf(outboundLeadId: string) {
    return downloadFile(`/admin/outreach/leads/${outboundLeadId}/pdf`)
  },
  async offerSummary(target: OfferTarget): Promise<OfferSummary> {
    const response = await api.get<{ success: boolean; data: OfferSummary }>(
      offerPath(target)
    )
    return response.data.data
  },
  downloadOffer(target: OfferTarget, prices: OfferPrices) {
    return downloadFile(offerPath(target), undefined, prices)
  },
}

export function contactLeadType(
  entityType: string | null | undefined
): AllLeadType {
  switch (entityType) {
    case 'offer_request':
      return 'offer'
    case 'roof_renovation':
      return 'roof'
    case 'manual_roof_check':
      return 'roof_check'
    case 'calculator_pending_verification':
      return 'calculator_pending'
    default:
      return 'contact'
  }
}
