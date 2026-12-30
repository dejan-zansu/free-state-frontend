import { useRef, useState, type RefObject } from 'react'

import { useRouter } from '@/i18n/navigation'
import type { AddressCandidate } from '@/lib/address/suggest-addresses'

import type { FoundRoof, RoofFinderKind } from './types'

const loadLookup = () => import('./roof-lookup')

export type RoofFinderHref = Parameters<ReturnType<typeof useRouter>['push']>[0]

export const CALCULATORS: Record<RoofFinderKind, RoofFinderHref> = {
  home: '/calculator' as RoofFinderHref,
  business: '/commercial/calculator',
}

const MIN_CHARS = 3

export type RoofFinderStatus =
  | 'idle'
  | 'searching'
  | 'found'
  | 'noRoof'
  | 'noAddress'
  | 'error'

export const useRoofFinder = (
  kind: RoofFinderKind,
  pictureRef: RefObject<HTMLElement | null>
) => {
  const router = useRouter()
  const [picked, setPicked] = useState<AddressCandidate | null>(null)
  const [roof, setRoof] = useState<FoundRoof | null>(null)
  const [status, setStatus] = useState<RoofFinderStatus>('idle')
  const runRef = useRef(0)

  const pick = async (candidate: AddressCandidate) => {
    const run = ++runRef.current
    setPicked(candidate)
    setRoof(null)
    setStatus('searching')
    pictureRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    try {
      const lookup = await loadLookup()
      const found = await lookup.findRoof(kind, candidate)
      if (run !== runRef.current) return
      setRoof(found)
      setStatus(found ? 'found' : 'noRoof')
    } catch {
      if (run === runRef.current) setStatus('error')
    }
  }

  const edit = (text: string) => {
    runRef.current++
    setPicked(null)
    setStatus('idle')
    if (text.length >= MIN_CHARS) {
      void loadLookup().then(lookup => lookup.trackAddressTyped(kind))
    }
  }

  const miss = (reason: 'empty' | 'noAddress' | 'error') =>
    setStatus(reason === 'error' ? 'error' : 'noAddress')

  const toCalculator = async () => {
    const lookup = await loadLookup()
    if (status === 'found') lookup.continueFromRoof(kind)
    router.push(CALCULATORS[kind])
  }

  return { kind, picked, roof, status, pick, edit, miss, toCalculator }
}

export type RoofFinderState = ReturnType<typeof useRoofFinder>
