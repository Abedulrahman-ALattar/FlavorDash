import { Minus, Plus } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'

export default function QuantityStepper({
  qty,
  onDecrease,
  onIncrease,
  min = 1,
  max = 20,
  size = 'md',
  className = '',
}) {
  const { t } = useLocale()
  const buttonSize = size === 'sm' ? 'size-7' : 'size-8'

  return (
    <div
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/[.03] ${className}`}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={qty <= min}
        aria-label={t('a11y.decrease')}
        className={`${buttonSize} inline-flex items-center justify-center rounded-full text-smoke transition hover:text-cream disabled:cursor-not-allowed disabled:opacity-30`}
      >
        <Minus className="size-3.5" aria-hidden="true" />
      </button>
      <span
        key={qty}
        className="badge-pop min-w-7 text-center text-xs font-semibold tabular-nums text-cream"
        aria-label={t('a11y.quantity')}
        aria-live="polite"
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={qty >= max}
        aria-label={t('a11y.increase')}
        className={`${buttonSize} inline-flex items-center justify-center rounded-full text-smoke transition hover:text-cream disabled:cursor-not-allowed disabled:opacity-30`}
      >
        <Plus className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
