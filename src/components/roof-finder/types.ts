import type { PlacedModule } from '@/lib/roof-layout'
import type { SonnendachBuilding } from '@/types/sonnendach'

export type RoofFinderKind = 'home' | 'business'

export interface FoundRoof {
  building: SonnendachBuilding
  segmentIds: string[]
  modules: PlacedModule[]
  areaM2: number
  moduleCount: number
  yieldKwh: number
}
