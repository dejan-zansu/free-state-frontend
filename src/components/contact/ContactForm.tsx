'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useId, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { Link } from '@/i18n/navigation'
import { getAttribution } from '@/lib/analytics/funnel-events'
import { trackLead } from '@/lib/analytics/track-lead'
import {
  COMPANY_MAIN_EMAIL,
  COMPANY_MAIN_MAILTO_HREF,
  COMPANY_MAIN_PHONE_DISPLAY,
  COMPANY_MAIN_PHONE_TEL_HREF,
} from '@/lib/company-contact'
import { cn } from '@/lib/utils'

import { ArrowButton } from '@/components/ui/arrow-button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
const ENTITY_TYPES = ['private', 'company'] as const
const FIELD_LOOK =
  'mt-1.5 h-12 rounded-xl border-foreground/20 bg-white dark:bg-white px-4 text-base md:text-base shadow-none focus-visible:border-foreground'

type ContactFormData = {
  entityType: string
  firstName: string
  lastName: string
  email: string
  phone: string
  postalCode: string
  city: string
  message: string
  privacy: boolean
}

const FIELDS = [
  { name: 'firstName', autoComplete: 'given-name' },
  { name: 'lastName', autoComplete: 'family-name' },
  { name: 'email', autoComplete: 'email', type: 'email' },
  { name: 'phone', autoComplete: 'tel', type: 'tel' },
  { name: 'postalCode', autoComplete: 'postal-code', inputMode: 'numeric' },
  { name: 'city', autoComplete: 'address-level2' },
] as const

const ContactForm = () => {
  const t = useTranslations('contactPage.form')
  const locale = useLocale()
  const id = useId()
  const successRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: { entityType: 'private', message: '', privacy: false },
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading')
    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, attribution: getAttribution() }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(`HTTP ${response.status}`)
      trackLead({ form: 'contact', locale })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => {
    if (status !== 'success') return
    successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [status])

  return (
    <section
      id="formular"
      className="scroll-mt-20 bg-[#F2F4E8] py-16 text-foreground md:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-[106px]">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>
          <p className="mt-5 text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
            {t('aside')}
          </p>
          <a
            href={COMPANY_MAIN_PHONE_TEL_HREF}
            className="mt-8 block w-fit text-[26px] font-medium tracking-tight hover:underline hover:underline-offset-4 focus-visible:underline focus-visible:underline-offset-4"
          >
            {COMPANY_MAIN_PHONE_DISPLAY}
          </a>
          <p className="mt-1 text-base text-foreground/80">{t('hours')}</p>
          <a
            href={COMPANY_MAIN_MAILTO_HREF}
            className="mt-5 block w-fit text-lg tracking-tight underline-offset-4 hover:underline focus-visible:underline"
          >
            {COMPANY_MAIN_EMAIL}
          </a>
        </div>

        <div
          ref={successRef}
          className="scroll-mt-28 self-start rounded-[24px] bg-white p-5 sm:p-8 md:p-10"
          data-hj-suppress
          data-cs-mask
          data-offer-request-form
        >
          {status === 'success' ? (
            <div role="status">
              <h3 className="text-[22px] font-bold">{t('successTitle')}</h3>
              <p className="mt-3 text-base">{t('successMessage')}</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="grid gap-5 sm:grid-cols-2"
            >
              <fieldset className="sm:col-span-2">
                <legend className="text-base">{t('entityType.label')}</legend>
                <div className="mt-1.5 grid grid-cols-2 gap-3 sm:gap-5">
                  {ENTITY_TYPES.map(type => (
                    <label
                      key={type}
                      className="flex min-h-12 cursor-pointer items-center rounded-xl border border-foreground/20 px-4 text-base transition-colors hover:border-foreground/60 has-checked:border-foreground has-checked:bg-[#DCE9E6] has-checked:font-medium has-focus-visible:underline has-focus-visible:underline-offset-4"
                    >
                      <input
                        type="radio"
                        value={type}
                        className="sr-only"
                        {...register('entityType')}
                      />
                      {t(`entityType.${type}`)}
                    </label>
                  ))}
                </div>
              </fieldset>

              {FIELDS.map(({ name, ...field }) => (
                <div key={name}>
                  <label htmlFor={`${id}-${name}`} className="text-base">
                    {t(name)}
                  </label>
                  <Input
                    id={`${id}-${name}`}
                    {...field}
                    {...register(name, {
                      validate: value => !!value.trim() || t('errors.required'),
                      ...(name === 'email' && {
                        pattern: {
                          value: /^\s*\S+@\S+\.\S+\s*$/,
                          message: t('errors.email'),
                        },
                      }),
                      setValueAs: (value?: string) => value?.trim() ?? '',
                    })}
                    aria-invalid={!!errors[name]}
                    aria-describedby={
                      errors[name] ? `${id}-${name}-error` : undefined
                    }
                    className={cn(FIELD_LOOK, errors[name] && 'border-red-600')}
                  />
                  {errors[name] && (
                    <p
                      id={`${id}-${name}-error`}
                      role="alert"
                      className="mt-1.5 text-base text-red-600"
                    >
                      {errors[name].message}
                    </p>
                  )}
                </div>
              ))}

              <div className="sm:col-span-2">
                <label htmlFor={`${id}-message`} className="text-base">
                  {t('message')}
                </label>
                <Textarea
                  id={`${id}-message`}
                  {...register('message')}
                  className={cn(FIELD_LOOK, 'h-auto min-h-32 py-3')}
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-start gap-3">
                  <Controller
                    name="privacy"
                    control={control}
                    rules={{ required: t('errors.privacy') }}
                    render={({ field }) => (
                      <Checkbox
                        id={`${id}-privacy`}
                        ref={field.ref}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        aria-invalid={!!errors.privacy}
                        className="mt-0.5 size-5 border-foreground/40 bg-white dark:bg-white shadow-none focus-visible:border-foreground focus-visible:ring-0"
                      />
                    )}
                  />
                  <label htmlFor={`${id}-privacy`} className="text-base">
                    {t.rich('privacy', {
                      privacyLink: chunks => (
                        <Link
                          href="/privacy-policy"
                          target="_blank"
                          className="underline underline-offset-2"
                          onClick={event => event.stopPropagation()}
                        >
                          {chunks}
                        </Link>
                      ),
                    })}
                  </label>
                </div>
                {errors.privacy && (
                  <p role="alert" className="mt-1.5 text-base text-red-600">
                    {errors.privacy.message}
                  </p>
                )}
              </div>

              {status === 'error' && (
                <p
                  role="alert"
                  className="text-base text-red-600 sm:col-span-2"
                >
                  {t('errorMessage', { phone: COMPANY_MAIN_PHONE_DISPLAY })}
                </p>
              )}

              <ArrowButton
                type="submit"
                variant="primary"
                disabled={status === 'loading'}
                className="mt-2 w-fit sm:col-span-2"
              >
                {t('submit')}
              </ArrowButton>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default ContactForm
