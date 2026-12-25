import EnergyIcon from '@/components/icons/EnergyIcon'
import { LinkButton } from '@/components/ui/link-button'
import { COMPANY_LOCATIONS } from '@/lib/company-contact'
import { useTranslations } from 'next-intl'

const LocationsCTA = () => {
  const t = useTranslations('aboutUs.locations')

  return (
    <section
      className="relative w-full overflow-hidden py-16 md:py-24"
      style={{
        background:
          'linear-gradient(146deg, rgba(6, 46, 37, 1) 0%, rgba(9, 63, 53, 1) 49%, rgba(21, 139, 126, 1) 100%)',
      }}
    >
      <div className="absolute top-[-224px] right-[0px] w-[374px] h-[374px] rounded-full bg-solar blur-[490px]" />
      <div className="absolute top-[-256px] right-[0px] w-[291px] h-[291px] rounded-full bg-solar blur-[170px]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[106px] flex flex-col items-center text-center">
        <h2 className="text-white text-3xl sm:text-4xl lg:text-[45px] font-medium">
          {t('title')}
        </h2>

        <p className="mt-5 text-white/85 text-lg lg:text-[22px] font-light max-w-[640px]">
          {t('subtitle')}
        </p>

        <ul className="mt-12 lg:mt-16 grid w-full max-w-[1040px] gap-y-10 md:grid-cols-3">
          {COMPANY_LOCATIONS.map(location => {
            const [street, town] = location.address.split(', ')
            return (
              <li
                key={location.key}
                data-icon-host
                className="flex flex-col items-center text-white md:not-first:border-l md:border-white/25"
              >
                <EnergyIcon name="place" size={56} />
                <h3 className="mt-5 text-[22px] font-bold">{location.city}</h3>
                <p className="mt-2 text-base text-white/85">
                  {street}
                  <br />
                  {town}
                </p>
              </li>
            )
          })}
        </ul>

        <div className="mt-12 lg:mt-16">
          <LinkButton href="/contact" variant="primary">
            {t('ctaContact')}
          </LinkButton>
        </div>
      </div>
    </section>
  )
}

export default LocationsCTA
