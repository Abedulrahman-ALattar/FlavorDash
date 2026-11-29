import { createContext, useContext } from 'react'
import { translations } from './translations'

export const LocaleContext = createContext(null)

function resolve(dictionary, key) {
  return key
    .split('.')
    .reduce(
      (value, part) =>
        value && typeof value === 'object' ? value[part] : undefined,
      dictionary,
    )
}

export function translate(locale, key, vars) {
  const dictionary = translations[locale] ?? translations.en
  let value = resolve(dictionary, key)

  if (value === undefined) {
    value = resolve(translations.en, key)
  }

  if (value === undefined) return key

  if (typeof value === 'string' && vars) {
    return Object.entries(vars).reduce(
      (output, [name, replacement]) =>
        output.replaceAll(`{${name}}`, String(replacement)),
      value,
    )
  }

  return value
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used inside LocaleProvider')
  }
  return context
}
