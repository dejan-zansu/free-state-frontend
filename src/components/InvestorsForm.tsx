'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useId, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ArrowButton } from '@/components/ui/arrow-button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
const FIELD_LOOK =
  'mt-1.5 h-12 rounded-xl border-foreground/20 bg-white dark:bg-white px-4 text-base md:text-base shadow-none focus-visible:border-foreground'

type InvestorFormData = {
  entityType: string
  salutation: string
  firstName: string
  lastName: string
  address: string
  postalCode: string
  city: string
  email: string
  phone: string
  comment: string
  language: string
  consentPrivacy: boolean
}

const CHOICES = {
  entityType: [
    { value: 'private', label: 'typePrivate' },
    { value: 'company', label: 'typeCompany' },
  ],
  salutation: [
    { value: 'mr', label: 'salutationMr' },
    { value: 'mrs', label: 'salutationMrs' },
    { value: 'diverse', label: 'salutationDiverse' },
  ],
  language: [
    { value: 'german', label: 'languageGerman' },
    { value: 'english', label: 'languageEnglish' },
    { value: 'french', label: 'languageFrench' },
  ],
} as const

const FIELDS = [
  { name: 'firstName', autoComplete: 'given-name', required: true },
  { name: 'lastName', autoComplete: 'family-name', required: true },
  { name: 'email', autoComplete: 'email', type: 'email', required: true },
  { name: 'phone', autoComplete: 'tel', type: 'tel' },
  { name: 'address', autoComplete: 'street-address', wide: true },
  { name: 'postalCode', autoComplete: 'postal-code', inputMode: 'numeric' },
  { name: 'city', autoComplete: 'address-level2' },
] as const

const InvestorsForm = () => {
  const t = useTranslations('investorsPage.form')
  const tErr = useTranslations('contactPage.form.errors')
  const id = useId()
  const cardRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<InvestorFormData>({
    defaultValues: {
      entityType: 'private',
      salutation: '',
      language: 'german',
      consentPrivacy: false,
    },
  })

  const onSubmit = async (data: InvestorFormData) => {
    setStatus('loading')
    try {
      const response = await fetch(`${API_URL}/api/investor-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, salutation: data.salutation ?? '' }),
      })
      const result = await response.json()
      setStatus(result.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => {
    if (status !== 'success') return
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [status])

  const renderChoice = (
    name: keyof typeof CHOICES,
    legend: 'entityType' | 'salutation' | 'languageLabel'
  ) => (
    <fieldset className="sm:col-span-2">
      <legend className="text-base">{t(legend)}</legend>
      <div className="mt-1.5 flex flex-wrap gap-3">
        {CHOICES[name].map(({ value, label }) => (
          <label
            key={value}
            className="flex min-h-12 cursor-pointer items-center rounded-xl border border-foreground/20 px-4 text-base transition-colors hover:border-foreground/60 has-checked:border-foreground has-checked:bg-[#DCE9E6] has-checked:font-medium has-focus-visible:underline has-focus-visible:underline-offset-4"
          >
            <input
              type="radio"
              value={value}
              className="sr-only"
              {...register(name)}
            />
            {t(label)}
          </label>
        ))}
      </div>
    </fieldset>
  )

  return (
    <section
      id="unterlagen"
      className="scroll-mt-20 bg-[#F2F4E8] py-16 text-foreground md:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] gap-x-20 gap-y-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-[106px]">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="text-3xl sm:text-4xl lg:text-[45px] font-medium text-balance">
            {t('title')}
          </h2>
          <p className="mt-5 text-lg lg:text-[22px] tracking-[-0.02em] text-foreground/80">
            {t('description')}
          </p>
        </div>

        <div
          ref={cardRef}
          className="scroll-mt-28 self-start rounded-[24px] bg-white p-5 sm:p-8 md:p-10"
          data-hj-suppress
          data-cs-mask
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
              {renderChoice('entityType', 'entityType')}
              {renderChoice('salutation', 'salutation')}

              {FIELDS.map(field => {
                const { name, autoComplete } = field
                const isRequired = 'required' in field
                return (
                  <div
                    key={name}
                    className={cn('wide' in field && 'sm:col-span-2')}
                  >
                    <label htmlFor={`${id}-${name}`} className="text-base">
                      {t(name)}
                      {!isRequired && ` (${t('optional')})`}
                    </label>
                    <Input
                      id={`${id}-${name}`}
                      type={'type' in field ? field.type : 'text'}
                      inputMode={
                        'inputMode' in field ? field.inputMode : undefined
                      }
                      autoComplete={autoComplete}
                      {...register(name, {
                        ...(isRequired && {
                          validate: value =>
                            !!value?.trim() || tErr('required'),
                        }),
                        ...(name === 'email' && {
                          pattern: {
                            value: /^\s*\S+@\S+\.\S+\s*$/,
                            message: tErr('email'),
                          },
                        }),
                        setValueAs: (value?: string) => value?.trim() ?? '',
                      })}
                      aria-invalid={!!errors[name]}
                      aria-describedby={
                        errors[name] ? `${id}-${name}-error` : undefined
                      }
                      className={cn(
                        FIELD_LOOK,
                        errors[name] && 'border-red-600'
                      )}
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
                )
              })}

              <div className="sm:col-span-2">
                <label htmlFor={`${id}-comment`} className="text-base">
                  {t('comment')} ({t('optional')})
                </label>
                <Textarea
                  id={`${id}-comment`}
                  {...register('comment')}
                  className={cn(FIELD_LOOK, 'h-auto min-h-32 py-3')}
                />
              </div>

              {renderChoice('language', 'languageLabel')}

              <div className="sm:col-span-2">
                <div className="flex items-start gap-3">
                  <Controller
                    name="consentPrivacy"
                    control={control}
                    rules={{ required: t('consentError') }}
                    render={({ field }) => (
                      <Checkbox
                        id={`${id}-consent`}
                        ref={field.ref}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        aria-invalid={!!errors.consentPrivacy}
                        className="mt-0.5 size-5 border-foreground/40 bg-white dark:bg-white shadow-none focus-visible:border-foreground focus-visible:ring-0"
                      />
                    )}
                  />
                  <label htmlFor={`${id}-consent`} className="text-base">
                    {t.rich('consent', {
                      link: chunks => (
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
                {errors.consentPrivacy && (
                  <p role="alert" className="mt-1.5 text-base text-red-600">
                    {errors.consentPrivacy.message}
                  </p>
                )}
              </div>

              {status === 'error' && (
                <p
                  role="alert"
                  className="text-base text-red-600 sm:col-span-2"
                >
                  {t('errorMessage')}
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

export default InvestorsForm
