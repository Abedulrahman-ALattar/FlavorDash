import { ArrowRight, Clock, ShoppingBag, Star } from 'lucide-react'
import { dishesById } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import { formatNumber } from '../utils/format'
import FoodPhoto from './FoodPhoto'
import Money from './Money'

export default function Hero({ onBrowse, onSignature, onOrderSignature }) {
  const { locale, t } = useLocale()
  const signature = dishesById['ember-double']
  const signatureName = signature.name[locale]

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <div>
          <p className="label-xs text-saffron">{t('hero.eyebrow')}</p>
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
            <button type="button" onClick={onBrowse} className="btn-primary px-6 py-3.5">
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
        </div>

        <div className="group relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="hero-showcase relative rounded-[2rem] border border-white/15 bg-[#12100d]/85 p-3 shadow-[0_35px_100px_rgba(0,0,0,.55)] backdrop-blur-xl">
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
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-saffron px-5 py-3 text-sm font-bold text-ink-950 transition hover:bg-saffron/85 active:scale-[.98]"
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
