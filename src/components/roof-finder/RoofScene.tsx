'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useMemo, useRef, useState, type CSSProperties } from 'react'

import { prefersReducedMotion } from '@/lib/motion'
import { aerialUrl } from '@/lib/roof-image'
import type { PlacedModule } from '@/lib/roof-layout'
import { cn } from '@/lib/utils'
import type { SonnendachBuilding } from '@/types/sonnendach'

const VILLAGE_HALF_M = 900
const STREET_HALF_M = 220
const HOUSE_HALF_M = 60
const FILL = 0.7
const MIN_VIEW_M = 14
const MAX_LAYER_SCALE = 12
const MODULES_FADE_MS = 1100

interface RoofSceneProps {
  origin: { e: number; n: number }
  building: SonnendachBuilding | null
  segmentIds: string[]
  modules: PlacedModule[]
  visibleCount?: number
  fly?: boolean
  className?: string
}

interface Layer {
  x: number
  y: number
  half: number
}

const layerStyle = ({ x, y, half }: Layer): CSSProperties => ({
  translate: `calc(-50% + (${x} - var(--cam-x)) * 50cqmax / var(--cam-view)) calc(-50% - (${y} - var(--cam-y)) * 50cqmax / var(--cam-view))`,
  scale: `calc(${half} / var(--cam-view))`,
})

const RoofScene = ({
  origin,
  building,
  segmentIds,
  modules,
  visibleCount = modules.length,
  fly = true,
  className,
}: RoofSceneProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const camera = useRef<Layer | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [arrived, setArrived] = useState(false)

  const extent = useMemo(() => {
    const points =
      building?.roofSegments.flatMap(
        segment => segment.geometry.coordinates[0] ?? []
      ) ?? []
    if (points.length === 0) return null
    const xs = points.map(point => point[0] - origin.e)
    const ys = points.map(point => point[1] - origin.n)
    const [minX, maxX] = [Math.min(...xs), Math.max(...xs)]
    const [minY, maxY] = [Math.min(...ys), Math.max(...ys)]
    return {
      x: (minX + maxX) / 2,
      y: (minY + maxY) / 2,
      halfWidth: (maxX - minX) / 2,
      halfHeight: (maxY - minY) / 2,
    }
  }, [building, origin])

  const detail = useMemo<Layer | null>(
    () =>
      extent && {
        x: extent.x,
        y: extent.y,
        half: Math.max(
          MIN_VIEW_M * 1.6,
          Math.max(extent.halfWidth, extent.halfHeight) * 2.2
        ),
      },
    [extent]
  )

  useGSAP(
    () => {
      const el = ref.current
      if (!el || !loaded) return
      const size = Math.max(el.clientWidth, el.clientHeight)
      const target = extent
        ? {
            x: extent.x,
            y: extent.y,
            half: Math.max(
              MIN_VIEW_M,
              (extent.halfWidth * size) / el.clientWidth / FILL,
              (extent.halfHeight * size) / el.clientHeight / FILL
            ),
          }
        : { x: 0, y: 0, half: HOUSE_HALF_M }
      const jump = !fly || prefersReducedMotion()
      const from =
        camera.current ?? (jump ? target : { x: 0, y: 0, half: VILLAGE_HALF_M })
      const state = { x: from.x, y: from.y, zoom: Math.log(from.half) }
      const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-half]'))
      const apply = () => {
        const view = Math.exp(state.zoom)
        camera.current = { x: state.x, y: state.y, half: view }
        el.style.setProperty('--cam-x', `${state.x}`)
        el.style.setProperty('--cam-y', `${state.y}`)
        el.style.setProperty('--cam-view', `${view}`)
        layers.forEach(layer => {
          layer.style.visibility =
            Number(layer.dataset.half) / view > MAX_LAYER_SCALE
              ? 'hidden'
              : 'visible'
        })
      }
      apply()
      const flight = gsap.to(state, {
        x: target.x,
        y: target.y,
        zoom: Math.log(target.half),
        duration: jump
          ? 0
          : Math.min(
              2.6,
              0.7 + Math.abs(state.zoom - Math.log(target.half)) * 0.6
            ),
        ease: 'power2.inOut',
        onUpdate: apply,
        onComplete: () => {
          apply()
          if (extent) setArrived(true)
        },
      })
      return () => {
        flight.kill()
      }
    },
    { dependencies: [loaded, extent, fly], scope: ref }
  )

  const toLocal = (points: number[][], layer: Layer) =>
    points
      .map(
        ([e, n]) =>
          `${(e - origin.e - layer.x + layer.half).toFixed(2)},${(layer.half - (n - origin.n - layer.y)).toFixed(2)}`
      )
      .join(' ')

  const strokeWidth = detail ? detail.half * 0.007 : 0.2

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        'absolute inset-0 overflow-hidden bg-pine transition-opacity duration-500 [container-type:size]',
        !loaded && 'opacity-0',
        className
      )}
      style={
        {
          '--cam-x': 0,
          '--cam-y': 0,
          '--cam-view': VILLAGE_HALF_M,
        } as CSSProperties
      }
    >
      {[
        { x: 0, y: 0, half: VILLAGE_HALF_M },
        { x: 0, y: 0, half: STREET_HALF_M },
        { x: 0, y: 0, half: HOUSE_HALF_M },
        ...(detail ? [detail] : []),
      ].map((layer, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={index}
          data-half={layer.half}
          src={aerialUrl(
            origin.e + layer.x,
            origin.n + layer.y,
            layer.half,
            layer.half,
            index === 3 ? 1200 : 1000,
            index === 3 ? 1200 : 1000
          )}
          alt=""
          onLoad={index === 0 ? () => setLoaded(true) : undefined}
          className="absolute top-1/2 left-1/2 size-[100cqmax] max-w-none"
          style={layerStyle(layer)}
        />
      ))}
      {building && detail && (
        <svg
          viewBox={`0 0 ${2 * detail.half} ${2 * detail.half}`}
          className="absolute top-1/2 left-1/2 size-[100cqmax] max-w-none"
          style={layerStyle(detail)}
        >
          {arrived && (
            <>
              {building.roofSegments.map(segment => {
                const selected = segmentIds.includes(segment.id)
                return (
                  <polygon
                    key={segment.id}
                    points={toLocal(
                      segment.geometry.coordinates[0] ?? [],
                      detail
                    )}
                    pathLength={1}
                    strokeDasharray={1}
                    fill={
                      selected
                        ? 'rgba(183,254,26,0.16)'
                        : 'rgba(255,255,255,0.08)'
                    }
                    stroke={selected ? '#b7fe1a' : 'rgba(255,255,255,0.7)'}
                    strokeWidth={selected ? strokeWidth : strokeWidth / 2}
                    strokeLinejoin="round"
                    className="motion-safe:animate-[roof-draw_1s_var(--ease-out-quint)_both]"
                  />
                )
              })}
              {modules.map((module, index) => (
                <polygon
                  key={index}
                  points={toLocal(module.corners, detail)}
                  fill="#0d2430"
                  stroke="#8fb0bf"
                  strokeWidth={0.05}
                  className={cn(
                    'motion-safe:animate-[module-in_0.35s_ease-out_both]',
                    index >= visibleCount && 'invisible'
                  )}
                  style={{
                    animationDelay: `${600 + (index / modules.length) * MODULES_FADE_MS}ms`,
                  }}
                />
              ))}
            </>
          )}
        </svg>
      )}
    </div>
  )
}

export default RoofScene
