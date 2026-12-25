import { Mail, Phone } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

const MEMBERS = [
  {
    key: 'ivan',
    image: '/images/team-ivan-320385.png',
    email: 'ivan.m@freestate.ch',
    phone: '+41 76 364 77 75',
  },
  {
    key: 'peter',
    image: '/images/team-peter-700a37.png',
    email: 'peter.aragai@freestate.ch',
    phone: '+41 78 608 88 50',
  },
  {
    key: 'dragica',
    image: '/images/team-dragica-241d4e.png',
    email: 'dragica.miric@freestate.ch',
    phone: '+41 76 815 77 75',
  },
  {
    key: 'dejan',
    image: '/images/team-dejan-4f0bcf.png',
    email: 'dejan.djokic@freestate.ch',
    phone: '+41 79 323 16 14',
  },
  {
    key: 'milos',
    image: '/images/team-milos-18abb7.png',
    email: 'milos.z@freestate.ch',
    phone: '+381 66 951 25 41',
  },
] as const

const TeamGrid = () => {
  const t = useTranslations('team.grid')

  return (
    <section className="relative w-full overflow-hidden pt-16 md:pt-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-[160px]">
        <div className="flex flex-col items-center text-center mb-10 lg:mb-16">
          <h2 className="text-foreground text-3xl sm:text-4xl lg:text-[45px] font-medium text-center">
            {t('title')}
          </h2>

          <p className="mt-5 text-foreground text-lg lg:text-[22px] tracking-[-0.02em] max-w-[562px]">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 w-full gap-px bg-[#F2F4E8]">
        {MEMBERS.map(member => {
          const name = t(`${member.key}.name`)
          const contacts = [
            {
              href: `tel:${member.phone.replace(/\s/g, '')}`,
              label: t('call', { name }),
              text: member.phone,
              Icon: Phone,
            },
            {
              href: `mailto:${member.email}`,
              label: t('mail', { name }),
              text: member.email,
              Icon: Mail,
            },
          ]
          return (
            <li
              key={member.key}
              className="flex flex-col max-sm:last:col-span-2 bg-[linear-gradient(90deg,#F2F4E8_44%,#D6E2DF_100%)]"
            >
              <div className="flex min-h-32 flex-col items-center gap-2 px-3 pt-6 text-center">
                <h3 className="text-foreground text-lg font-semibold tracking-tight">
                  {name}
                </h3>
                <p className="text-foreground/80 text-base tracking-[-0.02em]">
                  {t(`${member.key}.role`)}
                </p>
              </div>
              <div className="relative self-center w-full max-sm:w-[50vw] h-[260px] sm:h-[400px] xl:h-[440px]">
                <Image
                  src={member.image}
                  alt={name}
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex justify-center gap-3 bg-[#FDFFF5] px-3 py-5 sm:flex-col sm:items-center sm:gap-1">
                {contacts.map(({ href, label, text, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    aria-label={label}
                    className="inline-flex size-12 items-center justify-center gap-2.5 rounded-full bg-solar text-foreground sm:size-auto sm:min-h-9 sm:bg-transparent sm:hover:underline sm:hover:underline-offset-4"
                  >
                    <Icon
                      className="size-5 sm:size-4"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span className="hidden text-base tracking-[-0.02em] whitespace-nowrap sm:inline">
                      {text}
                    </span>
                  </a>
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default TeamGrid
