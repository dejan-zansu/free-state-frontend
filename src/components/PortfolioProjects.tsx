import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import type { ComponentProps } from 'react'
import PageSection from '@/components/page/PageSection'
import RangeBars from '@/components/page/RangeBars'
import {
  formatSwissNumber,
  pickReferenceTranslation,
} from '@/components/references/reference-utils'
import { Link } from '@/i18n/navigation'
import { referenceService } from '@/services/reference.service'
import type { AdminReference } from '@/types/admin'

const OWN_COVERS: Record<string, string> = {
  'bowling-five-thayngen':
    '/images/photography/commercial-flat-roof-pv-array-forest-hill-0771.webp',
}

const MORE_PLANTS = [
  { key: 'stiftungWetterbaum', kwp: 134.06 },
  { key: 'diggelmannBau', kwp: 75.25 },
] as const

const PortfolioProjects = async () => {
  const t = await getTranslations('portfolioPage')
  const tCategories = await getTranslations('referencePage.categories')

  const references: AdminReference[] = await referenceService
    .listPublished()
    .then(result => result.data || [])
    .catch(() => [])

  const projects = references.flatMap(reference => {
    const translation = pickReferenceTranslation(reference, 'de')
    const image =
      OWN_COVERS[reference.slug] ||
      reference.coverImageUrl ||
      reference.images[0]?.url
    if (!translation || !image) return []
    const isMeasured = Boolean(reference.installedKwp && reference.moduleCount)
    return [
      {
        slug: reference.slug,
        title: translation.title.trim(),
        image,
        place: reference.location,
        kwp: isMeasured ? reference.installedKwp : null,
        facts: [
          reference.location ?? tCategories(reference.category),
          isMeasured && `${formatSwissNumber(reference.installedKwp!)} kWp`,
          isMeasured &&
            t('projects.modules', { count: reference.moduleCount! }),
          reference.batteryKwh &&
            t('projects.battery', {
              value: formatSwissNumber(reference.batteryKwh),
            }),
        ].filter(Boolean),
      },
    ]
  })

  const plants = [
    ...projects.map(({ title, place, kwp }) => ({
      label: place && !title.includes(place) ? `${title}, ${place}` : title,
      kwp,
    })),
    ...MORE_PLANTS.map(({ key, kwp }) => ({
      label: t(`projects.items.${key}.title`),
      kwp,
    })),
  ]
    .filter((plant): plant is { label: string; kwp: number } =>
      Boolean(plant.kwp)
    )
    .sort((a, b) => b.kwp - a.kwp)

  return (
    <>
      {projects.length > 0 && (
        <PageSection title={t('projects.title')}>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {projects.map(({ slug, title, image, facts }) => (
              <li key={slug}>
                <Link
                  href={
                    `/portfolio/${slug}` as ComponentProps<typeof Link>['href']
                  }
                  className="group flex h-full flex-col"
                >
                  <div className="relative mb-6 aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)]">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out-quint group-hover:scale-[1.04] motion-reduce:transform-none"
                    />
                  </div>
                  <h3 className="text-[22px] lg:text-[28px] font-medium tracking-tight text-balance">
                    {title}
                  </h3>
                  <p className="mt-2 mb-5 text-base lg:text-lg tracking-[-0.02em] text-foreground/80 tabular-nums">
                    {facts.join(', ')}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 text-base font-medium group-hover:underline group-hover:underline-offset-4">
                    {t('projects.viewProject')}
                    <span className="sr-only">: {title}</span>
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </PageSection>
      )}

      <PageSection
        title={t('sizes.title')}
        description={t('sizes.description')}
        tone="sage"
      >
        <div className="mx-auto max-w-[960px]">
          <RangeBars
            items={plants.map(({ label, kwp }) => ({
              label,
              value: `${formatSwissNumber(kwp)} kWp`,
              from: kwp,
              to: kwp,
            }))}
          />
        </div>
      </PageSection>
    </>
  )
}

export default PortfolioProjects
