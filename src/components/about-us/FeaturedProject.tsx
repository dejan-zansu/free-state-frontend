import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import {
  formatSwissNumber,
  pickReferenceTranslation,
} from '@/components/references/reference-utils'
import { LinkButton } from '@/components/ui/link-button'
import { referenceService } from '@/services/reference.service'

const PROJECT_SLUG = 'bowling-five-thayngen'
const PROJECT_PHOTO =
  '/images/photography/commercial-flat-roof-pv-array-forest-hill-0771.webp'

const FeaturedProject = async () => {
  const t = await getTranslations('aboutUs.project')
  const tReference = await getTranslations('referencePage')

  const project = await referenceService
    .getBySlug(PROJECT_SLUG)
    .catch(() => null)
  const translation = project && pickReferenceTranslation(project, 'de')
  if (!project || !translation) return null

  const stats = [
    {
      value: project.installedKwp,
      unit: 'kWp',
      label: tReference('stats.installedPower'),
    },
    {
      value: project.batteryKwh,
      unit: 'kWh',
      label: tReference('stats.battery'),
    },
    {
      value: project.annualYieldKwh,
      unit: 'kWh',
      label: tReference('stats.annualYield'),
    },
  ].filter(stat => stat.value !== null)

  return (
    <section className="relative w-full bg-[#FDFFF5] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[106px] grid lg:grid-cols-[1.35fr_1fr] gap-x-16 gap-y-10 items-center">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[30px]">
          <Image
            src={PROJECT_PHOTO}
            alt={translation.title}
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>
          <p className="mt-5 text-foreground/80 text-lg lg:text-[22px] tracking-[-0.02em]">
            {translation.title}
          </p>

          <dl className="mt-8 border-t border-foreground/20">
            {project.location && (
              <div className="flex items-baseline justify-between gap-6 border-b border-foreground/20 py-4">
                <dt className="text-foreground/80 text-base">
                  {tReference('meta.location')}
                </dt>
                <dd className="text-foreground text-[22px] font-bold whitespace-nowrap">
                  {project.location}
                </dd>
              </div>
            )}
            {stats.map(stat => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-6 border-b border-foreground/20 py-4"
              >
                <dt className="text-foreground/80 text-base">{stat.label}</dt>
                <dd className="text-foreground text-[22px] font-bold whitespace-nowrap">
                  {formatSwissNumber(stat.value!)} {stat.unit}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <LinkButton href={`/portfolio/${project.slug}`} variant="primary">
              {t('view')}
            </LinkButton>
            <LinkButton href="/portfolio" variant="outline-primary">
              {t('all')}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProject
