'use client'

import { ArrowRight, Plus, Search } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useId, useState, type ComponentProps } from 'react'
import EnergyIcon, { type EnergyIconName } from '@/components/icons/EnergyIcon'
import { Input } from '@/components/ui/input'
import { Link } from '@/i18n/navigation'

export type FaqTopic = {
  key: string
  icon: EnergyIconName
  title: string
  link: { label: string; href: string }
  items: { question: string; answer: string }[]
}

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const FaqExplorer = ({ topics }: { topics: FaqTopic[] }) => {
  const t = useTranslations('faqPage.search')
  const id = useId()
  const [query, setQuery] = useState('')

  const words = plain(query).split(/\s+/).filter(Boolean)
  const isSearching = words.length > 0
  const visible = topics
    .map(topic => ({
      ...topic,
      items: topic.items.filter(({ question, answer }) => {
        const text = plain(`${question} ${answer}`)
        return words.every(word => text.includes(word))
      }),
    }))
    .filter(topic => topic.items.length > 0)
  const count = visible.reduce((sum, topic) => sum + topic.items.length, 0)

  return (
    <section className="bg-[#FDFFF5] py-16 text-foreground md:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-12 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-[106px]">
        <div className="self-start lg:sticky lg:top-28">
          <label htmlFor={`${id}-search`} className="text-base">
            {t('label')}
          </label>
          <div className="relative mt-1.5">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-foreground/60"
              aria-hidden
            />
            <Input
              id={`${id}-search`}
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder={t('placeholder')}
              className="h-12 rounded-xl border-foreground/20 bg-white pl-12 text-base shadow-none focus-visible:border-foreground md:text-base dark:bg-white"
            />
          </div>
          <p
            className="mt-3 min-h-6 text-base text-foreground/80"
            aria-live="polite"
          >
            {isSearching && t('count', { count })}
          </p>

          <nav aria-label={t('topics')} className="mt-6 hidden lg:block">
            <ul className="border-t border-foreground/20">
              {visible.map(({ key, title }) => (
                <li key={key} className="border-b border-foreground/20">
                  <a
                    href={`#${key}`}
                    className="block py-3.5 text-lg tracking-[-0.02em] underline-offset-4 hover:underline focus-visible:underline"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="min-w-0 space-y-20">
          {count === 0 && (
            <p className="text-lg tracking-[-0.02em]">{t('empty')}</p>
          )}
          {visible.map(({ key, icon, title, link, items }) => (
            <section key={key} id={key} className="scroll-mt-28">
              <div data-icon-host className="flex items-center gap-4 sm:gap-5">
                <EnergyIcon name={icon} size={64} />
                <h2 className="min-w-0 text-[26px] wrap-break-word max-[359px]:hyphens-auto sm:text-3xl lg:text-[40px] font-medium text-balance">
                  {title}
                </h2>
              </div>
              <div className="mt-8 border-t border-foreground/20">
                {items.map(({ question, answer }) => (
                  <details
                    key={`${question}-${isSearching}`}
                    open={isSearching || undefined}
                    className="group border-b border-foreground/20"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 underline-offset-4 hover:underline focus-visible:underline [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lg lg:text-xl font-medium tracking-[-0.02em]">
                        {question}
                      </h3>
                      <Plus
                        className="mt-0.5 size-6 shrink-0 text-[#036B53] transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </summary>
                    <p className="max-w-[720px] pb-6 text-lg tracking-[-0.02em] text-foreground/80">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
              <Link
                href={link.href as ComponentProps<typeof Link>['href']}
                className="group mt-6 inline-flex items-center gap-2 text-base font-medium underline-offset-4 hover:underline focus-visible:underline"
              >
                {link.label}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden
                />
              </Link>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FaqExplorer
