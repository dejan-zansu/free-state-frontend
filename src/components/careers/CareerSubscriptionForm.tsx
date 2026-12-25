'use client'

import { ArrowButton } from '@/components/ui/arrow-button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLocale, useTranslations } from 'next-intl'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

type CareerSubscriptionFormProps = {
  className?: string
}

type FormMessages = {
  firstNameRequired: string
  lastNameRequired: string
  emailInvalid: string
  roleRequired: string
  commentTooLong: string
  consentRequired: string
}

const buildSchema = (m: FormMessages) =>
  z.object({
    firstName: z.string().trim().min(1, m.firstNameRequired),
    lastName: z.string().trim().min(1, m.lastNameRequired),
    email: z.string().trim().email(m.emailInvalid),
    role: z.string().trim().min(1, m.roleRequired).max(200),
    comment: z
      .string()
      .max(2000, m.commentTooLong)
      .optional()
      .or(z.literal('')),
    consentMarketing: z.boolean().refine(v => v === true, {
      message: m.consentRequired,
    }),
  })

type CareerFormValues = z.infer<ReturnType<typeof buildSchema>>

const FIELD_LOOK =
  'mt-1.5 h-12 rounded-xl border-foreground/20 bg-white dark:bg-white px-4 text-base md:text-base shadow-none focus-visible:border-foreground'

const FIELDS = [
  { name: 'firstName', autoComplete: 'given-name' },
  { name: 'lastName', autoComplete: 'family-name' },
  { name: 'email', autoComplete: 'email', type: 'email' },
  { name: 'role', placeholder: true },
] as const

export const CareerSubscriptionForm = ({
  className,
}: CareerSubscriptionFormProps) => {
  const t = useTranslations('careersPage.stayInformed')
  const locale = useLocale()

  const errorMessages: FormMessages = {
    firstNameRequired: t('form.errors.firstNameRequired'),
    lastNameRequired: t('form.errors.lastNameRequired'),
    emailInvalid: t('form.errors.emailInvalid'),
    roleRequired: t('form.errors.roleRequired'),
    commentTooLong: t('form.errors.commentTooLong'),
    consentRequired: t('form.errors.consentRequired'),
  }

  const schema = buildSchema(errorMessages)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      role: '',
      comment: '',
      consentMarketing: false,
    },
  })

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onSubmit = async (values: CareerFormValues) => {
    setStatus('idle')
    try {
      const response = await fetch(`${API_URL}/api/career-subscriptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          role: values.role,
          comment: values.comment || undefined,
          consentMarketing: values.consentMarketing,
          locale,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className={className} role="status">
        <p className="text-lg tracking-[-0.02em]">{t('success')}</p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('grid gap-5 sm:grid-cols-2', className)}
      noValidate
      data-hj-suppress
      data-cs-mask
    >
      {FIELDS.map(({ name, ...field }) => (
        <div key={name}>
          <label htmlFor={`career-${name}`} className="text-base">
            {t(`form.${name}`)}
          </label>
          <Input
            id={`career-${name}`}
            type={'type' in field ? field.type : 'text'}
            autoComplete={
              'autoComplete' in field ? field.autoComplete : undefined
            }
            placeholder={
              'placeholder' in field ? t(`form.${name}Placeholder`) : undefined
            }
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `career-${name}-error` : undefined}
            className={cn(FIELD_LOOK, errors[name] && 'border-red-600')}
            {...register(name)}
          />
          {errors[name] && (
            <p
              id={`career-${name}-error`}
              role="alert"
              className="mt-1.5 text-base text-red-600"
            >
              {errors[name].message}
            </p>
          )}
        </div>
      ))}

      <div className="sm:col-span-2">
        <label htmlFor="career-comment" className="text-base">
          {t('form.comment')}
        </label>
        <Textarea
          id="career-comment"
          aria-invalid={!!errors.comment}
          className={cn(FIELD_LOOK, 'h-auto min-h-32 py-3')}
          {...register('comment')}
        />
        {errors.comment && (
          <p role="alert" className="mt-1.5 text-base text-red-600">
            {errors.comment.message}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <Controller
            name="consentMarketing"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="career-consent"
                ref={field.ref}
                checked={field.value}
                onCheckedChange={field.onChange}
                onBlur={field.onBlur}
                aria-invalid={!!errors.consentMarketing}
                className="mt-0.5 size-5 border-foreground/40 bg-white dark:bg-white shadow-none focus-visible:border-foreground focus-visible:ring-0"
              />
            )}
          />
          <label htmlFor="career-consent" className="text-base">
            {t('form.consent')}
          </label>
        </div>
        {errors.consentMarketing && (
          <p role="alert" className="mt-1.5 text-base text-red-600">
            {errors.consentMarketing.message}
          </p>
        )}
        <p className="mt-4 text-base text-foreground/80">
          {t('form.disclaimer')}
        </p>
      </div>

      {status === 'error' && (
        <p role="alert" className="text-base text-red-600 sm:col-span-2">
          {t('error')}
        </p>
      )}

      <ArrowButton
        type="submit"
        variant="primary"
        disabled={isSubmitting}
        className="w-fit sm:col-span-2"
      >
        {t('form.submit')}
      </ArrowButton>
    </form>
  )
}
