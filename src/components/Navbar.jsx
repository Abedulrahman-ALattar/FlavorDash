import { useEffect, useRef, useState } from 'react'
import {
  Flame,
  Menu as MenuIcon,
  Receipt,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { useLocale } from '../i18n/locale-context'
import { useShop } from '../state/shop-context'
import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

function LogoMark() {
  return (
    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-saffron/25 bg-saffron/10 text-saffron">
      <Flame className="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
    </span>
  )
}

function SearchField({
  query,
  onQueryChange,
  searchRef,
  autoFocus = false,
  onEscape,
}) {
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
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.stopPropagation()
            onEscape?.()
          }
        }}
        placeholder={t('search.placeholder')}
        aria-label={t('a11y.search')}
        autoComplete="off"
        spellCheck="false"
        dir="auto"
        autoFocus={autoFocus}
        className="field h-10 rounded-full pe-10 ps-10 text-sm"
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

const NAV_LINK =
  'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-cream/70 transition hover:bg-white/[.06] hover:text-cream'

export default function Navbar({
  query,
  onQueryChange,
  onOpenCart,
  onTrackOrder,
  onShowSignatures,
  searchRef,
}) {
  const { t } = useLocale()
  const { itemCount, orders } = useShop()
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const mobileSearchRef = useRef(null)

  useEffect(() => {
    if (!mobileSearchOpen) return undefined
    const timer = window.setTimeout(() => mobileSearchRef.current?.focus(), 40)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileSearchOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileSearchOpen])

  return (
    <header
      aria-label={t('a11y.header')}
      className="site-navbar sticky top-0 z-40 border-b border-white/10 bg-ink-950/85 shadow-[0_10px_30px_rgba(0,0,0,.35)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <a
          href="#menu"
          className="flex min-w-0 shrink-0 items-center gap-2.5"
          aria-label={t('brand.name')}
        >
          <LogoMark />
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate font-display text-xl leading-none text-cream">
              {t('brand.name')}
            </span>
            <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-smoke/80 lg:block">
              {t('brand.tagline')}
            </span>
          </span>
        </a>

        <nav
          aria-label={t('nav.primary')}
          className="ms-2 hidden items-center gap-0.5 xl:flex"
        >
          <a href="#menu" className={NAV_LINK}>
            <MenuIcon className="size-3.5" aria-hidden="true" />
            {t('nav.menu')}
          </a>
          <button
            type="button"
            onClick={onShowSignatures}
            className={NAV_LINK}
          >
            <Sparkles className="size-3.5" aria-hidden="true" />
            {t('nav.signatures')}
          </button>
          <button
            type="button"
            onClick={onTrackOrder}
            className={`${NAV_LINK} relative`}
          >
            <Receipt className="size-3.5" aria-hidden="true" />
            {t('nav.trackOrder')}
            {orders.length > 0 ? (
              <span
                className="absolute end-1 top-1 size-1.5 rounded-full bg-saffron"
                aria-hidden="true"
              />
            ) : null}
          </button>
        </nav>

        <div className="ms-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden w-52 lg:block xl:w-64">
            <SearchField
              query={query}
              onQueryChange={onQueryChange}
              searchRef={searchRef}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileSearchOpen((current) => !current)}
            aria-label={t('a11y.search')}
            aria-expanded={mobileSearchOpen}
            aria-controls="mobile-menu-search"
            className="icon-btn size-9 lg:hidden"
          >
            {mobileSearchOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Search className="size-4" aria-hidden="true" />
            )}
          </button>

          <ThemeToggle />
          <LanguageToggle />

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t('a11y.openCart', { count: itemCount })}
            className="relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#f97316] px-2.5 text-xs font-bold text-[#1a120b] shadow-[0_8px_24px_rgba(249,115,22,.28)] transition hover:bg-[#fb8a3c] active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316] sm:px-3.5"
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('nav.cart')}</span>
            <span
              key={itemCount}
              className="badge-pop inline-flex min-w-5 items-center justify-center rounded-full bg-[#1a120b] px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums text-[#f97316]"
              aria-hidden="true"
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {mobileSearchOpen ? (
        <div
          id="mobile-menu-search"
          className="absolute inset-x-0 top-full border-b border-white/10 bg-ink-950/95 p-3 shadow-[0_20px_40px_rgba(0,0,0,.35)] backdrop-blur-md lg:hidden"
        >
          <SearchField
            query={query}
            onQueryChange={onQueryChange}
            searchRef={mobileSearchRef}
            autoFocus
            onEscape={() => setMobileSearchOpen(false)}
          />
        </div>
      ) : null}
    </header>
  )
}
