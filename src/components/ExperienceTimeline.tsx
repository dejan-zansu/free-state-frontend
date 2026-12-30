'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import RevealText from '@/components/motion/RevealText'
import { prefersReducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const NODES = [
  { titleKey: 'node2008Title', bodyKey: 'node2008Body' },
  { titleKey: 'node2008_2024Title', bodyKey: 'node2008_2024Body' },
  { titleKey: 'node2024Title', bodyKey: 'node2024Body' },
  { titleKey: 'nodeTodayTitle', bodyKey: 'nodeTodayBody' },
] as const

export default function ExperienceTimeline() {
  const t = useTranslations('experienceTimeline')
  const list = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const media = gsap.matchMedia()
      media.add(
        { row: '(min-width: 768px)', column: '(max-width: 767px)' },
        ({ conditions }) => {
          const row = Boolean(conditions?.row)
          const nodes = gsap.utils.toArray<HTMLElement>('li')
          const setPending = (progress: number) => {
            const drawn =
              progress *
              (row ? list.current!.offsetWidth : list.current!.offsetHeight)
            nodes.forEach(node => {
              const start = row ? node.offsetLeft : node.offsetTop
              node.toggleAttribute(
                'data-pending',
                progress === 0 || drawn < start
              )
            })
          }
          setPending(0)
          gsap.fromTo(
            '[data-line]',
            { scaleX: row ? 0 : 1, scaleY: row ? 1 : 0 },
            {
              scaleX: 1,
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: list.current,
                start: row ? 'top 88%' : 'top 75%',
                end: row ? 'top 45%' : 'bottom 65%',
                scrub: 0.6,
              },
              onUpdate() {
                setPending(this.progress())
              },
            }
          )
          return () =>
            nodes.forEach(node => node.removeAttribute('data-pending'))
        }
      )
    },
    { scope: list }
  )

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1290px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-16 items-end mb-14 md:mb-20">
          <div className="flex flex-col gap-5">
            <RevealText
              as="h2"
              className="text-4xl md:text-6xl font-medium text-foreground tracking-tight"
            >
              {t('sectionHeading')}
            </RevealText>
            <Reveal
              as="p"
              delay={0.2}
              className="text-lg md:text-[22px] text-foreground/80 tracking-tight max-w-[480px]"
            >
              {t('subheading')}
            </Reveal>
          </div>
          <Reveal
            as="div"
            delay={0.1}
            className="relative h-[260px] sm:h-[360px] lg:h-[420px] rounded-[30px] overflow-hidden"
          >
            <Image
              src="/images/photography/installers-handing-module-on-roof-1196.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover object-[25%_center]"
            />
          </Reveal>
        </div>

        <ol
          ref={list}
          className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8"
        >
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px bg-foreground/15 md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto"
            aria-hidden
          />
          <div
            data-line
            className="absolute left-1.5 top-2 bottom-2 w-[3px] origin-top rounded-full bg-[linear-gradient(180deg,#036B53_60%,var(--color-solar)_100%)] md:bottom-auto md:left-0 md:right-0 md:top-1.5 md:h-[3px] md:w-auto md:origin-left md:bg-[linear-gradient(90deg,#036B53_60%,var(--color-solar)_100%)]"
            aria-hidden
          />
          {NODES.map((n, index) => {
            const isToday = index === NODES.length - 1
            return (
              <li
                key={n.titleKey}
                className="group relative pl-10 md:pl-0 md:pt-12"
              >
                <span
                  className="absolute left-0 top-1.5 md:top-0 flex size-[15px]"
                  aria-hidden
                >
                  {isToday && (
                    <span className="absolute inset-0 rounded-full bg-solar opacity-60 animate-ping motion-reduce:hidden group-data-pending:hidden" />
                  )}
                  <span
                    className={cn(
                      'relative size-[15px] rounded-full border-2 transition-colors duration-500 group-data-pending:border-foreground/30 group-data-pending:bg-background',
                      isToday
                        ? 'bg-solar border-solar'
                        : 'bg-[#036B53] border-[#036B53]'
                    )}
                  />
                </span>
                <div className="transition-[opacity,translate] duration-700 ease-out group-data-pending:translate-y-3 group-data-pending:opacity-30">
                  <h3 className="text-3xl md:text-[34px] font-medium text-foreground tracking-tight mb-3">
                    {t(n.titleKey)}
                  </h3>
                  <p className="text-base md:text-lg text-foreground/75 tracking-tight">
                    {t(n.bodyKey)}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
