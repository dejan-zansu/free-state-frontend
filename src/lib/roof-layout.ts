import { FLAT_TILT_THRESHOLD_DEG } from '@/lib/roof-estimate'
import type { RoofSegment } from '@/types/sonnendach'

type Point = [number, number]

export interface PlacedModule {
  segmentId: string
  corners: Point[]
}

const MODULE_SHORT_M = 1.134
const MODULE_LONG_M = 1.762
const MODULE_GAP_M = 0.03
const PITCHED_MARGIN_M = 0.3
const FLAT_MARGIN_M = 0.8
const FLAT_AISLE_M = 0.7
const EDGE_SNAP_RAD = (15 * Math.PI) / 180
const OFFSETS = [0, 0.25, 0.5, 0.75]
const MAX_CELLS_PER_SIDE = 160

const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1]

function edges(ring: Point[]): [Point, Point][] {
  return ring.map((point, i) => [point, ring[(i + 1) % ring.length]])
}

function isInside([x, y]: Point, ring: Point[]): boolean {
  let inside = false
  for (const [[x1, y1], [x2, y2]] of edges(ring)) {
    if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) {
      inside = !inside
    }
  }
  return inside
}

function distanceToEdge([x, y]: Point, [[x1, y1], [x2, y2]]: [Point, Point]) {
  const dx = x2 - x1
  const dy = y2 - y1
  const length2 = dx * dx + dy * dy
  const t = length2
    ? Math.min(1, Math.max(0, ((x - x1) * dx + (y - y1) * dy) / length2))
    : 0
  return Math.hypot(x - x1 - t * dx, y - y1 - t * dy)
}

function rowDirection(segment: RoofSegment, ring: Point[]): Point {
  const flat = segment.tilt <= FLAT_TILT_THRESHOLD_DEG
  const azimuth = (segment.azimuth * Math.PI) / 180
  const eaves: Point = [Math.cos(azimuth), -Math.sin(azimuth)]
  let best = eaves
  let bestLength = 0
  for (const [a, b] of edges(ring)) {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (length <= bestLength) continue
    const direction: Point = [(b[0] - a[0]) / length, (b[1] - a[1]) / length]
    if (!flat && Math.abs(dot(direction, eaves)) < Math.cos(EDGE_SNAP_RAD)) {
      continue
    }
    best =
      dot(direction, eaves) < 0 ? [-direction[0], -direction[1]] : direction
    bestLength = length
  }
  return best
}

function fillSegment(segment: RoofSegment): PlacedModule[] {
  const ring = (segment.geometry.coordinates[0] ?? []).map(
    ([e, n]): Point => [e, n]
  )
  if (ring.length < 3) return []

  const flat = segment.tilt <= FLAT_TILT_THRESHOLD_DEG
  const u = rowDirection(segment, ring)
  const v: Point = [-u[1], u[0]]
  const origin = ring[0]
  const local = ring.map((point): Point => {
    const relative: Point = [point[0] - origin[0], point[1] - origin[1]]
    return [dot(relative, u), dot(relative, v)]
  })
  const minU = Math.min(...local.map(p => p[0]))
  const maxU = Math.max(...local.map(p => p[0]))
  const minV = Math.min(...local.map(p => p[1]))
  const maxV = Math.max(...local.map(p => p[1]))
  const margin = flat ? FLAT_MARGIN_M : PITCHED_MARGIN_M
  const slope = Math.cos((segment.tilt * Math.PI) / 180)
  const localEdges = edges(local)

  const fits = (x: number, y: number, w: number, h: number) => {
    const corners: Point[] = [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ]
    return (
      corners.every(corner => isInside(corner, local)) &&
      corners.every(corner =>
        localEdges.every(edge => distanceToEdge(corner, edge) >= margin)
      ) &&
      local.every(
        ([px, py]) =>
          px < x - margin ||
          px > x + w + margin ||
          py < y - margin ||
          py > y + h + margin
      )
    )
  }

  const layouts = flat
    ? [[MODULE_LONG_M, MODULE_SHORT_M]]
    : [
        [MODULE_SHORT_M, MODULE_LONG_M * slope],
        [MODULE_LONG_M, MODULE_SHORT_M * slope],
      ]

  let best: [number, number][] = []
  let bestSize = layouts[0]
  for (const [w, h] of layouts) {
    const stepU = w + MODULE_GAP_M
    const stepV = h + MODULE_GAP_M
    const pitchV = flat ? 2 * stepV + FLAT_AISLE_M : stepV
    for (const offsetU of OFFSETS) {
      for (const offsetV of OFFSETS) {
        const cells: [number, number][] = []
        for (let row = 0; row < MAX_CELLS_PER_SIDE; row++) {
          const y = flat
            ? maxV -
              offsetV * pitchV -
              Math.floor(row / 2) * pitchV -
              ((row % 2) + 1) * stepV
            : maxV - offsetV * stepV - (row + 1) * stepV
          if (y < minV) break
          for (let column = 0; column < MAX_CELLS_PER_SIDE; column++) {
            const x = minU + offsetU * stepU + column * stepU
            if (x + w > maxU) break
            if (fits(x, y, w, h)) cells.push([x, y])
          }
        }
        const grouped = cells.filter(([x, y]) =>
          cells.some(
            ([otherX, otherY]) =>
              Math.abs(otherX - x) + Math.abs(otherY - y) > 0 &&
              Math.abs(otherX - x) < stepU * 1.1 &&
              Math.abs(otherY - y) < stepV * 1.1
          )
        )
        if (grouped.length > best.length) {
          best = grouped
          bestSize = [w, h]
        }
      }
    }
  }

  const toWorld = (x: number, y: number): Point => [
    origin[0] + x * u[0] + y * v[0],
    origin[1] + x * u[1] + y * v[1],
  ]
  const [w, h] = bestSize
  return best.map(([x, y]) => ({
    segmentId: segment.id,
    corners: [
      toWorld(x, y),
      toWorld(x + w, y),
      toWorld(x + w, y + h),
      toWorld(x, y + h),
    ],
  }))
}

export function placeModules(segments: RoofSegment[]): PlacedModule[] {
  return [...segments]
    .sort(
      (a, b) =>
        b.electricityYield / (b.area || 1) - a.electricityYield / (a.area || 1)
    )
    .flatMap(fillSegment)
}
