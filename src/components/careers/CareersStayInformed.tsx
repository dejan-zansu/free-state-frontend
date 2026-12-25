import { useTranslations } from 'next-intl'

import { CareerSubscriptionForm } from './CareerSubscriptionForm'

const CareersStayInformed = () => {
  const t = useTranslations('careersPage.stayInformed')

  return (
    <section className="bg-[#FDFFF5] py-16 text-foreground md:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-[106px]">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>
          <p className="mt-5 text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
            {t('description')}
          </p>
        </div>
        <CareerSubscriptionForm className="self-start rounded-[24px] bg-[#F2F4E8] p-5 sm:p-8 md:p-10" />
      </div>
    </section>
  )
}

export default CareersStayInformed
