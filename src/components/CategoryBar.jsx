import { dishes, categories } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { countByCategory } from '../utils/search'

export default function CategoryBar({ category, onCategory }) {
  const { locale, t } = useLocale()
  const counts = countByCategory(dishes)

  return (
    <nav
      aria-label={t('menu.categoriesLabel')}
      className="category-bar sticky top-16 z-30 -mx-4 border-y border-white/10 bg-ink-950/90 px-4 py-2.5 shadow-[0_16px_30px_-24px_rgba(0,0,0,.8)] backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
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
  )
}
