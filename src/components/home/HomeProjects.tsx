import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { Reveal, RevealStagger } from '@/components/motion/Reveal'
import RevealText from '@/components/motion/RevealText'
import { Badge } from '@/components/ui/badge'
import { LinkButton } from '@/components/ui/link-button'

const PROJECTS = [
  {
    key: 'bowlingFive',
    image: '/images/3.jpeg',
    kwp: '230',
    batteryKwh: 256,
  },
  {
    key: 'stiftungWetterbaum',
    image: '/images/2.jpeg',
    kwp: '134.06',
    modules: 292,
  },
  {
    key: 'diggelmannBau',
    image: '/images/1.jpeg',
    kwp: '75.25',
    modules: 164,
  },
]

const HomeProjects = async () => {
  const t = await getTranslations('home.projects')

  return (
    <section className="w-full bg-[linear-gradient(180deg,#F2F4E8_78%,#DCE9E6_100%)] px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-[1290px] flex-col items-center gap-12 md:gap-16">
        <div className="flex max-w-[620px] flex-col items-center gap-5 text-center">
          <Badge
            variant="outline"
            className="border-foreground/30 bg-white/20 text-base font-light text-foreground"
          >
            {t('eyebrow')}
          </Badge>
          <RevealText
            as="h2"
            className="text-3xl font-medium text-foreground md:text-[45px]"
          >
            {t('title')}
          </RevealText>
          <Reveal
            as="p"
            delay={0.2}
            className="text-lg tracking-tight text-foreground/80 md:text-[22px]"
          >
            {t('subtitle')}
          </Reveal>
        </div>

        <RevealStagger
          as="ul"
          className="grid w-full gap-x-8 gap-y-12 md:grid-cols-3"
        >
          {PROJECTS.map(({ key, image, kwp, modules, batteryKwh }) => (
            <li key={key} className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#DCE6E1]">
                <Image
                  src={image}
                  alt={`${t(`items.${key}.name`)}, ${t(`items.${key}.place`)}`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
                <p className="absolute bottom-4 left-4 rounded-full bg-solar px-4 py-1.5 text-lg font-medium text-solar-foreground tabular-nums">
                  {kwp} kWp
                </p>
              </div>
              <h3 className="mt-6 text-[22px] font-bold text-foreground">
                {t(`items.${key}.name`)}
              </h3>
              <p className="mt-1 text-base text-foreground/80">
                {t(`items.${key}.place`)},{' '}
                {batteryKwh
                  ? t('battery', { value: batteryKwh })
                  : t('modulesAndBattery', { count: modules! })}
              </p>
              <p className="mt-3 text-base tracking-tight text-foreground/80">
                {t(`items.${key}.body`)}
              </p>
            </li>
          ))}
        </RevealStagger>

        <LinkButton href="/portfolio" variant="outline-primary">
          {t('cta')}
        </LinkButton>
      </div>
    </section>
  )
}

export default HomeProjects
