import EnergyIcon from '@/components/icons/EnergyIcon'
import PageSection from '@/components/page/PageSection'
import { LinkButton } from '@/components/ui/link-button'
import { COMPANY_LOCATIONS } from '@/lib/company-contact'
import { useTranslations } from 'next-intl'

const LocationsCTA = () => {
  const t = useTranslations('aboutUs.locations')

  return (
    <PageSection title={t('title')} description={t('subtitle')}>
      <ul className="mx-auto grid max-w-[1040px] gap-y-10 md:grid-cols-3">
        {COMPANY_LOCATIONS.map(location => {
          const [street, town] = location.address.split(', ')
          return (
            <li
              key={location.key}
              data-icon-host
              className="flex flex-col items-center text-center md:not-first:border-l md:border-foreground/20"
            >
              <EnergyIcon name="place" size={72} />
              <h3 className="mt-5 text-[22px] font-bold">{location.city}</h3>
              <p className="mt-2 text-lg tracking-[-0.02em] text-foreground/80">
                {street}
                <br />
                {town}
              </p>
            </li>
          )
        })}
      </ul>

      <div className="mt-12 flex justify-center lg:mt-16">
        <LinkButton href="/contact">{t('ctaContact')}</LinkButton>
      </div>
    </PageSection>
  )
}

export default LocationsCTA
