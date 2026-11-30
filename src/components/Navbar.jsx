import { Receipt, Search, ShoppingBag, X } from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

function LogoMark() {
  return (
    <img
      src="/favicon.svg"
      alt=""
      aria-hidden="true"
      className="size-10 shrink-0"
    />
  )
}

function SearchField({ query, onQueryChange, searchRef }) {
  const { t } = useLocale()

  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-smoke"
        aria-hidden="true"
      />
      <input
        ref={searchRef}
        id="menu-search"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={t('search.placeholder')}
        aria-label={t('a11y.search')}
        autoComplete="off"
        spellCheck="false"
        dir="auto"
        className="field h-11 rounded-full pe-10 ps-10 text-sm"
      />
      {query ? (
        <button
          type="button"
          onClick={() => onQueryChange('')}
          aria-label={t('search.clear')}
          className="absolute end-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-smoke transition hover:bg-white/5 hover:text-cream"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}

export default function Navbar({
  query,
  onQueryChange,
  onOpenCart,
  onOpenOrders,
  searchRef,
}) {
  const { t } = useLocale()
  const { itemCount, orders } = useShop()
  const badge = itemCount > 9 ? '9+' : itemCount

  return (
    <header
      aria-label={t('a11y.header')}
      className="site-navbar sticky top-0 z-40 border-b border-white/10 bg-ink-950/95 shadow-[0_10px_30px_rgba(0,0,0,.35)] backdrop-blur-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <a
            href="#menu"
            className="flex min-w-0 items-center gap-3"
            aria-label={t('brand.name')}
          >
            <LogoMark />
            <span className="min-w-0">
              <span className="block truncate font-display text-xl leading-none text-cream">
                {t('brand.name')}
              </span>
              <span className="mt-1 hidden text-[11px] text-smoke sm:block">
                {t('brand.tagline')}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <button
              type="button"
              onClick={onOpenOrders}
              className="icon-btn relative border-white/20 text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
              aria-label={t('a11y.openOrders')}
            >
              <Receipt className="size-4" aria-hidden="true" />
              {orders.length > 0 ? (
                <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-saffron" />
              ) : null}
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 rounded-full border border-saffron/70 bg-saffron px-3.5 py-2.5 text-xs font-semibold text-ink-950 transition hover:bg-saffron/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron active:scale-[.98]"
              aria-label={t('a11y.openCart', { count: itemCount })}
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t('nav.cart')}</span>
              {itemCount > 0 ? (
                <span className="absolute -end-1 -top-1 flex min-w-5 items-center justify-center rounded-full border border-ink-950 bg-ink-950 px-1 py-0.5 text-[10px] font-bold leading-none text-saffron">
                  {badge}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 pb-3">
          <SearchField
            query={query}
            onQueryChange={onQueryChange}
            searchRef={searchRef}
          />
          <span className="hidden shrink-0 items-center gap-2 text-[11px] text-smoke md:inline-flex">
            <span className="live-dot size-1.5 rounded-full bg-sage" />
            {t('hero.open')}
          </span>
        </div>
      </div>
    </header>
  )
}
