import type { SonnendachBuilding } from '@/types/sonnendach'

const WIDTH = 1200
const HEIGHT = 800
const MARGIN_M = 8
const MIN_HALF_WIDTH_M = 18
const LOAD_TIMEOUT_MS = 8000

export const aerialUrl = (
  e: number,
  n: number,
  halfWidth: number,
  halfHeight: number,
  width: number,
  height: number
) =>
  `https://wms.geo.admin.ch/?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ch.swisstopo.swissimage&STYLES=&CRS=EPSG:2056&BBOX=${(e - halfWidth).toFixed(1)},${(n - halfHeight).toFixed(1)},${(e + halfWidth).toFixed(1)},${(n + halfHeight).toFixed(1)}&WIDTH=${width}&HEIGHT=${height}&FORMAT=image/jpeg`

export async function drawRoofImage(
  building: SonnendachBuilding,
  segmentIds: string[]
): Promise<string | null> {
  const points = building.roofSegments.flatMap(
    segment => segment.geometry.coordinates[0] ?? []
  )
  if (points.length === 0) return null
  const es = points.map(point => point[0])
  const ns = points.map(point => point[1])
  const e = (Math.min(...es) + Math.max(...es)) / 2
  const n = (Math.min(...ns) + Math.max(...ns)) / 2
  const halfWidth = Math.max(
    MIN_HALF_WIDTH_M,
    (Math.max(...es) - Math.min(...es)) / 2 + MARGIN_M,
    (((Math.max(...ns) - Math.min(...ns)) / 2 + MARGIN_M) * WIDTH) / HEIGHT
  )
  const pixelsPerMeter = WIDTH / 2 / halfWidth

  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.src = aerialUrl(
    e,
    n,
    halfWidth,
    (halfWidth * HEIGHT) / WIDTH,
    WIDTH,
    HEIGHT
  )
  await Promise.race([
    image.decode(),
    new Promise((_, reject) => setTimeout(reject, LOAD_TIMEOUT_MS)),
  ])

  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const context = canvas.getContext('2d')
  if (!context) return null
  context.drawImage(image, 0, 0)

  const trace = (ring: number[][]) => {
    context.beginPath()
    ring.forEach(([pointE, pointN]) =>
      context.lineTo(
        WIDTH / 2 + (pointE - e) * pixelsPerMeter,
        HEIGHT / 2 - (pointN - n) * pixelsPerMeter
      )
    )
    context.closePath()
  }

  building.roofSegments
    .filter(segment => segmentIds.includes(segment.id))
    .forEach(segment => {
      trace(segment.geometry.coordinates[0] ?? [])
      context.fillStyle = 'rgba(6,46,37,0.6)'
      context.fill()
      context.strokeStyle = '#b7fe1a'
      context.lineWidth = 4
      context.stroke()
    })
  return canvas.toDataURL('image/jpeg', 0.85)
}
