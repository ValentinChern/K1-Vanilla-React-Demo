import { DateTime } from 'luxon'

export const toDateTime = (input: string | Date | DateTime): DateTime => {
  if (input instanceof DateTime) return input
  if (input instanceof Date) return DateTime.fromJSDate(input)
  return DateTime.fromISO(input)
}

export const formatDate = (input: string | Date, fmt = 'LLL dd, yyyy'): string => {
  const dt = toDateTime(input)
  return dt.isValid ? dt.toFormat(fmt) : '—'
}

export const formatDateTime = (input: string | Date): string =>
  formatDate(input, 'LLL dd, yyyy HH:mm')

export const formatRelative = (input: string | Date): string => {
  const dt = toDateTime(input)
  return dt.isValid ? (dt.toRelative() ?? '—') : '—'
}

export const isOverdue = (input: string | Date): boolean => {
  const dt = toDateTime(input)
  return dt.isValid && dt < DateTime.now()
}

export const groupByDay = <T>(items: T[], getDate: (item: T) => string): Map<string, T[]> => {
  const map = new Map<string, T[]>()
  for (const item of items) {
    const dt = toDateTime(getDate(item))
    const key = dt.isValid ? dt.toFormat('yyyy-MM-dd') : 'unknown'
    const bucket = map.get(key) ?? []
    bucket.push(item)
    map.set(key, bucket)
  }
  return map
}
