import { filesize } from 'filesize'

export const formatFileSize = (bytes?: number): string => {
  if (bytes == null) return '—'
  return filesize(bytes, { round: 1, standard: 'jedec' }) as string
}
