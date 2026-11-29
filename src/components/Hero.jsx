import { ArrowRight, Clock, MapPin, Star } from 'lucide-react'
import { dishesById } from '../data/menuData'
import { useLocale } from '../i18n/locale-context'
import FoodArt from './FoodArt'
import Money from './Money'

export default function Hero({ onBrowse, onSignature }) {
  const { t } = useLocale()
  const signature = dishesById['ember-double']

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14 lg:px-8 lg:py-16">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/25 bg-sage/10 px-3 py-1.5 font-semibold text-sage">
              <span className="live-dot size-1.5 rounded-full bg-sage" />
              {t('hero.open')}
            </span>
            <span className="text-smoke">{t('hero.eyebrow')}</span>
          </div>

          <h1
            id="hero-title"
            className="display-title mt-5 max-w-xl font-display text-5xl text-cream sm:text-6xl lg:text-7xl"
          >
            {t('hero.title')}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-smoke">
            {t('hero.subtitle')}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" onClick={onBrowse} className="btn-primary">
              {t('hero.primary')}
              <ArrowRight
                className="size-4 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={onSignature}
              className="btn-secondary"
            >
              {t('hero.secondary')}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-smoke">
            <span className="inline-flex items-center gap-1.5">
              <Star
                className="size-3.5 fill-saffron text-saffron"
                aria-hidden="true"
              />
              <strong className="font-semibold text-cream">
                {t('hero.rating')}
              </strong>
              <span>· {t('hero.reviews')}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" />
              {t('hero.delivery')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" />
              {t('hero.address')}
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,.5)]">
            <FoodArt
              motif="double-burger"
              palette="ember"
              className="aspect-[4/3] w-full"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-1/2"
              style={{
                background:
                  'linear-gradient(to top, rgba(11,10,8,.86), transparent)',
              }}
              aria-hidden="true"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron">
                  {t('hero.badge')}
                </p>
                <p className="font-display text-2xl text-cream">
                  {t('hero.badgeDish')}
                </p>
                <p className="text-xs text-smoke">{t('hero.badgeNote')}</p>
              </div>
              <Money
                value={signature.price}
                className="rounded-full border border-white/15 bg-ink-950/60 px-3 py-1.5 text-sm font-semibold text-cream backdrop-blur-sm"
              />
            </div>
          </div>

          <div className="absolute -bottom-6 end-0 hidden w-40 overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:block lg:end-4 lg:w-48">
            <FoodArt
              motif="fries"
              palette="saffron"
              className="aspect-square w-full"
            />
          </div>

          <div className="absolute start-0 top-6 hidden rounded-2xl border border-white/10 bg-ink-900/85 px-3 py-2 text-[11px] font-semibold text-cream shadow-xl backdrop-blur md:block">
            <span className="text-saffron">★ {t('hero.rating')}</span>
            <span className="text-smoke"> · {t('hero.reviews')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
