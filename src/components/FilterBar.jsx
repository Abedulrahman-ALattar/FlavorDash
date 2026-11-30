import { ChevronDown, Flame, Heart, Leaf, Sprout, WheatOff, X } from 'lucide-react'
import {
  categories,
  dishes,
  quickFilters,
  dietLabels,
  sortOptions,
} from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import { countByCategory } from '../utils/search'

const FILTER_ICONS = {
  vegetarian: Leaf,
  vegan: Sprout,
  'gluten-free': WheatOff,
  spicy: Flame,
}

export default function FilterBar({
  query,
  category,
  onCategory,
  diets,
  onToggleDiet,
  savedOnly,
  onToggleSaved,
  resultCount,
  sort,
  onSort,
  onReset,
}) {
  const { locale, t } = useLocale()
  const { favorites } = useShop()
  const counts = countByCategory(dishes)
  const hasFilters =
    query.trim().length > 0 ||
    category !== 'all' ||
    diets.length > 0 ||
    savedOnly

  const resultLabel =
    resultCount === 1
      ? t('menu.showingOne', { total: dishes.length })
      : t('menu.showing', { count: resultCount, total: dishes.length })

  return (
    <div className="mb-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div>
            <p className="label-xs">{t('menu.eyebrow')}</p>
            <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
              {t('menu.title')}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-smoke">
              {t('menu.subtitle')}
            </p>
          </div>
          <p
            className="shrink-0 text-xs tabular-nums text-smoke lg:text-end"
            role="status"
            aria-live="polite"
          >
            {resultLabel}
            {query.trim() ? ` ${t('menu.resultFor', { query })}` : ''}
          </p>
        </div>

        <nav
          aria-label={t('menu.categoriesLabel')}
          className="category-bar sticky top-[6.6rem] z-30 -mx-4 border-y border-white/10 bg-ink-950/85 px-4 py-2.5 backdrop-blur-lg sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {categories.map((item) => {
              const active = category === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onCategory(item.id)}
                  aria-pressed={active}
                  className={`pill shrink-0 ${active ? 'pill-active' : 'pill-idle'}`}
                >
                  {item.label[locale]}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                      active
                        ? 'bg-saffron/15 text-saffron'
                        : 'bg-white/5 text-cream/80'
                    }`}
                  >
                    {counts[item.id] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="menu-sort" className="label-xs me-1">
            {t('menu.sortLabel')}
          </label>
          <div className="relative min-w-44 flex-1 sm:max-w-xs">
            <select
              id="menu-sort"
              value={sort}
              onChange={(event) => onSort(event.target.value)}
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
              className="h-10 w-full appearance-none rounded-full border border-white/10 bg-ink-900/80 ps-3.5 pe-10 text-xs tabular-nums text-cream transition hover:border-white/20 focus:border-saffron/60"
            >
              {sortOptions.map((option) => (
                <option
                  key={option.id}
                  value={option.id}
                  className="bg-ink-900 text-cream"
                >
                  {option.label[locale]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-smoke"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="label-xs me-1">{t('menu.filtersLabel')}</span>

          {quickFilters.map((filter) => {
            const Icon = FILTER_ICONS[filter.id]
            const active = diets.includes(filter.id)
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onToggleDiet(filter.id)}
                aria-pressed={active}
                className={`pill ${active ? 'pill-active' : 'pill-idle'}`}
              >
                {Icon ? <Icon className="size-3.5" aria-hidden="true" /> : null}
                {dietLabels[filter.id][locale]}
              </button>
            )
          })}

          <button
            type="button"
            onClick={onToggleSaved}
            aria-pressed={savedOnly}
            className={`pill ${savedOnly ? 'pill-active' : 'pill-idle'}`}
          >
            <Heart
              className={`size-3.5 ${savedOnly ? 'fill-saffron' : ''}`}
              aria-hidden="true"
            />
            {t('menu.savedFilter')}
            <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-[11px] tabular-nums">
              {favorites.length}
            </span>
          </button>

          {hasFilters ? (
            <button
              type="button"
              onClick={onReset}
              className="ms-auto inline-flex items-center gap-1 text-xs font-semibold text-smoke transition hover:text-cream"
            >
              <X className="size-3.5" aria-hidden="true" />
              {t('menu.clearAll')}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
