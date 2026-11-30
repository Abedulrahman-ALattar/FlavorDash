import { useEffect, useMemo, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { ThemeContext } from './theme-context'

const THEME_KEY = 'flavordash:v1:theme'

function getInitialTheme() {
  return readStorage(THEME_KEY) === 'light' ? 'light' : 'dark'
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#f7f2e9' : '#0b0a08')
    writeStorage(THEME_KEY, theme)
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === 'dark',
      isLight: theme === 'light',
      setTheme,
      toggleTheme: () =>
        setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
