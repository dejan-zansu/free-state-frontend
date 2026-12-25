import { useTranslations } from 'next-intl'
import Image from 'next/image'
import EnergyIcon from '@/components/icons/EnergyIcon'
import PersonContacts from '@/components/team/PersonContacts'
import { TEAM_MEMBERS } from '@/components/team/members'
import { LinkButton } from '@/components/ui/link-button'
import { COMPANY_CALENDLY_URL } from '@/lib/company-contact'

const ADVISORS = TEAM_MEMBERS.filter(
  member => member.key === 'ivan' || member.key === 'peter'
)

const ContactHero = () => {
  const t = useTranslations('contactPage')
  const tTeam = useTranslations('team.grid')

  return (
    <section className="relative z-20 overflow-hidden rounded-b-[40px] bg-[#F2F4E8] pt-32 lg:pt-[140px] text-foreground">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[106px]">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-medium">
            {t('hero.title')}
          </h1>
          <p className="mt-5 max-w-[640px] text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
            {t('hero.description')}
          </p>
        </div>

        <ul className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-x-5">
          {ADVISORS.map(advisor => {
            const name = tTeam(`${advisor.key}.name`)
            return (
              <li
                key={advisor.key}
                className="group flex items-center gap-5 sm:gap-8"
              >
                <div className="relative aspect-[4/5] w-[44%] max-w-[250px] shrink-0 overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)]">
                  <Image
                    src={advisor.image}
                    alt={name}
                    fill
                    priority
                    sizes="(min-width: 640px) 250px, 44vw"
                    className="origin-bottom object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.04] motion-reduce:transform-none"
                  />
                </div>
                <div>
                  <h2 className="text-[22px] lg:text-[28px] font-medium tracking-tight">
                    {name}
                  </h2>
                  <p className="mt-1.5 text-base tracking-[-0.02em] text-foreground/80">
                    {tTeam(`${advisor.key}.role`)}
                  </p>
                  <PersonContacts
                    name={name}
                    phone={advisor.phone}
                    email={advisor.email}
                    className="mt-5 sm:items-start"
                  />
                </div>
              </li>
            )
          })}
        </ul>

        <div
          data-icon-host
          className="mt-12 flex flex-col items-start gap-6 border-t border-foreground/20 py-10 md:flex-row md:items-center lg:mt-14"
        >
          <EnergyIcon name="calendar" size={72} className="shrink-0" />
          <div className="md:mr-auto">
            <h2 className="text-[22px] font-bold">{t('booking.title')}</h2>
            <p className="mt-1.5 text-base tracking-[-0.02em] text-foreground/80">
              {t('booking.description')}
            </p>
          </div>
          <LinkButton
            href={COMPANY_CALENDLY_URL}
            variant="primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('booking.cta')}
          </LinkButton>
        </div>
      </div>
    </section>
  )
}

export default ContactHero
