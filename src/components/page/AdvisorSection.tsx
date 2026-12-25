import Image from 'next/image'
import { useTranslations } from 'next-intl'
import PersonContacts from '@/components/team/PersonContacts'
import { TEAM_MEMBERS } from '@/components/team/members'
import { LinkButton } from '@/components/ui/link-button'

interface AdvisorSectionProps {
  namespace: string
  advisor?: 'ivan' | 'peter'
}

const AdvisorSection = ({
  namespace,
  advisor = 'peter',
}: AdvisorSectionProps) => {
  const t = useTranslations(`${namespace}.advisor`)
  const tKit = useTranslations('pageKit.advisor')
  const tTeam = useTranslations('team.grid')
  const member = TEAM_MEMBERS.find(({ key }) => key === advisor)!
  const name = tTeam(`${member.key}.name`)

  return (
    <section className="relative w-full bg-[#F2F4E8] py-16 md:py-24 text-foreground">
      <div className="mx-auto grid max-w-[1440px] items-center gap-x-20 gap-y-12 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-[106px]">
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>
          <p className="mt-6 max-w-[600px] text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
            {t('description')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton
              href={{ pathname: '/contact', hash: 'formular' }}
              variant="primary"
            >
              {tKit('write')}
            </LinkButton>
          </div>
        </div>

        <div className="flex items-center gap-5 sm:gap-8">
          <div className="relative aspect-[4/5] w-[44%] max-w-[250px] shrink-0 overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)] sm:w-[250px]">
            <Image
              src={member.image}
              alt={name}
              fill
              sizes="(min-width: 640px) 250px, 44vw"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="text-[22px] lg:text-[28px] font-medium tracking-tight">
              {name}
            </p>
            <p className="mt-1.5 text-base tracking-[-0.02em] text-foreground/80">
              {tTeam(`${member.key}.role`)}
            </p>
            <PersonContacts
              name={name}
              phone={member.phone}
              email={member.email}
              className="mt-5 sm:items-start"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdvisorSection
