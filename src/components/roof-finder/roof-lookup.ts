import { autoSelectSegmentIds } from '@/components/calculator/roof-selection'
import {
  trackFunnelEvent,
  trackFunnelEventOnce,
} from '@/lib/analytics/funnel-events'
import {
  addressMatchFromRow,
  clearAddressMatch,
} from '@/lib/address/address-match'
import type { AddressCandidate } from '@/lib/address/resolve-address'
import {
  addressFlowMeta,
  flowVersionMeta,
  mapStep,
} from '@/lib/calculator-flow'
import {
  SCREEN4_REFERENCE_PANEL_M2,
  SCREEN4_REFERENCE_PANEL_W,
} from '@/lib/calculator-reference-panel'
import {
  COMMERCIAL_MAP_STEP,
  commercialFlowMeta,
} from '@/lib/commercial-calculator-flow'
import { annualProductionKwh, estimatedPanelCount } from '@/lib/roof-estimate'
import { drawRoofImage } from '@/lib/roof-image'
import { placeModules } from '@/lib/roof-layout'
import { sonnendachService } from '@/services/sonnendach.service'
import { useCommercialCalculatorStore } from '@/stores/commercial-calculator.store'
import { useSolarAboCalculatorStore } from '@/stores/solar-abo-calculator.store'

import type { FoundRoof, RoofFinderKind } from './types'

const STORES = {
  home: useSolarAboCalculatorStore,
  business: useCommercialCalculatorStore,
}

const FLOW_META = { home: flowVersionMeta, business: commercialFlowMeta }

const MAP_STEP = { home: mapStep, business: COMMERCIAL_MAP_STEP }

export function trackAddressTyped(kind: RoofFinderKind) {
  trackFunnelEventOnce('calculator_step_viewed', {
    step: 1,
    meta: { ...FLOW_META[kind] },
  })
  trackFunnelEventOnce('calculator_address_typed', {
    meta: { ...FLOW_META[kind] },
  })
}

function startHome({ address, row }: AddressCandidate) {
  const store = useSolarAboCalculatorStore.getState()
  store.setParsedAddress({
    street: address.street,
    streetNumber: address.streetNumber,
    postalCode: address.postalCode,
    city: address.city,
    canton: address.canton,
  })
  void store.fetchElectricityPriceForAddress()
  store.setSelectedLocation({ lat: address.lat, lng: address.lng })
  store.setLocationPrecision('address')
  clearAddressMatch()
  store.setAddressMatch(addressMatchFromRow(row))
  store.setAddress(address.formatted)
}

function startBusiness({ address }: AddressCandidate) {
  const store = useCommercialCalculatorStore.getState()
  if (store.submission.status === 'done') store.reset()
  store.setResolvedAddress({
    formatted: address.formatted,
    street: address.street,
    streetNumber: address.streetNumber,
    postalCode: address.postalCode,
    city: address.city,
    canton: address.canton,
    lat: address.lat,
    lng: address.lng,
  })
}

export async function findRoof(
  kind: RoofFinderKind,
  candidate: AddressCandidate
): Promise<FoundRoof | null> {
  const { address, row } = candidate
  trackFunnelEventOnce('address_resolved', {
    meta: {
      hasPostalCode: !!address.postalCode,
      hasCity: !!address.city,
      hasStreet: !!address.street,
      hasStreetNumber: !!address.streetNumber,
      hasCanton: !!address.canton,
      source: 'roof_finder',
      provider: 'federal',
      ...FLOW_META[kind],
      ...(kind === 'home' && addressFlowMeta),
    },
  })

  if (kind === 'home') startHome(candidate)
  else startBusiness(candidate)
  const store = STORES[kind].getState()
  store.goToStep(MAP_STEP[kind])

  const { building } = await sonnendachService.getBuildingData(row.n, row.e, {
    gwrId: row.gwrId,
  })
  if (!building || building.roofSegments.length === 0) return null
  if (STORES[kind].getState().address !== address.formatted) return null

  const segmentIds = autoSelectSegmentIds(building)
  store.setBuilding(building)
  store.setSelectedSegmentIds(segmentIds)
  trackFunnelEvent('calculator_step_viewed', {
    step: MAP_STEP[kind],
    meta: { ...FLOW_META[kind] },
  })

  const segments = building.roofSegments.filter(segment =>
    segmentIds.includes(segment.id)
  )
  return {
    building,
    segmentIds,
    modules: placeModules(segments),
    areaM2: segments.reduce((sum, segment) => sum + segment.area, 0),
    moduleCount: estimatedPanelCount(segments, SCREEN4_REFERENCE_PANEL_M2),
    yieldKwh: annualProductionKwh(
      segments,
      SCREEN4_REFERENCE_PANEL_W,
      SCREEN4_REFERENCE_PANEL_M2
    ),
  }
}

export function continueFromRoof(kind: RoofFinderKind) {
  const { building, selectedSegmentIds, setRoofImage, nextStep } =
    STORES[kind].getState()
  if (building) {
    drawRoofImage(building, selectedSegmentIds)
      .then(setRoofImage)
      .catch(() => {})
  }
  nextStep()
}
