'use client'

import Image from 'next/image'
import { useRef } from 'react'

import { cn } from '@/lib/utils'

import { RoofPanel, RoofPicture, RoofSearch } from './RoofParts'
import type { RoofFinderKind } from './types'
import { useRoofFinder } from './useRoofFinder'

interface RoofFinderProps {
  title: string
  description: string
  image: string
  imageClassName?: string
  kind?: RoofFinderKind
}

const RoofFinder = ({
  title,
  description,
  image,
  imageClassName = 'object-center',
  kind = 'home',
}: RoofFinderProps) => {
  const pictureRef = useRef<HTMLDivElement>(null)
  const finder = useRoofFinder(kind, pictureRef)

  return (
    <section className="relative z-20 rounded-b-[40px] bg-[#F2F4E8] pt-32 text-foreground lg:pt-[140px]">
      <div className="mx-auto max-w-[1440px] px-4 pb-10 sm:px-6 lg:px-[106px] lg:pb-14">
        <div className="flex flex-col items-center text-center">
          <h1 className="max-w-[1000px] text-4xl font-medium text-balance sm:text-5xl md:text-6xl lg:text-[70px]">
            {title}
          </h1>
          <p className="mt-5 max-w-[720px] text-lg tracking-[-0.02em] text-foreground/80 lg:text-[22px]">
            {description}
          </p>
        </div>

        <RoofSearch
          finder={finder}
          className="mx-auto mt-8 max-w-[640px] [&>p]:text-center"
        />

        <div
          ref={pictureRef}
          className="relative mt-10 overflow-hidden rounded-[20px] bg-[#062E25] lg:mt-12 lg:aspect-[2.4/1]"
        >
          <div
            className={cn(
              'relative aspect-[4/3] sm:aspect-[2/1] lg:absolute lg:inset-0 lg:aspect-auto',
              finder.picked && 'lg:left-[360px]'
            )}
          >
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1440px) 1228px, 100vw"
              className={cn('object-cover', imageClassName)}
            />
            <RoofPicture finder={finder} />
          </div>
          <RoofPanel
            finder={finder}
            className="p-6 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[360px] lg:justify-center lg:p-8"
          />
        </div>
      </div>
    </section>
  )
}

export default RoofFinder
