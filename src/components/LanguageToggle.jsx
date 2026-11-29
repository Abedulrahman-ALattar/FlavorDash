import { useLocale } from '../i18n/locale-context'

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLocale()

  const base =
    'rounded-full px-2.5 py-1.5 text-[11px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron'
  const active = 'bg-saffron text-ink-950 shadow-[0_2px_10px_rgba(245,165,36,.25)]'
  const idle = 'text-cream/75 hover:bg-white/10 hover:text-cream'

  return (
    <div
      role="group"
      aria-label={t('a11y.language')}
      className="flex items-center rounded-full border border-white/20 bg-white/[.06] p-0.5"
    >
      <button
        type="button"
        lang="en"
        onClick={() => setLocale('en')}
        aria-pressed={locale === 'en'}
        className={`${base} ${locale === 'en' ? active : idle}`}
      >
        EN
      </button>
      <button
        type="button"
        lang="ar"
        onClick={() => setLocale('ar')}
        aria-pressed={locale === 'ar'}
        className={`${base} ${locale === 'ar' ? active : idle}`}
      >
        ع
      </button>
    </div>
  )
}
