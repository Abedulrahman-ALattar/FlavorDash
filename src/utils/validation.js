const PHONE_CHARS = /^\+?[\d\s().-]+$/
const MIN_PHONE_DIGITS = 7
const MAX_PHONE_DIGITS = 15

export function isValidPhone(value) {
  const phone = String(value ?? '').trim()
  if (!PHONE_CHARS.test(phone)) return false

  const digits = phone.replace(/\D/g, '')
  return digits.length >= MIN_PHONE_DIGITS && digits.length <= MAX_PHONE_DIGITS
}
