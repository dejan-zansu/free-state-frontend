'use client'

import SonnendachRoofMap from '@/components/calculator/SonnendachRoofMap'
import { autoSelectSegmentIds } from '@/components/calculator/roof-selection'
import type { SonnendachBuilding } from '@/types/sonnendach'

// The calculator's roof map, read-only: the recipient sees the same aerial
// view with the same roof areas highlighted as in the calculator flow. Taps do
// nothing, the page is not a selection step.

const noop = () => {}
const noopAsync = async () => {}

export default function RoofMap({
  building,
  panelModules,
  ariaLabel,
}: {
  building: SonnendachBuilding
  panelModules?: Array<Array<[number, number]>> | null
  ariaLabel: string
}) {
  return (
    <SonnendachRoofMap
      building={building}
      selectedSegmentIds={autoSelectSegmentIds(building)}
      panelModules={panelModules}
      center={null}
      onToggleSegment={noop}
      onTapBuildingAt={noopAsync}
      onTapMiss={noop}
      ariaLabel={ariaLabel}
      zoomInLabel="Vergrössern"
      zoomOutLabel="Verkleinern"
      fitRoof
      className="absolute inset-0"
    />
  )
}
