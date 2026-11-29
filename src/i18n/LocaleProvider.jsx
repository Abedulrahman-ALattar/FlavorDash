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
    document.title = translate(locale, 'meta.title')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', translate(locale, 'meta.description'))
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
