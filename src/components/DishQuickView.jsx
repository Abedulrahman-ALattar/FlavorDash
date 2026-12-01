import { useState } from 'react'
import { Check, Clock, Flame, Leaf, Sprout, WheatOff, X } from 'lucide-react'
import {
  dietLabels,
  extraOptions,
  sizeOptions,
  tagLabels,
} from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { MAX_NOTE, MAX_QTY } from '../state/shopReducer'
import { useShop } from '../state/shop-context'
import { unitPriceFor } from '../utils/customization'
import { formatCurrency, formatNumber } from '../utils/format'
import FoodPhoto from './FoodPhoto'
import ModalShell from './ModalShell'
import Money from './Money'
import QuantityStepper from './QuantityStepper'

const DIET_ICONS = {
  vegetarian: Leaf,
  vegan: Sprout,
  'gluten-free': WheatOff,
}

export default function DishQuickView({ dish, onClose, showToast }) {
  const { locale, t } = useLocale()
  const { addItem } = useShop()
  const [note, setNote] = useState('')
  const [size, setSize] = useState('regular')
  const [extras, setExtras] = useState([])
  const [qty, setQty] = useState(1)

  if (!dish) return null

  const name = dish.name[locale]
  const tag = dish.tags[0]
  const suggestions = t('notes.suggestions')
  const options = { size, extras }
  const unitPrice = unitPriceFor(dish, options)
  const ingredients = String(dish.description[locale] ?? '')
    .split(/[,،]/)
    .map((part) => part.trim())
    .filter(Boolean)

  const toggleSuggestion = (suggestion) => {
    setNote((current) => {
      const parts = current
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
      const exists = parts.some(
        (part) => part.toLowerCase() === suggestion.toLowerCase(),
      )
      const next = exists
        ? parts.filter(
            (part) => part.toLowerCase() !== suggestion.toLowerCase(),
          )
        : [...parts, suggestion]
      return next.join(', ').slice(0, MAX_NOTE)
    })
  }

  const toggleExtra = (id) => {
    setExtras((current) =>
      current.includes(id)
        ? current.filter((extra) => extra !== id)
        : [...current, id],
    )
  }

  const handleAdd = () => {
    addItem(dish.id, note, qty, options)
    showToast(
      size !== 'regular' || extras.length > 0 || note.trim()
        ? t('toast.customizedAdded', { name })
        : t('toast.added', { name }),
    )
    onClose()
  }

  return (
    <ModalShell
      open
      onClose={onClose}
      side="center"
      labelledBy="quick-view-title"
    >
      <div className="flex max-h-[min(90vh,920px)] flex-col">
        <header className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="label-xs">{t('quickView.open', { name })}</p>
            <h2 id="quick-view-title" className="mt-1 font-display text-2xl text-cream">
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

        <div className="quick-view-scroll min-h-0 flex-1 overflow-y-auto">
          <FoodPhoto
            photo={dish.photo}
            motif={dish.art}
            palette={dish.palette}
            alt={name}
            className="aspect-[16/9] w-full"
          />

          <div className="space-y-6 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Money
                  value={unitPrice}
                  className="font-display text-2xl font-semibold text-saffron"
                />
                {tag ? (
                  <span className="rounded-full border border-white/10 bg-white/[.03] px-2.5 py-1 text-[11px] font-semibold text-cream/80">
                    {tagLabels[tag]?.[locale] ?? tag}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-cream/80">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5 text-saffron" aria-hidden="true" />
                {t('card.prep', { min: formatNumber(dish.prep, locale) })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="size-3.5 text-saffron" aria-hidden="true" />
                {t('card.kcal', { kcal: formatNumber(dish.kcal, locale) })}
              </span>
              {dish.spicy > 0 ? (
                <span
                  className="inline-flex items-center gap-1 text-ember"
                  aria-label={t('card.spicy', { level: dish.spicy })}
                >
                  {Array.from({ length: dish.spicy }).map((_, index) => (
                    <Flame
                      key={index}
                      className="size-3.5 fill-ember/30"
                      aria-hidden="true"
                    />
                  ))}
                </span>
              ) : null}
              {dish.diet.map((diet) => {
                const Icon = DIET_ICONS[diet]
                if (!Icon) return null
                return (
                  <span
                    key={diet}
                    className="inline-flex items-center gap-1 text-sage"
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {dietLabels[diet]?.[locale] ?? diet}
                  </span>
                )
              })}
            </div>

            <section>
              <h3 className="label-xs">{t('quickView.ingredients')}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs leading-5 text-cream/80"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="label-xs">{t('quickView.sizeLabel')}</h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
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
            </section>

            <section>
              <h3 className="label-xs">{t('quickView.extrasLabel')}</h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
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
            </section>

            <section>
              <h3 className="label-xs">{t('quickView.customize')}</h3>
              <p className="mt-1 text-xs leading-5 text-smoke">
                {t('quickView.customizeHint')}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {Array.isArray(suggestions)
                  ? suggestions.map((suggestion) => {
                      const active = note
                        .split(',')
                        .some(
                          (part) =>
                            part.trim().toLowerCase() ===
                            suggestion.toLowerCase(),
                        )
                      return (
                        <button
                          key={suggestion}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleSuggestion(suggestion)}
                          className={`pill ${
                            active ? 'pill-active' : 'pill-idle'
                          }`}
                        >
                          {suggestion}
                        </button>
                      )
                    })
                  : null}
              </div>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={MAX_NOTE}
                rows={2}
                dir="auto"
                aria-label={t('quickView.customize')}
                placeholder={t('quickView.notePlaceholder')}
                className="field mt-3 resize-none text-xs"
              />
              <p className="mt-1 text-[11px] tabular-nums text-smoke">
                {t('card.noteCount', { count: note.length })}
              </p>
            </section>

            <section>
              <h3 className="label-xs">{t('quickView.quantityLabel')}</h3>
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
            </section>
          </div>
        </div>

        <footer className="border-t border-white/10 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary w-full justify-between px-5 py-3.5"
          >
            <span>{t('quickView.addFor', { price: formatCurrency(unitPrice * qty) })}</span>
            <Money value={unitPrice * qty} className="font-semibold" />
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}
