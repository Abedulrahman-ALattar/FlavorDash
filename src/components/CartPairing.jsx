import { useMemo } from 'react'
import { Plus, Sparkles } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { suggestPairings } from '../utils/pairing'
import FoodPhoto from './FoodPhoto'
import Money from './Money'

export default function CartPairing({ showToast }) {
  const { locale, t } = useLocale()
  const { cart, addItem } = useShop()
  const suggestions = useMemo(() => suggestPairings(cart), [cart])

  if (suggestions.length === 0) return null

  const handleAdd = (dish) => {
    addItem(dish.id)
    showToast(t('toast.added', { name: dish.name[locale] }))
  }

  return (
    <section
      aria-label={t('cart.completeYourMeal')}
      className="rounded-2xl border border-saffron/25 bg-saffron/[.04] p-3"
    >
      <div className="mb-2.5 flex items-center gap-2">
        <Sparkles className="size-3.5 text-saffron" aria-hidden="true" />
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-saffron">
          {t('cart.completeYourMeal')}
        </h3>
      </div>

      <ul className="space-y-2">
        {suggestions.map((dish) => (
          <li
            key={dish.id}
            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-ink-900/60 p-2"
          >
            <FoodPhoto
              photo={dish.photo}
              motif={dish.art}
              palette={dish.palette}
              alt={dish.name[locale]}
              className="size-11 shrink-0 rounded-lg border border-white/10"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-cream">
                {dish.name[locale]}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[11px] leading-4 text-smoke">
                {dish.pairingNote[locale]}
              </p>
            </div>
            <div className="ms-auto flex shrink-0 flex-col items-end gap-1 text-end">
              <Money value={dish.price} className="text-xs font-semibold text-cream" />
              <button
                type="button"
                onClick={() => handleAdd(dish)}
                aria-label={t('cart.pairingAddDish', { name: dish.name[locale] })}
                className="inline-flex items-center gap-1 rounded-full bg-saffron/15 px-2.5 py-1 text-[11px] font-semibold text-saffron transition hover:bg-saffron/25"
              >
                <Plus className="size-3" aria-hidden="true" />
                {t('cart.pairingAdd')}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
