import api from '@/lib/api'

// Mirrors backend src/services/all-leads/all-leads.service.ts.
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

// Downloads a file the backend streams, named by its Content-Disposition.
export async function downloadFile(
  path: string,
  params?: object
): Promise<void> {
  const response = await api.get(path, {
    params,
    responseType: 'blob',
    timeout: 60000,
  })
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

export const allLeadsService = {
  async list(query: AllLeadsQuery): Promise<AllLeadsResponse> {
    const response = await api.get<{ success: boolean } & AllLeadsResponse>(
      BASE,
      { params: query }
    )
    const { data, meta, counts } = response.data
    return { data, meta, counts }
  },
  // The export ignores page and limit, it always holds every filtered row.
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
}

// Which lead type a contact submission is, as the backend maps its entityType.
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
