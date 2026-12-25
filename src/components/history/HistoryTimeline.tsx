import { useTranslations } from 'next-intl'
import Image from 'next/image'
import PageSection from '@/components/page/PageSection'

const MILESTONES = [
  'office',
  'first',
  'storage',
  'shared',
  'prices',
  'founding',
  'today',
] as const

const HistoryTimeline = () => {
  const t = useTranslations('history.timeline')

  return (
    <PageSection title={t('title')}>
      <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative aspect-[4/3] self-start overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)] lg:sticky lg:top-28 lg:aspect-[3/4]">
          <Image
            src="/images/photography/mounting-rails-tiled-roof-village-view-0591.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <ol className="border-t border-foreground/20">
          {MILESTONES.map(key => (
            <li
              key={key}
              className="grid gap-x-10 gap-y-3 border-b border-foreground/20 py-8 sm:grid-cols-[130px_1fr] lg:py-10"
            >
              <p className="text-3xl lg:text-[40px] font-medium tracking-tight tabular-nums text-[#036B53]">
                {t(`items.${key}.year`)}
              </p>
              <div>
                <h3 className="text-[22px] font-bold text-balance">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 text-lg tracking-[-0.02em] text-foreground/80">
                  {t(`items.${key}.body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </PageSection>
  )
}

export default HistoryTimeline
