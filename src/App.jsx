import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUp, Clock, Flame, ShoppingBag, Truck } from 'lucide-react'
import BuildNotesModal from './components/BuildNotesModal'
import CartDrawer from './components/CartDrawer'
import CategoryBar from './components/CategoryBar'
import CheckoutModal from './components/CheckoutModal'
import DishQuickView from './components/DishQuickView'
import DishDetailsModal from './components/DishDetailsModal'
import FilterBar from './components/FilterBar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import MealSuggestions from './components/MealSuggestions'
import MenuGrid from './components/MenuGrid'
import Money from './components/Money'
import Navbar from './components/Navbar'
import OrdersDrawer from './components/OrdersDrawer'
import Toast from './components/Toast'
import TrackOrderModal from './components/TrackOrderModal'
import { dishes, dishesById } from './data/menuData'
import useHotkeys from './hooks/useHotkeys'
import { useLocale } from './i18n/locale-context'
import LocaleProvider from './i18n/LocaleProvider'
import { useShop } from './state/shop-context'
import ShopProvider from './state/ShopProvider'
import ThemeProvider from './state/ThemeProvider'
import { formatCurrency } from './utils/format'
import { FREE_DELIVERY_THRESHOLD } from './utils/pricing'
import { filterDishes, sortDishes } from './utils/search'

function TrustStrip() {
  const { t } = useLocale()

  const items = [
    {
      icon: Truck,
      text: t('cart.freeDelivery', {
        amount: formatCurrency(FREE_DELIVERY_THRESHOLD),
      }),
    },
    { icon: Clock, text: t('hero.delivery') },
    { icon: Flame, text: t('hero.open') },
  ]

  return (
    <div className="border-y border-white/10 bg-ink-900/35">
      <div className="mx-auto grid max-w-7xl gap-3 px-4 py-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {items.map(({ icon: Icon, text }) => (
          <p
            key={text}
            className="flex items-center justify-center gap-2 text-[11px] font-medium text-smoke sm:justify-start"
          >
            <Icon className="size-3.5 text-saffron" aria-hidden="true" />
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}

function ShopApp() {
  const { locale, t } = useLocale()
  const { itemCount, totals, favorites, addItem } = useShop()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [diets, setDiets] = useState([])
  const [savedOnly, setSavedOnly] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [ordersOpen, setOrdersOpen] = useState(false)
  const [trackOpen, setTrackOpen] = useState(false)
  const [quickViewDish, setQuickViewDish] = useState(null)
  const [detailsDish, setDetailsDish] = useState(null)
  const [buildNotesOpen, setBuildNotesOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const searchRef = useRef(null)
  const toastId = useRef(0)

  const quickViewOpen = Boolean(quickViewDish)
  const detailsDishOpen = Boolean(detailsDish)
  const overlayOpen =
    cartOpen ||
    checkoutOpen ||
    ordersOpen ||
    trackOpen ||
    quickViewOpen ||
    detailsDishOpen ||
    buildNotesOpen

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 520)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const showToast = useCallback((message, tone = 'success') => {
    toastId.current += 1
    setToast({ id: toastId.current, message, tone })
  }, [])

  const dismissToast = useCallback(() => setToast(null), [])

  const closeOverlays = useCallback(() => {
    setCartOpen(false)
    setCheckoutOpen(false)
    setOrdersOpen(false)
    setTrackOpen(false)
    setQuickViewDish(null)
    setDetailsDish(null)
    setBuildNotesOpen(false)
  }, [])

  const scrollToMenu = useCallback(() => {
    document.getElementById('menu')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }, [])

  const browseMenu = useCallback(() => {
    closeOverlays()
    window.setTimeout(scrollToMenu, 90)
  }, [closeOverlays, scrollToMenu])

  const resetMenu = useCallback(() => {
    setQuery('')
    setCategory('all')
    setSort('featured')
    setDiets([])
    setSavedOnly(false)
  }, [])

  const toggleDiet = useCallback((id) => {
    setDiets((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }, [])

  const openQuickView = useCallback(
    (dish) => {
      dismissToast()
      setBuildNotesOpen(false)
      setQuickViewDish(dish)
    },
    [dismissToast],
  )

  const openDetailsModal = useCallback(
    (dish) => {
      dismissToast()
      setBuildNotesOpen(false)
      setQuickViewDish(null)
      setDetailsDish(dish)
    },
    [dismissToast],
  )

  const openBuildNotes = useCallback(() => {
    dismissToast()
    setQuickViewDish(null)
    setCartOpen(false)
    setCheckoutOpen(false)
    setOrdersOpen(false)
    setTrackOpen(false)
    setBuildNotesOpen(true)
  }, [dismissToast])

  const openCart = useCallback(() => {
    dismissToast()
    setBuildNotesOpen(false)
    setCheckoutOpen(false)
    setOrdersOpen(false)
    setTrackOpen(false)
    setCartOpen(true)
  }, [dismissToast])

  const orderSignature = useCallback(() => {
    const signature = dishesById['ember-double']
    if (!signature) return
    addItem(signature.id)
    showToast(t('toast.added', { name: signature.name[locale] }))
    openCart()
  }, [addItem, locale, openCart, showToast, t])

  const openOrders = useCallback(() => {
    dismissToast()
    setBuildNotesOpen(false)
    setCartOpen(false)
    setCheckoutOpen(false)
    setTrackOpen(false)
    setOrdersOpen(true)
  }, [dismissToast])

  const openTrackOrder = useCallback(() => {
    dismissToast()
    setBuildNotesOpen(false)
    setCartOpen(false)
    setCheckoutOpen(false)
    setOrdersOpen(false)
    setTrackOpen(true)
  }, [dismissToast])

  const openCheckout = useCallback(() => {
    if (itemCount === 0) return
    dismissToast()
    setBuildNotesOpen(false)
    setCartOpen(false)
    setOrdersOpen(false)
    setTrackOpen(false)
    setCheckoutOpen(true)
  }, [dismissToast, itemCount])

  const showSignatures = useCallback(() => {
    resetMenu()
    setCategory('mains')
    window.setTimeout(scrollToMenu, 90)
  }, [resetMenu, scrollToMenu])

  const focusSearch = useCallback(() => {
    closeOverlays()
    window.setTimeout(() => {
      searchRef.current?.focus()
      searchRef.current?.select()
    }, 80)
  }, [closeOverlays])

  const toggleCart = useCallback(() => {
    if (cartOpen) {
      setCartOpen(false)
    } else {
      openCart()
    }
  }, [cartOpen, openCart])

  useHotkeys({
    enabled: !overlayOpen,
    onSearch: focusSearch,
    onCart: toggleCart,
  })

  const filteredDishes = useMemo(
    () =>
      sortDishes(
        filterDishes(dishes, {
          category,
          diets,
          savedOnly,
          favorites,
          query,
        }),
        sort,
      ),
    [category, diets, savedOnly, favorites, query, sort],
  )

  return (
    <div id="top" className="min-h-screen">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-saffron focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        {t('common.skipToMenu')}
      </a>

      <Navbar
        query={query}
        onQueryChange={setQuery}
        onOpenCart={openCart}
        onTrackOrder={openTrackOrder}
        onShowSignatures={showSignatures}
        searchRef={searchRef}
      />

      <main>
        <Hero
          onBrowse={browseMenu}
          onSignature={showSignatures}
          onOrderSignature={orderSignature}
        />
        <TrustStrip />

        <section
          id="menu"
          aria-label={t('nav.menu')}
          className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-14"
        >
          <FilterBar
            query={query}
            category={category}
            diets={diets}
            onToggleDiet={toggleDiet}
            savedOnly={savedOnly}
            onToggleSaved={() => setSavedOnly((current) => !current)}
            resultCount={filteredDishes.length}
            sort={sort}
            onSort={setSort}
            onReset={resetMenu}
          />
          <CategoryBar category={category} onCategory={setCategory} />
          <MealSuggestions showToast={showToast} onOpenDish={openQuickView} />
          <MenuGrid
            dishes={filteredDishes}
            savedOnly={savedOnly}
            onReset={resetMenu}
            showToast={showToast}
            onOpenDish={openQuickView}
            onOpenDetails={openDetailsModal}
          />
        </section>
      </main>

      <Footer
        onOpenCart={openCart}
        onOpenOrders={openOrders}
        onTrackOrder={openTrackOrder}
        onOpenBuildNotes={openBuildNotes}
        onBackToTop={scrollToTop}
      />

      <CartDrawer
        key={cartOpen ? 'cart-open' : 'cart-closed'}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={openCheckout}
        onBrowse={browseMenu}
        showToast={showToast}
      />

      <CheckoutModal
        key={checkoutOpen ? 'checkout-open' : 'checkout-closed'}
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onBrowse={browseMenu}
        onViewOrders={openOrders}
        onReorderDone={openCart}
        showToast={showToast}
      />

      <OrdersDrawer
        open={ordersOpen}
        onClose={() => setOrdersOpen(false)}
        onBrowse={browseMenu}
        onReorderDone={openCart}
        showToast={showToast}
      />

      <TrackOrderModal
        open={trackOpen}
        onClose={() => setTrackOpen(false)}
        onViewOrders={openOrders}
        onBrowse={browseMenu}
        onReorderDone={openCart}
        showToast={showToast}
      />

      {!detailsDish && <DishQuickView
        key={quickViewDish?.id ?? 'closed'}
        dish={quickViewDish}
        onClose={() => setQuickViewDish(null)}
        showToast={showToast}
      />}

      <DishDetailsModal
        key={detailsDish?.id ?? 'closed'}
        dish={detailsDish}
        onClose={() => setDetailsDish(null)}
        onAddToCart={(dishId, note, qty, options) => {
          addItem(dishId, note, qty, options)
          const customized =
            note.trim() ||
            options?.size !== 'regular' ||
            (options?.extras?.length ?? 0) > 0
          showToast(
            t(customized ? 'toast.customizedAdded' : 'toast.added', {
              name: detailsDish?.name[locale],
            }),
          )
          setDetailsDish(null)
        }}
      />

      <BuildNotesModal
        open={buildNotesOpen}
        onClose={() => setBuildNotesOpen(false)}
      />

      <Toast toast={toast} onDismiss={dismissToast} />

      {showBackToTop && !overlayOpen && !toast ? (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t('a11y.backToTop')}
          className="fixed bottom-20 end-4 z-40 inline-flex size-11 items-center justify-center rounded-full border border-saffron/40 bg-ink-800/95 text-saffron shadow-[0_12px_40px_rgba(0,0,0,.55)] backdrop-blur-md transition hover:border-saffron/70 hover:bg-ink-700 sm:bottom-6 sm:end-6"
        >
          <ArrowUp className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      ) : null}

      {itemCount > 0 && !overlayOpen ? (
        <div className="fixed inset-x-3 bottom-3 z-30 sm:hidden">
          <button
            type="button"
            onClick={openCart}
            aria-label={t('a11y.openCart', { count: itemCount })}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-saffron/30 bg-ink-800/95 px-4 py-3 text-start shadow-[0_18px_50px_rgba(0,0,0,.55)] backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-cream">
              <span className="relative flex size-8 items-center justify-center rounded-full bg-saffron text-ink-950">
                <ShoppingBag className="size-4" aria-hidden="true" />
              </span>
              {t('cart.viewCart')}
              <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[11px] tabular-nums text-cream/80">
                {itemCount}
              </span>
            </span>
            <Money value={totals.total} className="text-sm font-semibold text-saffron" />
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default function App() {
  return (
    <LocaleProvider>
      <ThemeProvider>
        <ShopProvider>
          <ShopApp />
        </ShopProvider>
      </ThemeProvider>
    </LocaleProvider>
  )
}
