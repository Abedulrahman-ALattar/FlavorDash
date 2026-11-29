import { Bike, ShoppingBag } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'

export default function ModeToggle({ className = '' }) {
  const { t } = useLocale()
  const { mode, setMode } = useShop()

  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition'
  const active = 'bg-saffron text-ink-950 shadow-sm'
  const idle = 'text-smoke hover:text-cream'

  return (
    <div
      role="group"
      aria-label={t('cart.modeLabel')}
      className={`grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-white/[.03] p-1 ${className}`}
    >
      <button
        type="button"
        onClick={() => setMode('delivery')}
        aria-pressed={mode === 'delivery'}
        className={`${base} ${mode === 'delivery' ? active : idle}`}
      >
        <Bike className="size-3.5" aria-hidden="true" />
        {t('cart.deliveryMode')}
      </button>
      <button
        type="button"
        onClick={() => setMode('pickup')}
        aria-pressed={mode === 'pickup'}
        className={`${base} ${mode === 'pickup' ? active : idle}`}
      >
        <ShoppingBag className="size-3.5" aria-hidden="true" />
        {t('cart.pickupMode')}
      </button>
    </div>
  )
}
