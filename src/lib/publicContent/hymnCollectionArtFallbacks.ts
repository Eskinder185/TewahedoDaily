import { resolveContentMediaUrl } from '../cms/contentMedia'

/**
 * Verified `content-media` storage paths for Mezmur library browse groups.
 * All artwork is managed through the media system (no hardcoded local content photos).
 */
const CONTENT_MEDIA_BY_COLLECTION: Record<string, string> = {
  'jesus-christ-salvation': 'hymns/collections/jesus-christ.webp',
  'jesus-christ': 'hymns/collections/jesus-christ.webp',
  'category-virgin-mary': 'hymns/collections/virgin-mary.webp',
  'virgin-mary': 'hymns/collections/virgin-mary.webp',
  'holy-trinity-holy-spirit': 'calendar/trinity/holy-trinity-c6334d74-1790968715701.webp',
  'category-angels-saints': 'hymns/collections/angels-saints.webp',
  'angels-saints': 'hymns/collections/angels-saints.webp',
  'prayer-worship': 'hymns/collections/praise-general.webp',
  'praise-general': 'hymns/collections/praise-general.webp',
  repentance: 'hymns/collections/repentance-fasting-1793162386004.webp',
  'repentance-fasting': 'hymns/collections/repentance-fasting-1793162386004.webp',
  'occasion-holidays-feasts': 'hymns/collections/holidays-feasts-1790969755396.webp',
  'holidays-feasts': 'hymns/collections/holidays-feasts-1790969755396.webp',
  'fasting-seasons': 'hymns/sections/repentance-fasting/general-fasting.webp',
  'church-life-sacraments': 'hymns/collections/sacraments-church-life-1793162624070.webp',
  'sacraments-church-life': 'hymns/collections/sacraments-church-life-1793162624070.webp',
  'anytime-mezmurs': 'hymns/sections/praise-general/general-mezmur.webp',
  'zemari-singers': 'hymns/collections/zemari-singers-1793162587835.webp',
  'english-mezmur': 'hymns/collections/english-mezmur.webp',
}

/**
 * Fallback media URL for a Mezmur collection/browse group slug using only
 * verified `content-media` storage assets. Returns `''` when no approved
 * media asset is mapped so callers render an accessible text/icon state.
 */
export function hymnCollectionArtFallback(slug: string | null | undefined): string {
  const key = String(slug || '').trim().toLowerCase()
  const contentPath = CONTENT_MEDIA_BY_COLLECTION[key]
  if (contentPath) {
    return resolveContentMediaUrl(contentPath)
  }
  return ''
}
