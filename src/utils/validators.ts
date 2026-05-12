import luhn from 'fast-luhn'
import { isIP, isRange } from 'range_check'

export const isValidCardNumber = (raw: string): boolean => {
  const digits = raw.replace(/\D/g, '')
  if (digits.length < 13 || digits.length > 19) return false
  return luhn(digits)
}

export const isValidIpRange = (raw: string): boolean => {
  if (!raw) return false
  if (raw.includes('/')) return isRange(raw)
  return isIP(raw)
}

export const initialsFromName = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  const firstWord = parts[0] ?? ''
  const lastWord = parts.length > 1 ? parts[parts.length - 1] ?? '' : ''
  const first = firstWord.charAt(0)
  const last = lastWord.charAt(0)
  return (first + last).toUpperCase()
}
