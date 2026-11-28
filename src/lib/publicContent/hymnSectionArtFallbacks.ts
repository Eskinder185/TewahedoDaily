/**
 * Verified `content-media` art mapping for Mezmur Library category and occasion cards.
 * Only approved assets from the Supabase `content-media` library are mapped here;
 * unmapped sections return `''` so UI components render an accessible text/icon state.
 */
import { resolveContentMediaUrl } from '../cms/contentMedia'
import { resolveMedia } from '../media/mediaResolver'

/**
 * Verified `content-media` paths matching each section slug.
 * Every entry has been visually verified against `media_assets` in Supabase Storage.
 */
const VERIFIED_CONTENT_MEDIA_BY_SLUG: Record<string, string> = {
  // Holidays & Feasts
  gena: 'calendar/christ/gena-255444ca-1790968314647.webp',
  'holidays-gena': 'calendar/christ/gena-255444ca-1790968314647.webp',
  timket: 'calendar/christ/timket-436e0376-1792010746233.webp',
  'holidays-timket': 'calendar/christ/timket-436e0376-1792010746233.webp',
  meskel: 'hymns/sections/holidays-feasts/holidays-meskel.webp',
  'holidays-meskel': 'hymns/sections/holidays-feasts/holidays-meskel.webp',
  hosanna: 'hymns/sections/holidays-feasts/holidays-hosanna.webp',
  'holidays-hosanna': 'hymns/sections/holidays-feasts/holidays-hosanna.webp',
  siklet: 'hymns/sections/holidays-feasts/holidays-good-friday.webp',
  'holidays-siklet': 'hymns/sections/holidays-feasts/holidays-good-friday.webp',
  'holidays-good-friday': 'hymns/sections/holidays-feasts/holidays-good-friday.webp',
  tinsae: 'hymns/sections/holidays-feasts/holidays-tinsae.webp',
  'holidays-tinsae': 'hymns/sections/holidays-feasts/holidays-tinsae.webp',
  erget: 'calendar/christ/erget-d44ebd66-1793582257935.webp',
  pentecost: 'hymns/sections/holidays-feasts/holidays-pentecost.webp',
  'holidays-pentecost': 'hymns/sections/holidays-feasts/holidays-pentecost.webp',
  'debre-tabor': 'hymns/sections/holidays-feasts/holidays-debre-tabor.webp',
  'holidays-debre-tabor': 'hymns/sections/holidays-feasts/holidays-debre-tabor.webp',
  filseta: 'hymns/sections/holidays-feasts/holidays-filseta.webp',
  'holidays-filseta': 'hymns/sections/holidays-feasts/holidays-filseta.webp',
  'kidane-mihret': 'hymns/sections/holidays-feasts/holidays-kidane-mihret.webp',
  'holidays-kidane-mihret': 'hymns/sections/holidays-feasts/holidays-kidane-mihret.webp',
  'lideta-maryam': 'hymns/sections/holidays-feasts/holidays-lideta-maryam.webp',
  'holidays-lideta-maryam': 'hymns/sections/holidays-feasts/holidays-lideta-maryam.webp',
  'new-year': 'hymns/sections/holidays-feasts/holidays-new-year.webp',
  'holidays-annunciation': 'hymns/sections/holidays-feasts/holidays-annunciation.webp',
  tsige: 'calendar/fasts/tsige-fast-5782786f-1792447869512.webp',
  'holidays-tsige': 'calendar/fasts/tsige-fast-5782786f-1792447869512.webp',
  'holy-week': 'hymns/sections/repentance-fasting/repentance-holy-week.webp',
  'holidays-holy-week': 'hymns/sections/holidays-feasts/holidays-holy-week.webp',

  // Fasting & Repentance
  'abiy-tsom': 'hymns/sections/repentance-fasting/general-fasting.webp',
  'fasting-suitable': 'hymns/sections/repentance-fasting/general-fasting.webp',
  'tsome-nineveh': 'calendar/fasts/tsome-nineveh-3ac03a3a-1793579996838.webp',
  'tsome-nebiyat': 'calendar/fasts/tsome-nebiyat-29659239-1793580346658.webp',
  'tsome-hawariat': 'calendar/fasts/apostles-fast-period-63c264dd-1792558554083.webp',
  repentance: 'hymns/sections/repentance-fasting/repentance.webp',
  'repentance-fasting': 'hymns/sections/repentance-fasting/repentance.webp',

  // Prayer, Praise & Worship, Trinity, Christ, Virgin Mary
  prayer: 'hymns/sections/praise-general/prayer.webp',
  praise: 'hymns/sections/praise-general/praise-worship.webp',
  'praise-worship': 'hymns/sections/praise-general/praise-worship.webp',
  'praise-general': 'hymns/sections/praise-general/praise-worship.webp',
  general: 'hymns/sections/praise-general/general-mezmur.webp',
  'holy-trinity': 'hymns/sections/praise-general/holy-trinity.webp',
  'holy-spirit': 'hymns/sections/praise-general/holy-spirit.webp',
  cross: 'hymns/sections/praise-general/holy-cross.webp',
  'jesus-christ': 'hymns/sections/jesus-christ/christ-hymns.webp',
  'christ-hymns': 'hymns/sections/jesus-christ/christ-hymns.webp',
  'christ-salvation': 'hymns/sections/jesus-christ/christ-hymns.webp',
  salvation: 'hymns/sections/jesus-christ/christ-hymns.webp',
  'virgin-mary': 'hymns/sections/virgin-mary/virgin-mary-hymns.webp',
  'virgin-mary-hymns': 'hymns/sections/virgin-mary/virgin-mary-hymns.webp',

  // Angels & Saints
  'kidus-michael': 'hymns/sections/angels-saints/saint-michael.webp',
  'saint-michael': 'hymns/sections/angels-saints/saint-michael.webp',
  angels: 'hymns/sections/angels-saints/holy-angels.webp',
  'kidus-gabriel': 'hymns/sections/angels-saints/saint-gabriel.webp',
  'saint-gabriel': 'hymns/sections/angels-saints/saint-gabriel.webp',
  'kidus-raphael': 'hymns/sections/angels-saints/saint-raphael.webp',
  'saint-raphael': 'hymns/sections/angels-saints/saint-raphael.webp',
  'kidus-uriel': 'hymns/sections/angels-saints/saint-uriel.webp',
  'saint-uriel': 'hymns/sections/angels-saints/saint-uriel.webp',
  'kidus-giorgis': 'hymns/sections/angels-saints/saint-george.webp',
  'saint-george': 'hymns/sections/angels-saints/saint-george.webp',
  'abune-tekle-haymanot': 'hymns/sections/angels-saints/abune-tekle-haymanot.webp',
  'abune-gebre-menfes-kidus': 'hymns/sections/angels-saints/abune-gebre-menfes-kidus.webp',
  'kidus-yared': 'hymns/sections/angels-saints/saint-yared.webp',
  'saint-yared': 'hymns/sections/angels-saints/saint-yared.webp',
  'yohannes-metmek-john-the-baptist': 'calendar/general/john-baptist-58467b79-1792604896517.webp',
  'saint-john-the-baptist': 'calendar/general/john-baptist-58467b79-1792604896517.webp',
  'kidus-estifanos-saint-stephen': 'hymns/sections/angels-saints/saint-stephen.webp',
  'saint-stephen': 'hymns/sections/angels-saints/saint-stephen.webp',
  'kidus-petros': 'calendar/apostles/peter-paul-164d6df4-1790968543917.webp',
  'kidus-pawlos': 'calendar/apostles/peter-paul-164d6df4-1790968543917.webp',
  'kidus-yohannes-wengelawi': 'calendar/apostles/john-evangelist-042e2927-1790968453719.webp',
  'kidus-markos': 'calendar/apostles/mark-a679e980-1792604910426.webp',
  'abune-aregawi': 'calendar/saints/aregawi-390c2ba2-1792450704073.webp',
  'kidus-lalibela': 'calendar/saints/lalibela-da6a4cd9-1792604886806.webp',
  'kidist-arsema': 'hymns/sections/angels-saints/saint-arsema.webp',
  'kidus-merkorios': 'calendar/martyrs/mercurius-de396c69-1792604809311.webp',
  apostles: 'hymns/sections/angels-saints/apostles.webp',
  martyrs: 'hymns/sections/angels-saints/martyrs.webp',
  saints: 'hymns/sections/angels-saints/saints-general.webp',
  prophets: 'calendar/prophets/elijah-80d2803a-1790968236404.webp',

  // Sacraments & Church Life
  wedding: 'hymns/sections/sacraments-church-life/wedding.webp',
  communion: 'hymns/sections/sacraments-church-life/communion.webp',
  'sacraments-church-life': 'hymns/sections/sacraments-church-life/communion.webp',

  // Languages
  'english-mezmur': 'hymns/sections/english-language.webp',
}

/**
 * Fallback `content-media` URL for a section slug, if an approved asset exists.
 * Returns `''` when no approved asset is mapped (no hardcoded local content photos).
 */
export function hymnSectionArtFallback(slug: string | null | undefined): string {
  const key = String(slug || '').trim().toLowerCase()
  const verifiedPath = VERIFIED_CONTENT_MEDIA_BY_SLUG[key]
  if (!verifiedPath) return ''
  return resolveContentMediaUrl(verifiedPath)
}

/**
 * Prefer `mezmur_sections_import.image_path` (via resolved Storage URL), then
 * verified `content-media` assets matching the section slug/title.
 * Returns `''` when no approved media asset exists so UI renders an accessible text/icon state.
 */
export function resolveHymnSectionImageUrl(
  slug: string | null | undefined,
  imagePath: string | null | undefined,
  resolvedStorageUrl: string,
): string {
  const path = String(imagePath || '').trim()
  if (path && resolvedStorageUrl) return resolvedStorageUrl

  const key = String(slug || '').trim().toLowerCase()
  if (key) {
    const verifiedPath = VERIFIED_CONTENT_MEDIA_BY_SLUG[key]
    if (verifiedPath) {
      const resolved = resolveContentMediaUrl(verifiedPath)
      if (resolved) return resolved
    }
    const newMedia = resolveMedia({
      id: key,
      slug: key,
      domain: 'hymn-section',
      allowLegacyFallback: false,
    })
    if (newMedia.hasImage && newMedia.imageUrl) {
      return newMedia.imageUrl
    }
  }

  return resolvedStorageUrl || ''
}
