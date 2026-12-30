'use client'

import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { RevealStagger } from '@/components/motion/Reveal'
import RevealText from '@/components/motion/RevealText'
import {
  RoofPanel,
  RoofPicture,
  RoofSearch,
} from '@/components/roof-finder/RoofParts'
import { useRoofFinder } from '@/components/roof-finder/useRoofFinder'
import { cn } from '@/lib/utils'

const Hero = () => {
  const t = useTranslations('home.hero')
  const pictureRef = useRef<HTMLDivElement>(null)
  const finder = useRoofFinder('home', pictureRef)
  const [opened, setOpened] = useState(false)
  if (finder.picked && !opened) setOpened(true)

  return (
    <section className="relative z-20 flex min-h-svh flex-col rounded-b-[40px] bg-[#062E25] md:min-h-[690px] md:justify-center lg:min-h-[736px]">
      <div className="absolute inset-0 overflow-hidden rounded-b-[40px]">
        <div
          ref={pictureRef}
          className={cn(
            'absolute inset-0',
            opened && 'max-lg:bottom-auto max-lg:h-[46svh] lg:left-[500px]'
          )}
        >
          <video
            className="absolute inset-0 size-full object-cover"
            src="https://pub-4c6192458b6640b4882edb8106c3751f.r2.dev/videos/Landing-Safhauzen-Final.mp4"
            poster="/images/hero-fallback.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
          <div
            className={cn(
              'absolute inset-0 bg-[linear-gradient(180deg,rgba(6,46,37,0.5)_0%,rgba(6,46,37,0.3)_30%,rgba(6,46,37,0.45)_65%,rgba(6,46,37,0.75)_100%)] md:bg-[radial-gradient(60%_60%_at_50%_52%,rgba(6,46,37,0.55)_0%,rgba(6,46,37,0.25)_100%)]'
            )}
          />
          <RoofPicture finder={finder} />
          {opened && (
            <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(6,46,37,0.7)_0%,transparent_100%)]" />
          )}
        </div>
      </div>

      <div
        className={cn(
          'relative z-10 w-full px-5 pb-12 sm:px-6 md:pb-10',
          opened
            ? 'pt-[calc(46svh+28px)] lg:w-[500px] lg:pt-28 lg:pr-10 lg:pl-12'
            : 'mx-auto max-w-360 pt-28 max-md:flex max-md:flex-1 max-md:flex-col max-md:justify-center md:pt-[120px]'
        )}
      >
        <div
          className={cn(
            opened
              ? 'sr-only'
              : 'flex flex-col items-start text-left md:items-center md:text-center'
          )}
        >
          <RevealText
            as="h1"
            on="load"
            delay={0.15}
            className="mb-5 max-w-[900px] text-4xl font-bold text-white max-md:text-balance md:mb-4 md:px-2 md:text-5xl md:font-medium md:whitespace-pre-line lg:text-6xl xl:text-7xl"
          >
            {t('title')}
          </RevealText>
          <RevealStagger on="load" delay={0.55}>
            <p className="mb-8 text-lg text-white/85 md:mb-10 md:max-w-[750px] md:px-2 md:text-xl md:font-medium md:whitespace-pre-line">
              {t('subtitle')}
            </p>
          </RevealStagger>
        </div>

        <RoofSearch
          finder={finder}
          label={t('addressLabel')}
          onDark
          className={cn(
            'w-full text-white',
            opened
              ? '[&_button>span]:hidden'
              : 'mx-auto max-w-[640px] md:[&>p]:text-center'
          )}
        />
        <RoofPanel finder={finder} className="mt-8" />
      </div>
    </section>
  )
}

export default Hero
