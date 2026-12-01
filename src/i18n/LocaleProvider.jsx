import { useEffect, useMemo, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { LocaleContext, translate } from './locale-context'

const LOCALE_KEY = 'flavordash:v1:locale'

function getInitialLocale() {
  const stored = readStorage(LOCALE_KEY)
  return stored === 'ar' ? 'ar' : 'en'
}

export default function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(getInitialLocale)
  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    const title = translate(locale, 'meta.title')
    const description = translate(locale, 'meta.description')
    const setMeta = (selector, value) => {
      document.querySelector(selector)?.setAttribute('content', value)
    }

    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:locale"]', locale === 'ar' ? 'ar_AR' : 'en_US')
    setMeta('meta[property="og:locale:alternate"]', locale === 'ar' ? 'en_US' : 'ar_AR')
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)
    writeStorage(LOCALE_KEY, locale)
  }, [locale, dir])

  const value = useMemo(
    () => ({
      locale,
      dir,
      isRTL: dir === 'rtl',
      setLocale,
      toggleLocale: () =>
        setLocale((current) => (current === 'en' ? 'ar' : 'en')),
      t: (key, vars) => translate(locale, key, vars),
    }),
    [locale, dir],
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}
