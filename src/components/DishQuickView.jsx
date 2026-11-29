import { useState } from 'react'
import { Clock, Flame, Leaf, Sprout, WheatOff, X } from 'lucide-react'
import { dietLabels, tagLabels } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { MAX_NOTE } from '../state/shopReducer'
import { useShop } from '../state/shop-context'
import { formatNumber } from '../utils/format'
import FoodArt from './FoodArt'
import ModalShell from './ModalShell'
import Money from './Money'

const DIET_ICONS = {
  vegetarian: Leaf,
  vegan: Sprout,
  'gluten-free': WheatOff,
}

export default function DishQuickView({ dish, onClose, showToast }) {
  const { locale, t } = useLocale()
  const { addItem } = useShop()
  const [note, setNote] = useState('')

  if (!dish) return null

  const name = dish.name[locale]
  const tag = dish.tags[0]
  const suggestions = t('notes.suggestions')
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

  const handleAdd = () => {
    addItem(dish.id, note)
    showToast(
      note.trim()
        ? t('toast.addedWithNote', { name })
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
          <FoodArt
            motif={dish.art}
            palette={dish.palette}
            className="aspect-[16/9] w-full"
          />

          <div className="space-y-6 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Money
                  value={dish.price}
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
              <h3 className="label-xs">{t('quickView.nutrition')}</h3>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[.02] p-3">
                  <p className="text-lg font-semibold tabular-nums text-cream">
                    {formatNumber(dish.kcal, locale)}
                  </p>
                  <p className="text-[11px] text-smoke">{t('common.kcal')}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.02] p-3">
                  <p className="text-lg font-semibold tabular-nums text-cream">
                    {formatNumber(dish.prep, locale)}
                  </p>
                  <p className="text-[11px] text-smoke">{t('common.min')}</p>
                </div>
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
          </div>
        </div>

        <footer className="border-t border-white/10 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary w-full justify-between px-5 py-3.5"
          >
            <span>{t('card.add')}</span>
            <Money value={dish.price} className="font-semibold" />
          </button>
        </footer>
      </div>
    </ModalShell>
  )
}
