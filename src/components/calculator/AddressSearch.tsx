'use client'

import { ArrowRight, Loader2, MapPin } from 'lucide-react'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react'

import type { AddressCandidate } from '@/lib/address/suggest-addresses'
import { cn } from '@/lib/utils'

const loadSuggestions = () => import('@/lib/address/suggest-addresses')

const MIN_CHARS = 3
const DEBOUNCE_MS = 200

export type AddressMiss = 'empty' | 'noAddress' | 'error'

const namesPlace = ({ address }: AddressCandidate, text: string) =>
  text.includes(address.postalCode) ||
  text.toLowerCase().includes(address.city.toLowerCase())

interface AddressSearchProps {
  label: string
  placeholder: string
  submitLabel: string
  defaultValue?: string
  action?: string
  busy?: boolean
  done?: boolean
  errorId?: string
  className?: string
  onEdit: (text: string) => void
  onPick: (candidate: AddressCandidate) => void
  onMiss: (reason: AddressMiss) => void
}

const AddressSearch = ({
  label,
  placeholder,
  submitLabel,
  defaultValue = '',
  action,
  busy = false,
  done = false,
  errorId,
  className,
  onEdit,
  onPick,
  onMiss,
}: AddressSearchProps) => {
  const id = useId()
  const [query, setQuery] = useState(defaultValue)
  const [edited, setEdited] = useState(false)
  const [options, setOptions] = useState<AddressCandidate[]>([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [picked, setPicked] = useState<AddressCandidate | null>(null)
  const [resolving, setResolving] = useState(false)
  const runRef = useRef(0)

  useEffect(() => {
    const text = query.trim()
    if (!edited || picked || text.length < MIN_CHARS) {
      setOptions([])
      return
    }
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const { suggestAddresses } = await loadSuggestions()
        const rows = await suggestAddresses(text, controller.signal)
        if (controller.signal.aborted) return
        setOptions(rows)
        setActive(-1)
        setOpen(true)
      } catch {
        if (!controller.signal.aborted) setOptions([])
      }
    }, DEBOUNCE_MS)
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [query, picked, edited])

  const pick = (candidate: AddressCandidate) => {
    setPicked(candidate)
    setQuery(candidate.label)
    setOpen(false)
    onPick(candidate)
  }

  const choose = (rows: AddressCandidate[], text: string) => {
    const chosen =
      rows[active] ??
      (rows.length === 1 || namesPlace(rows[0], text) ? rows[0] : null)
    if (chosen) {
      pick(chosen)
      return
    }
    setActive(0)
    setOpen(true)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (busy || resolving) return
    if (picked) {
      if (!done) onPick(picked)
      return
    }
    const text = query.trim()
    if (text.length < MIN_CHARS) {
      onMiss(text ? 'noAddress' : 'empty')
      return
    }
    if (options.length > 0) {
      choose(options, text)
      return
    }
    const run = ++runRef.current
    setResolving(true)
    try {
      const { suggestAddresses } = await loadSuggestions()
      const rows = await suggestAddresses(text)
      if (run !== runRef.current) return
      if (rows.length === 0) {
        onMiss('noAddress')
        return
      }
      setOptions(rows)
      choose(rows, text)
    } catch {
      if (run === runRef.current) onMiss('error')
    } finally {
      if (run === runRef.current) setResolving(false)
    }
  }

  const listVisible = open && options.length > 0 && !picked

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') setOpen(false)
    if (!listVisible) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((active + step + options.length) % options.length)
    }
  }

  return (
    <form
      action={action}
      method="get"
      onSubmit={submit}
      noValidate
      className={cn('relative', className)}
    >
      <label htmlFor={`${id}-field`} className="text-base font-medium">
        {label}
      </label>
      <div
        className={cn(
          'mt-2 flex items-center rounded-2xl border bg-white p-1.5 text-pine transition-colors focus-within:border-pine',
          errorId ? 'border-destructive' : 'border-pine/30'
        )}
      >
        <MapPin
          aria-hidden
          className="ml-3 size-5 shrink-0 text-pine/60"
          strokeWidth={1.75}
        />
        <input
          id={`${id}-field`}
          name="adresse"
          type="text"
          value={query}
          autoComplete="off"
          enterKeyHint="search"
          placeholder={placeholder}
          role="combobox"
          aria-expanded={listVisible}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-invalid={!!errorId}
          aria-describedby={errorId}
          aria-activedescendant={
            listVisible && active >= 0 ? `${id}-${active}` : undefined
          }
          onFocus={() => {
            void loadSuggestions()
            setOpen(true)
          }}
          onBlur={() => setOpen(false)}
          onChange={event => {
            runRef.current++
            setResolving(false)
            setEdited(true)
            setQuery(event.target.value)
            setPicked(null)
            setOpen(true)
            onEdit(event.target.value.trim())
          }}
          onKeyDown={handleKeyDown}
          className="h-12 min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-pine/55 sm:text-lg"
        />
        <button
          type="submit"
          aria-label={submitLabel}
          className={cn(
            'group inline-flex h-12 shrink-0 items-center gap-2 rounded-xl px-4 text-base font-semibold text-pine transition-colors focus-visible:underline sm:px-5',
            done ? 'bg-sage' : 'bg-lime hover:bg-lime/85'
          )}
        >
          <span className="hidden sm:inline">{submitLabel}</span>
          {busy || resolving ? (
            <Loader2 className="size-5 animate-spin" aria-hidden />
          ) : (
            <ArrowRight
              className="size-5 transition-transform duration-300 ease-out-quint group-hover:translate-x-0.5"
              aria-hidden
            />
          )}
        </button>
      </div>

      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        hidden={!listVisible}
        className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-pine/15 bg-white py-2 text-left text-pine"
      >
        {options.map((option, index) => (
          <li
            key={`${option.row.egid}-${option.label}`}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === active}
            onMouseDown={event => {
              event.preventDefault()
              pick(option)
            }}
            onMouseEnter={() => setActive(index)}
            className={cn(
              'cursor-pointer px-5 py-3 text-base sm:text-lg',
              index === active && 'bg-sage'
            )}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </form>
  )
}

export default AddressSearch
