import { Mail, Phone } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

const PersonContacts = ({
  name,
  phone,
  email,
  className,
}: {
  name: string
  phone: string
  email: string
  className?: string
}) => {
  const t = useTranslations('team.grid')
  const contacts = [
    {
      href: `tel:${phone.replace(/\s/g, '')}`,
      label: t('call', { name }),
      text: phone,
      Icon: Phone,
    },
    {
      href: `mailto:${email}`,
      label: t('mail', { name }),
      text: email,
      Icon: Mail,
    },
  ]

  return (
    <div className={cn('flex gap-3 sm:flex-col sm:gap-1', className)}>
      {contacts.map(({ href, label, text, Icon }) => (
        <a
          key={href}
          href={href}
          aria-label={label}
          className="inline-flex size-12 items-center justify-center gap-2 rounded-full bg-solar sm:size-auto sm:min-h-9 sm:bg-transparent sm:hover:underline sm:hover:underline-offset-4"
        >
          <Icon className="size-5 sm:size-4" strokeWidth={1.75} aria-hidden />
          <span className="hidden text-base tracking-[-0.03em] whitespace-nowrap sm:inline">
            {text}
          </span>
        </a>
      ))}
    </div>
  )
}

export default PersonContacts
