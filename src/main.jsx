import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const storedLocale = (() => {
  try {
    return JSON.parse(localStorage.getItem('flavordash:v1:locale'))
  } catch {
    return null
  }
})()

const initialLocale = storedLocale === 'ar' ? 'ar' : 'en'
document.documentElement.lang = initialLocale
document.documentElement.dir = initialLocale === 'ar' ? 'rtl' : 'ltr'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
