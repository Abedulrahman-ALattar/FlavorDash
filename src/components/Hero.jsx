import { ArrowRight, Clock, Flame, ShoppingBag, Star, Zap } from 'lucide-react'
import { dishesById } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { formatNumber } from '../utils/format'
import FoodPhoto from './FoodPhoto'
import Money from './Money'

function SocialProof() {
  const { t } = useLocale()

  return (
    <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-5 text-[11px] font-medium text-smoke">
      <li className="inline-flex items-center gap-1.5">
        <Star
          className="size-3.5 fill-[#f97316] text-[#f97316]"
          aria-hidden="true"
        />
        <strong className="font-semibold text-cream">{t('hero.rating')}</strong>
        <span>({t('hero.socialReviews')})</span>
      </li>
      <li aria-hidden="true" className="hidden size-1 rounded-full bg-white/25 sm:block" />
      <li className="inline-flex items-center gap-1.5">
        <Zap className="size-3.5 text-saffron" aria-hidden="true" />
        {t('hero.delivery')}
      </li>
      <li aria-hidden="true" className="hidden size-1 rounded-full bg-white/25 sm:block" />
      <li className="inline-flex items-center gap-1.5">
        <Flame className="size-3.5 text-ember" aria-hidden="true" />
        {t('hero.freshGrill')}
      </li>
    </ul>
  )
}

export default function Hero({ onBrowse, onSignature, onOrderSignature }) {
  const { locale, t } = useLocale()
  const signature = dishesById['ember-double']
  const signatureName = signature.name[locale]

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="label-xs text-saffron">{t('hero.eyebrow')}</p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage/10 px-2.5 py-1 text-[10px] font-semibold text-sage">
              <span className="live-dot size-1.5 rounded-full bg-sage" aria-hidden="true" />
              {t('hero.open')}
            </span>
          </div>
          <h1
            id="hero-title"
            className="display-title mt-5 max-w-xl font-display text-5xl text-cream sm:text-6xl lg:text-7xl"
          >
            {t('hero.title')}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-smoke sm:text-lg">
            {t('hero.subtitle')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBrowse}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f97316] px-6 py-3.5 text-sm font-semibold text-[#1a120b] shadow-[0_14px_40px_rgba(249,115,22,.32)] transition duration-200 hover:bg-[#fb8a3c] hover:shadow-[0_18px_48px_rgba(249,115,22,.42)] active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]"
            >
              {t('hero.primary')}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onSignature}
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-cream/80 transition hover:text-saffron"
            >
              {t('hero.secondary')}
              <ArrowRight className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </div>

          <SocialProof />
        </div>

        <div className="group relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="hero-showcase relative rounded-[2rem] border border-white/15 bg-[#12100d]/85 p-3 shadow-[0_35px_100px_rgba(0,0,0,.55)] backdrop-blur-xl transition duration-500 group-hover:border-[#f97316]/40 group-hover:shadow-[0_35px_110px_rgba(249,115,22,.2)]">
            <div className="relative overflow-hidden rounded-[1.45rem]">
              <FoodPhoto
                photo={signature.photo}
                motif={signature.art}
                palette={signature.palette}
                alt={signatureName}
                className="aspect-[4/3] w-full"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0a08] via-[#0b0a08]/75 to-transparent px-5 pb-5 pt-20 text-[#f4ede1] sm:px-6 sm:pb-6">
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="label-xs text-saffron">{t('hero.badge')}</p>
                    <p className="mt-1 truncate font-display text-2xl text-[#f4ede1]">
                      {t('hero.badgeDish')}
                    </p>
                    <p className="text-xs text-[#b9ae9e]">{t('hero.badgeNote')}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums text-[#c9bfae]">
                      <span className="inline-flex items-center gap-1">
                        <Star
                          className="size-3 fill-saffron text-saffron"
                          aria-hidden="true"
                        />
                        {t('hero.rating')} · {t('hero.reviews')}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3" aria-hidden="true" />
                        {t('card.prep', {
                          min: formatNumber(signature.prep, locale),
                        })}
                      </span>
                    </div>
                  </div>
                  <Money
                    value={signature.price}
                    className="hero-price shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-semibold text-[#f4ede1] backdrop-blur-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={onOrderSignature}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#f97316]/40 bg-[#0b0a08]/55 px-5 py-3 text-sm font-bold text-[#f4ede1] backdrop-blur-md transition duration-300 hover:border-[#f97316]/80 hover:bg-[#0b0a08]/75 hover:text-white hover:shadow-[0_0_30px_rgba(249,115,22,.3)] active:scale-[.98]"
                >
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  {t('hero.orderNow')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
