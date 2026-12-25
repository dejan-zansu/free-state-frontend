import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { generateSEOMetadata } from '@/lib/seo/metadata'
import type { SiteLocale } from '@/lib/seo/site-config'
import { Phone } from 'lucide-react'
import AdvisorSection from '@/components/page/AdvisorSection'
import IconSection from '@/components/page/IconSection'
import LightHero from '@/components/page/LightHero'
import PageSection from '@/components/page/PageSection'
import { LinkButton } from '@/components/ui/link-button'
import {
  COMPANY_MAIN_PHONE_DISPLAY,
  COMPANY_MAIN_PHONE_TEL_HREF,
} from '@/lib/company-contact'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo' })
  return generateSEOMetadata({
    locale: locale as SiteLocale,
    pathname: '/heat-pumps/service',
    title: t('heatPumpsService.title') || '',
    description: t('heatPumpsService.description') || '',
  })
}

const HeatPumpsServicePage = async () => {
  const t = await getTranslations('heatPumpsService')

  return (
    <>
      <LightHero title={t('hero.title')} description={t('hero.description')}>
        <LinkButton
          href={COMPANY_MAIN_PHONE_TEL_HREF}
          icon={<Phone className="size-4 text-white" aria-hidden />}
        >
          {COMPANY_MAIN_PHONE_DISPLAY}
        </LinkButton>
        <LinkButton
          href={{ pathname: '/contact', hash: 'formular' }}
          variant="outline-primary"
        >
          {t('hero.write')}
        </LinkButton>
      </LightHero>
      <PageSection title={t('symptoms.title')}>
        <div className="grid gap-x-20 gap-y-12 md:grid-cols-2">
          {(['heatPump', 'water'] as const).map(group => (
            <div key={group}>
              <h3 className="text-[22px] font-bold">
                {t(`symptoms.${group}.title`)}
              </h3>
              <ul className="mt-5 border-t border-foreground/20">
                {(t.raw(`symptoms.${group}.items`) as string[]).map(item => (
                  <li
                    key={item}
                    className="border-b border-foreground/20 py-4 text-lg tracking-[-0.02em]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>
      <IconSection
        namespace="heatPumpsService.prepare"
        icons={{ model: 'heatPump', code: 'plan', when: 'calendar' }}
        tone="sage"
      />
      <AdvisorSection namespace="heatPumpsService" />
    </>
  )
}

export default HeatPumpsServicePage
