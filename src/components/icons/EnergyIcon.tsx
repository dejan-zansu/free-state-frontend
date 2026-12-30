'use client'

import { cn } from '@/lib/utils'
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const wait = (ms: number) => ({ '--wait': `${ms}ms` }) as CSSProperties

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315]

const ICONS = {
  sun: (
    <>
      <circle cx="24" cy="24" r="8.5" className="fill-lime" />
      {RAYS.map((angle, index) => (
        <path
          key={angle}
          d="M24 6.5v5"
          transform={`rotate(${angle} 24 24)`}
          pathLength={1}
          className="ei-draw"
          style={wait(index * 60)}
        />
      ))}
    </>
  ),
  module: (
    <>
      <path d="M10.5 11h27L43 33H5z" />
      <path
        d="M19.5 11h9l.9 11h-10.8z"
        className="ei-pop fill-lime"
        style={wait(120)}
      />
      <path d="M19.5 11 17.7 33M28.5 11l1.8 22M7.8 22h32.4" />
      <path d="M24 33v7M16.5 40h15" />
    </>
  ),
  roof: (
    <>
      <path d="M12.5 10h23L44 27H4z" />
      <path d="M8.5 27v13h31V27M20 40v-7h8v7" />
      <path d="M14.5 13.5h5.5l-1.6 7h-6.7z" className="ei-pop fill-lime" />
      <path
        d="M21.4 13.5h5.2l.5 7h-6.2z"
        className="ei-pop fill-lime"
        style={wait(120)}
      />
      <path
        d="M28 13.5h5.5l2.8 7h-6.7z"
        className="ei-pop fill-lime"
        style={wait(240)}
      />
    </>
  ),
  battery: (
    <>
      <rect
        x="17"
        y="18"
        width="14"
        height="17.5"
        rx="1.5"
        stroke="none"
        className="ei-fill fill-lime"
      />
      <rect x="12.5" y="7" width="23" height="33" rx="3.5" />
      <path d="M17 26.8h14M17 18h14M21.5 12.5h5M16.5 40v2.5M31.5 40v2.5" />
    </>
  ),
  heatPump: (
    <>
      <rect x="4.5" y="11" width="39" height="26" rx="3.5" />
      <circle cx="17.5" cy="24" r="8.7" />
      <g className="ei-turn">
        <circle cx="17.5" cy="24" r="8.7" stroke="none" />
        <path
          d="M17.5 24c-2.7-2.3-2.7-5.2 0-6.3 1.9 1.3 1.9 4.2 0 6.3zM17.5 24c3.3-1.2 5.8.3 5.4 3.2-2 1.1-4.5-.4-5.4-3.2zM17.5 24c-.7 3.5-3.2 4.9-5.5 3.1-.1-2.3 2.5-3.7 5.5-3.1z"
          strokeWidth="1"
          className="fill-lime"
        />
      </g>
      <path d="M32 18.5h6M32 24h6M32 29.5h6M10.5 37v3M37.5 37v3" />
    </>
  ),
  boiler: (
    <>
      <path
        d="M13 21h22v8.5a6.5 6.5 0 0 1-6.5 6.5h-9a6.5 6.5 0 0 1-6.5-6.5z"
        stroke="none"
        className="ei-fill fill-lime"
      />
      <rect x="13" y="6" width="22" height="30" rx="6.5" />
      <path d="M13 21h22M19 36v6M29 36v6M21.5 13.5h5" />
    </>
  ),
  wallbox: (
    <>
      <rect x="8" y="6.5" width="18" height="24" rx="4.5" />
      <circle cx="17" cy="15.5" r="3.8" className="ei-pop fill-lime" />
      <path d="M17 30.5V36a5.5 5.5 0 0 0 5.5 5.5h6A5.5 5.5 0 0 0 34 36v-7" />
      <g className="ei-plug">
        <path d="M30 20h8v5.5a4 4 0 0 1-8 0zM32 20v-4M36 20v-4" />
      </g>
    </>
  ),
  car: (
    <>
      <path d="M9 33H6.5A2.5 2.5 0 0 1 4 30.5V26c0-2 1.3-3.4 3.3-3.8l5.2-1L18 14h12.5l7 7.5 3.5 1c1.8.5 3 1.8 3 3.7v4.3a2.5 2.5 0 0 1-2.5 2.5H39M18 33h12" />
      <path d="M12.5 21.2h25M24.5 14v7.2" />
      <circle cx="13.5" cy="33.5" r="4.5" />
      <circle cx="34.5" cy="33.5" r="4.5" />
      <circle
        cx="8.5"
        cy="26.8"
        r="1.9"
        className="ei-pop fill-lime"
        style={wait(200)}
      />
    </>
  ),
  inverter: (
    <>
      <rect x="8.5" y="7" width="31" height="31" rx="3.5" />
      <path d="M15.5 38v3.5M24 38v3.5M32.5 38v3.5" />
      <path
        d="M14.5 20c2.4-6.5 6.9-6.5 9.5 0s7.1 6.5 9.5 0"
        pathLength={1}
        className="ei-draw"
      />
      <circle
        cx="24"
        cy="31.5"
        r="2.2"
        className="ei-pop fill-lime"
        style={wait(420)}
      />
    </>
  ),
  meter: (
    <>
      <rect x="8.5" y="6" width="31" height="36" rx="3.5" />
      <path d="M13.5 24a10.5 10.5 0 0 1 21 0z" className="fill-lime" />
      <path d="M24 24l5.5-5.8" className="ei-needle" />
      <path d="M16 31h16v5.5H16zM21.3 31v5.5M26.7 31v5.5" />
    </>
  ),
  grid: (
    <>
      <path d="M17 42 22 7h4l5 35M20.5 17.5 29.5 32M27.5 17.5 18.5 32M9 17.5h30M13 25.5h22" />
      <path d="M9 17.5V21M39 17.5V21M13 25.5V29M35 25.5V29" />
      <circle cx="9" cy="22.5" r="2" className="ei-pop fill-lime" />
      <circle
        cx="39"
        cy="22.5"
        r="2"
        className="ei-pop fill-lime"
        style={wait(150)}
      />
    </>
  ),
  house: (
    <>
      <path d="M5.5 23.5 24 7.5l18.5 16" />
      <path d="M10 19.7V41h28V19.7" />
      <rect
        x="18.5"
        y="24"
        width="11"
        height="9.5"
        rx="1"
        className="ei-light fill-lime"
      />
      <path d="M24 24v9.5" />
    </>
  ),
  apartment: (
    <>
      <path d="M9.5 42V9A2.5 2.5 0 0 1 12 6.5h24A2.5 2.5 0 0 1 38.5 9v33M5.5 42h37" />
      <path d="M15.5 13.5h5v5h-5zM27.5 13.5h5v5h-5zM15.5 24h5v5h-5zM20.5 42v-7h7v7" />
      <rect
        x="27.5"
        y="24"
        width="5"
        height="5"
        className="ei-light fill-lime"
      />
    </>
  ),
  office: (
    <>
      <path d="M8.5 41.5V10A2.5 2.5 0 0 1 11 7.5h13.5A2.5 2.5 0 0 1 27 10v31.5M27 20h10a2.5 2.5 0 0 1 2.5 2.5v19M4.5 41.5h39" />
      <path d="M14.5 14.5H21M14.5 27.5H21M33.5 34.5v7" />
      <path d="M14.5 18.5H21v5h-6.5z" className="ei-light fill-lime" />
      <path d="M14.5 34H21M33.5 27v1" />
    </>
  ),
  shop: (
    <>
      <path d="M8.5 22v19.5h31V22M4.5 41.5h39" />
      <path d="M10.5 7.5h27l5 9.5v2a4.7 4.7 0 0 1-9.2 0 4.7 4.7 0 0 1-9.3 0 4.7 4.7 0 0 1-9.3 0 4.7 4.7 0 0 1-9.2 0v-2z" />
      <rect
        x="13.5"
        y="28"
        width="11"
        height="7.5"
        className="ei-light fill-lime"
      />
      <path d="M29.5 41.5V28h6v13.5M5.5 17h37" />
    </>
  ),
  hall: (
    <>
      <path d="M4.5 40.5V20l11-7.5V20l11-7.5V20l11-7.5V20h6v20.5z" />
      <rect
        x="10.5"
        y="28"
        width="11"
        height="12.5"
        className="ei-light fill-lime"
      />
      <path d="M10.5 32.2h11M10.5 36.4h11M28 28h9.5v5.5H28z" />
    </>
  ),
  farm: (
    <>
      <path d="M6.5 41V22.5L12 12.5 24 6.5l12 6 5.5 10V41zM3.5 41h41" />
      <rect
        x="20.5"
        y="14"
        width="7"
        height="5.5"
        className="ei-light fill-lime"
      />
      <path d="M16.5 41V26h15v15M16.5 26l15 15M31.5 26l-15 15" />
    </>
  ),
  publicBuilding: (
    <>
      <path d="M5 18.5 24 7.5l19 11zM5.5 41.5h37M8.5 37h31" />
      <path d="M12 18.5V37M19 18.5V37M29 18.5V37M36 18.5V37" />
      <path d="M21.5 37V26h5v11z" className="ei-light fill-lime" />
    </>
  ),
  layers: (
    <>
      <path d="M8 30.5 5 32.2 24 42l19-9.8-3-1.7" className="ei-settle" />
      <path
        d="M8 22.5 5 24.2 24 34l19-9.8-3-1.7"
        className="ei-settle"
        style={wait(90)}
      />
      <path
        d="M24 6 5 16l19 10 19-10z"
        className="ei-settle fill-lime"
        style={wait(180)}
      />
    </>
  ),
  service: (
    <>
      <circle cx="33.5" cy="14.5" r="5" stroke="none" className="fill-lime" />
      <g className="ei-wrench">
        <path d="M29.4 12.6a2 2 0 0 0 0 2.8l3.2 3.2a2 2 0 0 0 2.8 0l7.5-7.5a12 12 0 0 1-15.9 15.9L13.2 40.8a4.2 4.2 0 0 1-6-6L21 21A12 12 0 0 1 36.9 5.1z" />
      </g>
    </>
  ),
  contract: (
    <>
      <path d="M30.5 5.5H13A2.5 2.5 0 0 0 10.5 8v32a2.5 2.5 0 0 0 2.5 2.5h22a2.5 2.5 0 0 0 2.5-2.5V12.5z" />
      <path d="M30.5 5.5v7h7z" className="fill-lime" />
      <path d="M16.5 19.5h15M16.5 25.5h10" />
      <path
        d="M16.5 35.5c1.9-4.7 4.4-5 4.2-1.3-.1 2.4 2.7 1.4 3.5-.9.7 2.9 2.2 3 3.9 1.2 1.1 1 2.1 1.2 3.4 1"
        pathLength={1}
        className="ei-draw"
        style={wait(150)}
      />
    </>
  ),
  warranty: (
    <>
      <path d="M24 5.5 39 10.8V23c0 9.3-6 15.8-15 19.5C15 38.8 9 32.3 9 23V10.8z" />
      <circle
        cx="24"
        cy="23"
        r="9.5"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <path
        d="M18.5 23.5l4 4 7.5-8.5"
        pathLength={1}
        className="ei-draw"
        style={wait(220)}
      />
    </>
  ),
  coins: (
    <>
      <path d="M8 26.5V35c0 2.8 6 5 13.5 5S35 37.8 35 35v-8.5M8 30.8c0 2.7 6 4.9 13.5 4.9S35 33.5 35 30.8" />
      <ellipse cx="21.5" cy="26.5" rx="13.5" ry="5" />
      <ellipse
        cx="26.5"
        cy="13"
        rx="13.5"
        ry="5"
        className="ei-drop fill-lime"
      />
    </>
  ),
  calendar: (
    <>
      <rect x="6.5" y="9.5" width="35" height="32" rx="3.5" />
      <path d="M6.5 18.5h35M15.5 5.5v7.5M32.5 5.5v7.5M14 25.5h4M14 33.5h4M23 33.5h3" />
      <rect
        x="26"
        y="23"
        width="9.5"
        height="9.5"
        rx="1.5"
        className="ei-pop fill-lime"
      />
    </>
  ),
  phone: (
    <>
      <circle
        cx="33"
        cy="15"
        r="4"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <path d="M41.5 33.8v5.4a3.6 3.6 0 0 1-3.9 3.6 35.6 35.6 0 0 1-15.5-5.5 35 35 0 0 1-10.8-10.8A35.6 35.6 0 0 1 5.8 10.9 3.6 3.6 0 0 1 9.4 7h5.4a3.6 3.6 0 0 1 3.6 3.1c.2 1.7.7 3.4 1.3 5a3.6 3.6 0 0 1-.8 3.8l-2.3 2.3a28.7 28.7 0 0 0 10.8 10.8l2.3-2.3a3.6 3.6 0 0 1 3.8-.8c1.6.6 3.3 1.1 5 1.3a3.6 3.6 0 0 1 3 3.6z" />
      <path
        d="M29.5 5.5A13 13 0 0 1 42.5 18.5"
        pathLength={1}
        className="ei-draw"
        style={wait(150)}
      />
    </>
  ),
  place: (
    <>
      <path d="M14 38.5c-4 .6-6.5 1.5-6.5 2.5 0 1.7 7.4 2.5 16.5 2.5S40.5 42.7 40.5 41c0-1-2.5-1.9-6.5-2.5" />
      <g className="ei-drop">
        <path d="M24 38.5C16 30.5 11 24.5 11 17.5a13 13 0 0 1 26 0c0 7-5 13-13 21z" />
        <circle cx="24" cy="17.5" r="5" className="fill-lime" />
      </g>
    </>
  ),
  team: (
    <>
      <circle cx="17.5" cy="15.5" r="7" />
      <path d="M4.5 40.5c0-8.5 5.2-13.5 13-13.5s13 5 13 13.5" />
      <g className="ei-join">
        <circle cx="33.5" cy="17.5" r="5.5" className="fill-lime" />
        <path d="M34 28.2c5.8.3 9.5 4.7 9.5 11.3" />
      </g>
    </>
  ),
  plan: (
    <>
      <path d="M6.5 9.5h35v29h-35z" />
      <path d="M13 28.5 24 17l11 11.5M16.5 25v8h15v-8" />
      <path
        d="M24 17l11 11.5h-7.5L20.7 20.4z"
        className="ei-pop fill-lime"
        style={wait(150)}
      />
    </>
  ),
  drop: (
    <>
      <path
        d="M12.9 24.5c-.3 1-.4 2-.4 3a11.5 11.5 0 0 0 23 0c0-1-.1-2-.4-3z"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <path d="M24 6c6.5 8 11.5 14.5 11.5 21.5a11.5 11.5 0 0 1-23 0C12.5 20.5 17.5 14 24 6z" />
    </>
  ),
  scan: (
    <>
      <circle
        cx="21"
        cy="21"
        r="7.5"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <circle cx="21" cy="21" r="14" />
      <path d="M31.2 31.2 42 42" pathLength={1} className="ei-draw" />
    </>
  ),
  key: (
    <>
      <circle cx="15.5" cy="32.5" r="9.5" />
      <circle
        cx="15.5"
        cy="32.5"
        r="4"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <path d="M22.3 25.7 40.5 7.5" pathLength={1} className="ei-draw" />
      <path d="m34.5 13.5 6 6M28.5 19.500l4 4" />
    </>
  ),
  helmet: (
    <>
      <path d="M5.5 32.500h37v5h-37z" className="ei-pop fill-lime" />
      <path d="M9 32.500a15 15 0 0 1 10.5-14.300M39 32.500a15 15 0 0 0-10.5-14.3" />
      <path d="M19.5 25V13a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v12" />
    </>
  ),
  scaffold: (
    <>
      <path
        d="M6 17h36v4H6zM6 30h36v4H6z"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <path d="M10 42V7M38 42V7M24 42V7M6 17h36v4H6zM6 30h36v4H6z" />
      <path
        d="m10 30 14-9M24 30l14-9"
        pathLength={1}
        className="ei-draw"
        style={wait(150)}
      />
    </>
  ),
  rain: (
    <>
      <circle
        cx="33"
        cy="13.5"
        r="6.5"
        stroke="none"
        className="ei-light fill-lime"
      />
      <path d="M14.5 29.500a8.5 8.5 0 0 1-.4-17 11.5 11.5 0 0 1 21.7 3 7.1 7.1 0 0 1-1.3 14z" />
      {[
        ['M16 35v5', 0],
        ['M24 35v7', 120],
        ['M32 35v5', 240],
      ].map(([d, ms]) => (
        <path
          key={d}
          d={d as string}
          pathLength={1}
          className="ei-draw"
          style={wait(ms as number)}
        />
      ))}
    </>
  ),
  tiles: (
    <>
      <path d="M6 10h36M6 10v8a6 6 0 0 0 12 0v-8M18 18a6 6 0 0 0 12 0v-8M30 18a6 6 0 0 0 12 0v-8" />
      <path d="M12 24v5a6 6 0 0 0 12 0v-5" />
      <path d="M27 27v7a6 6 0 0 0 12 0v-7z" className="ei-settle fill-lime" />
    </>
  ),
  thermometer: (
    <>
      <circle
        cx="20"
        cy="34.5"
        r="5"
        stroke="none"
        className="ei-pop fill-lime"
      />
      <path d="M15.5 27.300V10.500a4.5 4.5 0 0 1 9 0v16.800a8.5 8.5 0 1 1-9 0z" />
      <path
        d="M20 34.500V17"
        pathLength={1}
        className="ei-draw"
        style={wait(150)}
      />
      <path d="M31 12h6M31 18h4M31 24h6" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type EnergyIconName = keyof typeof ICONS

let observer: IntersectionObserver | null = null

const play = (element: Element) => {
  element.removeAttribute('data-play')
  void element.getBoundingClientRect()
  element.setAttribute('data-play', '')
}

const createObserver = () => {
  const touch = window.matchMedia('(pointer: coarse)').matches
  return new IntersectionObserver(
    entries => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!touch) {
          if (!isIntersecting) continue
          observer?.unobserve(target)
          play(target)
        } else if (!isIntersecting) {
          target.removeAttribute('data-play')
        } else if (
          intersectionRatio >= 0.9 &&
          !target.hasAttribute('data-play')
        ) {
          play(target)
        }
      }
    },
    touch
      ? { rootMargin: '0px 0px -25% 0px', threshold: [0, 0.9] }
      : { threshold: 1 }
  )
}

const watch = (element: Element) => {
  observer ??= createObserver()
  observer.observe(element)
}

const REPEAT_MS = 6000

const EnergyIcon = ({
  name,
  size = 40,
  repeatDelay,
  className,
}: {
  name: EnergyIconName
  size?: number
  repeatDelay?: number
  className?: string
}) => {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const host = element.closest('a, button, [data-icon-host]')
    const replay = () => play(element)
    watch(element)
    host?.addEventListener('pointerenter', replay)
    return () => {
      observer?.unobserve(element)
      host?.removeEventListener('pointerenter', replay)
    }
  }, [])

  useEffect(() => {
    if (repeatDelay === undefined) return
    let timer = setTimeout(function repeat() {
      const element = ref.current
      if (element) {
        observer?.unobserve(element)
        element.removeAttribute('data-play')
        watch(element)
      }
      timer = setTimeout(repeat, REPEAT_MS)
    }, REPEAT_MS + repeatDelay)
    return () => clearTimeout(timer)
  }, [repeatDelay])

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={(1.75 * 48) / size}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('energy-icon shrink-0', className)}
    >
      {ICONS[name]}
    </svg>
  )
}

export default EnergyIcon
