import { useState } from 'react'
import { Check, Flame, Leaf, Sprout, WheatOff, X } from 'lucide-react'
import {
  dietLabels,
  extraOptions,
  sizeOptions,
} from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { MAX_NOTE, MAX_QTY } from '../state/shopReducer'
import { unitPriceFor } from '../utils/customization'
import { formatNumber } from '../utils/format'
import FoodPhoto from './FoodPhoto'
import ModalShell from './ModalShell'
import Money from './Money'
import QuantityStepper from './QuantityStepper'

const DIET_ICONS = {
  vegetarian: Leaf,
  vegan: Sprout,
  'gluten-free': WheatOff,
}

export default function DishDetailsModal({
  dish,
  onClose,
  onAddToCart,
}) {
  const { locale, t } = useLocale()
  const [note, setNote] = useState('')
  const [size, setSize] = useState('regular')
  const [extras, setExtras] = useState([])
  const [qty, setQty] = useState(1)

  if (!dish) return null

  const name = dish.name[locale]
  const options = { size, extras }
  const unitPrice = unitPriceFor(dish, options)
  const ingredients = String(dish.description[locale] ?? '')
    .split(/[,،]/)
    .map((part) => part.trim())
    .filter(Boolean)

  const toggleExtra = (id) => {
    setExtras((current) =>
      current.includes(id)
        ? current.filter((extra) => extra !== id)
        : [...current, id],
    )
  }

  const handleAdd = () => {
    onAddToCart(dish.id, note, qty, options)
    onClose()
  }

  return (
    <ModalShell
      open
      onClose={onClose}
      side="center"
      labelledBy="dish-details-title"
    >
      <div className="flex max-h-[min(95vh,960px)] flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="label-xs">{t('dishDetails.title', { name })}</p>
            <h2 id="dish-details-title" className="mt-1 font-display text-2xl text-cream">
              {name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="icon-btn"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <FoodPhoto
            photo={dish.photo}
            motif={dish.art}
            palette={dish.palette}
            alt={name}
            className="aspect-[16/9] w-full mb-6"
          />

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="label-xs text-saffron">{t('dishDetails.prep')}</p>
                <p className="mt-1 font-display text-lg text-cream">
                  {t('card.prep', { min: formatNumber(dish.prep, locale) })}
                </p>
              </div>
              <div>
                <p className="label-xs text-saffron">{t('dishDetails.kcal')}</p>
                <p className="mt-1 font-display text-lg text-cream">
                  {t('card.kcal', { kcal: formatNumber(dish.kcal, locale) })}
                </p>
              </div>
            </div>

            <div>
              <p className="label-xs text-saffron">{t('card.diet')}</p>
              <div className="mt-1 grid grid-cols-2 gap-2">
                {dish.diet.map((diet) => {
                  const Icon = DIET_ICONS[diet]
                  if (!Icon) return null
                  return (
                    <span
                      key={diet}
                      className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[10px] text-sage"
                    >
                      <Icon className="size-3" aria-hidden="true" />
                      {dietLabels[diet]?.[locale] ?? diet}
                    </span>
                  )
                })}
                {dish.spicy > 0 ? (
                  <span
                    className="inline-flex items-center gap-1 text-ember"
                    aria-label={t('card.spicy', { level: dish.spicy })}
                  >
                    {Array.from({ length: dish.spicy }).map((_, index) => (
                      <Flame
                        key={index}
                        className="size-3 fill-ember/30"
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                ) : null}
              </div>
            </div>

            <div>
              <p className="label-xs text-saffron">{t('dishDetails.ingredients')}</p>
              <ul className="mt-3 space-y-2">
                {ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs leading-relaxed text-cream/80"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="label-xs text-saffron">{t('dishDetails.size')}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {sizeOptions.map((option) => {
                  const active = size === option.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSize(option.id)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-start transition ${
                        active
                          ? 'border-saffron/50 bg-saffron/10 text-saffron'
                          : 'border-white/10 bg-white/[.02] text-cream/80 hover:border-white/20'
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        {t(`options.size.${option.id}`)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] tabular-nums text-smoke">
                        {option.delta ? (
                          <>
                            <span aria-hidden="true">+</span>
                            <Money value={option.delta} />
                          </>
                        ) : (
                          t('quickView.included')
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="label-xs text-saffron">{t('dishDetails.extras')}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {extraOptions.map((option) => {
                  const active = extras.includes(option.id)
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleExtra(option.id)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-start transition ${
                        active
                          ? 'border-saffron/50 bg-saffron/10 text-saffron'
                          : 'border-white/10 bg-white/[.02] text-cream/80 hover:border-white/20'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2 text-sm font-semibold">
                        <span
                          className={`inline-flex size-5 shrink-0 items-center justify-center rounded-md border ${
                            active
                              ? 'border-saffron bg-saffron text-ink-950'
                              : 'border-white/20'
                          }`}
                        >
                          {active ? <Check className="size-3" aria-hidden="true" /> : null}
                        </span>
                        <span className="truncate">{t(`options.extra.${option.id}`)}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] tabular-nums text-smoke">
                        <span aria-hidden="true">+</span>
                        <Money value={option.delta} />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="label-xs text-saffron">{t('dishNotes.note')} <span className="text-cream/60">({t('card.noteCount', { count: note.length })})</span></p>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={MAX_NOTE}
                rows={3}
                dir="auto"
                aria-label={t('dishNotes.addNote')}
                placeholder={t('dishNotes.notePlaceholder')}
                className="field mt-3 resize-none text-xs"
              />
            </div>

            <div>
              <p className="label-xs text-saffron">{t('dishDetails.quantity')}</p>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[.02] px-3 py-2.5">
                <QuantityStepper
                  qty={qty}
                  min={1}
                  max={MAX_QTY}
                  onDecrease={() => setQty((current) => Math.max(1, current - 1))}
                  onIncrease={() => setQty((current) => Math.min(MAX_QTY, current + 1))}
                  size="sm"
                />
                <Money
                  value={unitPrice * qty}
                  className="text-sm font-semibold text-saffron"
                />
              </div>
            </div>
          </div>
        </div>

        <footer className="border-t border-white/10 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary w-full justify-between px-5 py-3.5"
          >
            <span>{t('dishDetails.addToCart')}</span>
            <Money value={unitPrice * qty} className="font-semibold" />
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}