import { useState } from 'react'
import {
  ChevronDown,
  Clock,
  Flame,
  Heart,
  Leaf,
  Plus,
  Sprout,
  WheatOff,
} from 'lucide-react'
import { dietLabels, tagLabels } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { MAX_NOTE, MAX_QTY, normalizeNote } from '../state/shopReducer'
import { useShop } from '../state/shop-context'
import { normalizeOptions } from '../utils/customization'
import { formatNumber } from '../utils/format'
import FoodPhoto from './FoodPhoto'
import Money from './Money'
import QuantityStepper from './QuantityStepper'

const DIET_ICONS = {
  vegetarian: Leaf,
  vegan: Sprout,
  'gluten-free': WheatOff,
}

const TAG_DOT = {
  signature: 'bg-saffron',
  'best-seller': 'bg-ember',
  new: 'bg-sage',
}

export default function MenuCard({ dish, index, showToast, onOpenDish }) {
  const { locale, t } = useLocale()
  const { cart, favorites, toggleFavorite, addItem, setQty } = useShop()
  const [noteOpen, setNoteOpen] = useState(false)
  const [note, setNote] = useState('')

  const name = dish.name[locale]
  const tag = dish.tags[0]
  const isFavorite = favorites.includes(dish.id)
  const cartLines = cart.filter((line) => {
    if (line.dishId !== dish.id) return false
    const options = normalizeOptions(line.options)
    return options.size === 'regular' && options.extras.length === 0
  })
  const cartQty = cartLines.reduce((sum, line) => sum + line.qty, 0)
  const suggestions = t('notes.suggestions')

  const applySuggestion = (suggestion) => {
    setNote((current) => {
      if (!current.trim()) return suggestion.slice(0, MAX_NOTE)
      if (current.toLowerCase().includes(suggestion.toLowerCase())) {
        return current
      }
      return `${current.replace(/[,\s]+$/, '')}, ${suggestion}`.slice(
        0,
        MAX_NOTE,
      )
    })
    setNoteOpen(true)
  }

  const handleAdd = () => {
    addItem(dish.id, note)
    showToast(
      note.trim()
        ? t('toast.addedWithNote', { name })
        : t('toast.added', { name }),
    )
    setNote('')
  }

  const handleDecrease = () => {
    const currentNote = normalizeNote(note)
    const line =
      cartLines.find((item) => item.note === currentNote && item.qty > 0) ??
      cartLines.at(-1)
    if (line) setQty(line.lineId, line.qty - 1)
  }

  const handleIncrease = () => {
    addItem(dish.id, note)
    showToast(
      note.trim()
        ? t('toast.addedWithNote', { name })
        : t('toast.added', { name }),
    )
    setNote('')
  }

  const handleFavorite = () => {
    toggleFavorite(dish.id)
    showToast(
      isFavorite
        ? t('toast.favoriteRemoved', { name })
        : t('toast.favoriteAdded', { name }),
      'info',
    )
  }

  return (
    <article
      className="card-in group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_14px_40px_rgba(0,0,0,.28)]"
      style={{ '--delay': `${index * 45}ms` }}
    >
      <div className="relative overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenDetails(dish)}
          aria-label={t('quickView.open', { name })}
          className="block w-full cursor-pointer text-start"
        >
          <FoodPhoto
            photo={dish.photo}
            motif={dish.art}
            palette={dish.palette}
            alt={name}
            className="aspect-[16/10] w-full"
          />
        </button>
        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {tag ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 text-[11px] font-semibold text-cream backdrop-blur-sm">
              <span
                className={`size-1.5 rounded-full ${TAG_DOT[tag] ?? 'bg-saffron'}`}
                aria-hidden="true"
              />
              {tagLabels[tag]?.[locale] ?? tag}
            </span>
          ) : null}
          {dish.spicy > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-ember/30 bg-ember/20 px-2.5 py-1 text-[11px] font-semibold text-[#ffb9a3] backdrop-blur-sm">
              <Flame className="size-3 fill-ember/40" aria-hidden="true" />
              {dietLabels.spicy[locale]}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={handleFavorite}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? t('card.unfavorite', { name })
              : t('card.favorite', { name })
          }
          className="absolute end-3 top-3 inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/50 text-cream/90 backdrop-blur-sm transition hover:border-saffron/50 hover:text-saffron"
        >
          <Heart
            className={
              isFavorite ? 'size-4 fill-saffron text-saffron' : 'size-4'
            }
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5 lg:p-6">
        <h3 className="font-display text-xl leading-tight text-cream">
          <button
            type="button"
            onClick={() => onOpenDish(dish)}
            className="text-start transition hover:text-saffron"
          >
            {name}
          </button>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-cream/90">
          {dish.description[locale]}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-cream/90">
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Clock className="size-3" aria-hidden="true" />
            {t('card.prep', { min: formatNumber(dish.prep, locale) })}
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Flame className="size-3" aria-hidden="true" />
            {t('card.kcal', { kcal: formatNumber(dish.kcal, locale) })}
          </span>
          {dish.spicy > 0 ? (
            <span
              className="inline-flex items-center gap-0.5 text-ember"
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
          {dish.diet.map((diet) => {
            const Icon = DIET_ICONS[diet]
            if (!Icon) return null
            return (
              <span
                key={diet}
                className="inline-flex items-center gap-1 text-sage"
              >
                <Icon className="size-3" aria-hidden="true" />
                {dietLabels[diet]?.[locale] ?? diet}
              </span>
            )
          })}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setNoteOpen((current) => !current)}
            aria-expanded={noteOpen}
            aria-controls={`note-${dish.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-cream/90 transition hover:text-cream"
          >
            {noteOpen ? t('card.noteHide') : t('card.note')}
            <ChevronDown
              className={`size-3.5 transition ${noteOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {noteOpen ? (
            <div id={`note-${dish.id}`} className="mt-2">
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={MAX_NOTE}
                rows={2}
                dir="auto"
                placeholder={t('card.notePlaceholder')}
                className="field resize-none text-xs"
              />
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span className="text-[11px] leading-4 text-cream/90">
                  {t('card.noteHint')}
                </span>
                <span className="shrink-0 text-[11px] tabular-nums text-cream/90">
                  {t('card.noteCount', { count: note.length })}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {Array.isArray(suggestions)
                  ? suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => applySuggestion(suggestion)}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-cream/90 transition hover:border-saffron/40 hover:text-saffron"
                      >
                        {suggestion}
                      </button>
                    ))
                  : null}
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <Money
            value={dish.price}
            className="text-lg font-bold tabular-nums text-cream"
          />
          {cartQty > 0 ? (
            <QuantityStepper
              qty={cartQty}
              min={0}
              max={MAX_QTY}
              onDecrease={handleDecrease}
              onIncrease={handleIncrease}
              size="sm"
            />
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              aria-label={t('card.add')}
              className="inline-flex items-center gap-1.5 rounded-full bg-saffron px-4 py-2.5 text-xs font-semibold text-ink-950 transition active:scale-[.98] hover:bg-saffron/85"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              {t('card.add')}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
