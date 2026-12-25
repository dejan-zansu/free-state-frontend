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

const TeamHero = () => {
  const t = useTranslations('team')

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

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 pb-14 md:grid-cols-3 md:gap-x-6 lg:mt-14 lg:pb-16 xl:grid-cols-5 xl:gap-x-5">
          {MEMBERS.map(member => {
            const name = t(`grid.${member.key}.name`)
            const contacts = [
              {
                href: `tel:${member.phone.replace(/\s/g, '')}`,
                label: t('grid.call', { name }),
                text: member.phone,
                Icon: Phone,
              },
              {
                href: `mailto:${member.email}`,
                label: t('grid.mail', { name }),
                text: member.email,
                Icon: Mail,
              },
            ]
            return (
              <li
                key={member.key}
                className="group flex flex-col items-center text-center max-md:last:col-span-2 max-md:last:mx-auto max-md:last:w-[calc(50%-0.5rem)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#DCE6E1_0%,#C3D5CD_100%)]">
                  <Image
                    src={member.image}
                    alt={name}
                    fill
                    priority
                    sizes="(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 46vw"
                    className="origin-bottom object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.04] motion-reduce:transform-none"
                  />
                </div>
                <h2 className="mt-5 text-lg font-semibold tracking-tight">
                  {name}
                </h2>
                <p className="mt-1.5 px-2 text-base tracking-[-0.02em] text-foreground/80 md:min-h-[4.5rem]">
                  {t(`grid.${member.key}.role`)}
                </p>
                <div className="mt-4 flex justify-center gap-3 sm:flex-col sm:items-center sm:gap-1">
                  {contacts.map(({ href, label, text, Icon }) => (
                    <a
                      key={href}
                      href={href}
                      aria-label={label}
                      className="inline-flex size-12 items-center justify-center gap-2 rounded-full bg-solar sm:size-auto sm:min-h-9 sm:bg-transparent sm:hover:underline sm:hover:underline-offset-4"
                    >
                      <Icon
                        className="size-5 sm:size-4"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      <span className="hidden text-base tracking-[-0.03em] whitespace-nowrap sm:inline">
                        {text}
                      </span>
                    </a>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default TeamHero
