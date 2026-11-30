import { useMemo, useState } from 'react'
import { Flame, Leaf, Moon, Plus, Shuffle, Sparkles, Wallet } from 'lucide-react'
import { dishes } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { formatCurrency, formatNumber } from '../utils/format'
import { SUGGESTION_MODES, suggestMeals } from '../utils/suggestions'
import FoodPhoto from './FoodPhoto'
import Money from './Money'

const PICK_LIMIT = 3

const MOODS = [
  {
    id: 'late-night',
    icon: Moon,
    labelKey: 'suggest.moods.lateNight',
    reasonKey: 'suggest.reasons.lateNight',
    metaKey: 'suggest.meta.prep',
    metaVars: (dish, locale) => ({ min: formatNumber(dish.prep, locale) }),
  },
  {
    id: 'spicy',
    icon: Flame,
    labelKey: 'suggest.moods.spicy',
    reasonKey: 'suggest.reasons.spicy',
    metaKey: 'suggest.meta.heat',
    metaVars: (dish, locale) => ({ level: formatNumber(dish.spicy, locale) }),
  },
  {
    id: 'light',
    icon: Leaf,
    labelKey: 'suggest.moods.light',
    reasonKey: 'suggest.reasons.light',
    metaKey: 'suggest.meta.kcal',
    metaVars: (dish, locale) => ({ kcal: formatNumber(dish.kcal, locale) }),
  },
  {
    id: 'budget',
    icon: Wallet,
    labelKey: 'suggest.moods.budget',
    reasonKey: 'suggest.reasons.budget',
    metaKey: 'suggest.meta.price',
    metaVars: (dish) => ({ price: formatCurrency(dish.price) }),
  },
]

const MOOD_BY_ID = Object.fromEntries(MOODS.map((mood) => [mood.id, mood]))

export default function MealSuggestions({ showToast, onOpenDish }) {
  const { locale, t } = useLocale()
  const { addItem } = useShop()
  const [mode, setMode] = useState(SUGGESTION_MODES[0])
  const [offset, setOffset] = useState(0)

  const activeMood = MOOD_BY_ID[mode] ?? MOODS[0]
  const picks = useMemo(
    () => suggestMeals(dishes, mode, PICK_LIMIT, offset),
    [mode, offset],
  )

  const selectMode = (id) => {
    setMode(id)
    setOffset(0)
  }

  const summary = useMemo(
    () => ({
      price: picks.reduce((total, dish) => total + dish.price, 0),
      prep: picks.reduce((longest, dish) => Math.max(longest, dish.prep), 0),
      kcal: picks.reduce((total, dish) => total + dish.kcal, 0),
    }),
    [picks],
  )

  const handleAdd = (dish) => {
    addItem(dish.id)
    showToast(t('toast.added', { name: dish.name[locale] }))
  }

  return (
    <section
      aria-labelledby="suggest-title"
      className="surface-card mb-6 mt-6 p-4 sm:p-5"
    >
      <p className="sr-only" role="status" aria-live="polite">
        {t('suggest.selected', { vibe: t(activeMood.labelKey) })}
      </p>

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-2xl border border-saffron/30 bg-saffron/10 text-saffron">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="suggest-title"
              className="font-display text-lg leading-tight text-cream sm:text-xl"
            >
              {t('suggest.title')}
            </h2>
            <p className="mt-0.5 text-xs leading-5 text-smoke">
              {t('suggest.hint')}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOffset((current) => current + 1)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-[11px] font-semibold text-cream/80 transition hover:border-saffron/40 hover:text-saffron"
        >
          <Shuffle
            className="size-3.5 rtl:-scale-x-100"
            aria-hidden="true"
          />
          {t('suggest.shuffle')}
        </button>
      </header>

      <div
        role="group"
        aria-label={t('suggest.moodsLabel')}
        className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1"
      >
        {MOODS.map((mood) => {
          const Icon = mood.icon
          const active = mood.id === activeMood.id
          return (
            <button
              key={mood.id}
              type="button"
              aria-pressed={active}
              onClick={() => selectMode(mood.id)}
              className={`pill shrink-0 ${active ? 'pill-active' : 'pill-idle'}`}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {t(mood.labelKey)}
            </button>
          )
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] tabular-nums text-cream/70">
        <span className="rounded-full border border-white/10 bg-white/[.02] px-2.5 py-1">
          {t('suggest.summaryPrice', {
            price: formatCurrency(summary.price),
          })}
        </span>
        <span className="rounded-full border border-white/10 bg-white/[.02] px-2.5 py-1">
          {t('suggest.summaryPrep', {
            min: formatNumber(summary.prep, locale),
          })}
        </span>
        <span className="rounded-full border border-white/10 bg-white/[.02] px-2.5 py-1">
          {t('suggest.summaryKcal', {
            kcal: formatNumber(summary.kcal, locale),
          })}
        </span>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {picks.map((dish) => {
          const name = dish.name[locale]
          return (
            <article
              key={dish.id}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.02] p-2.5 transition hover:border-saffron/30 hover:bg-white/[.04]"
            >
              <button
                type="button"
                onClick={() => onOpenDish(dish)}
                aria-label={t('quickView.open', { name })}
                className="shrink-0 rounded-xl"
              >
                <FoodPhoto
                  photo={dish.photo}
                  motif={dish.art}
                  palette={dish.palette}
                  alt={name}
                  className="size-16 rounded-xl"
                />
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenDish(dish)}
                    className="min-w-0 truncate text-start text-sm font-semibold text-cream transition hover:text-saffron"
                  >
                    {name}
                  </button>
                  <Money
                    value={dish.price}
                    className="shrink-0 text-xs font-semibold text-saffron"
                  />
                </div>

                <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-smoke">
                  {t(activeMood.reasonKey)}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <bdi
                    dir="auto"
                    className="text-[11px] tabular-nums text-cream/75"
                  >
                    {t(activeMood.metaKey, activeMood.metaVars(dish, locale))}
                  </bdi>
                  <button
                    type="button"
                    onClick={() => handleAdd(dish)}
                    aria-label={t('suggest.add', { name })}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-saffron px-3 py-1.5 text-[11px] font-semibold text-ink-950 transition hover:bg-saffron/85 active:scale-[.98]"
                  >
                    <Plus className="size-3" aria-hidden="true" />
                    {t('suggest.addShort')}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
