import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageLoadingFallback } from '../components/ui/PageLoadingFallback'
import { PageSection } from '../components/ui/PageSection'
import { resolveLibraryCollection } from '../lib/prayers/prayerLibrary'
import { isPrayerGuideSlug } from '../lib/prayers/prayerGuides'
import { isZewterCollectionSlug } from '../lib/prayers/zeweterContinuous'
import { LiturgyCollectionPage } from './LiturgyCollectionPage'
import { PrayerCollectionPage } from './PrayerCollectionPage'
import { MezmureDawitPage } from './MezmureDawitPage'
import { SynaxariumIndexPage } from './SynaxariumIndexPage'
import { ZeweterContinuousPage } from './ZeweterContinuousPage'
import { PrayerGuidePage } from './PrayerGuidePage'

const ROUTE_RESOLVE_TIMEOUT_MS = 12_000

/**
 * Dispatches /pray/:collectionSlug to the correct source-backed page.
 * Known slugs render immediately without a double fetch waterfall; dynamic slugs
 * resolve with a bounded timeout and recoverable Retry state.
 */
export function LibraryCollectionRoute() {
  const { collectionSlug } = useParams()
  const normalizedSlug = collectionSlug?.trim().toLowerCase() ?? ''
  const fastSourceType: 'prayer' | 'synaxarium' | undefined =
    !normalizedSlug || normalizedSlug === 'mezmure-dawit' || isZewterCollectionSlug(normalizedSlug)
      ? 'prayer'
      : normalizedSlug === 'synaxarium'
        ? 'synaxarium'
        : undefined

  const [sourceType, setSourceType] = useState<
    'prayer' | 'liturgy' | 'synaxarium' | 'guide' | undefined
  >(fastSourceType)
  const [resolveError, setResolveError] = useState(false)
  const [retryTick, setRetryTick] = useState(0)

  useEffect(() => {
    if (fastSourceType) {
      setSourceType(fastSourceType)
      setResolveError(false)
      return
    }
    let active = true
    setSourceType(undefined)
    setResolveError(false)
    const timer = window.setTimeout(() => {
      if (active) setResolveError(true)
    }, ROUTE_RESOLVE_TIMEOUT_MS)

    void (async () => {
      try {
        if (await isPrayerGuideSlug(normalizedSlug)) {
          if (active) setSourceType('guide')
          return
        }
        const resolved = await resolveLibraryCollection(normalizedSlug)
        if (active) setSourceType(resolved?.sourceType ?? 'prayer')
      } catch {
        if (active) setResolveError(true)
      } finally {
        window.clearTimeout(timer)
      }
    })()
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [fastSourceType, normalizedSlug, retryTick])

  if (resolveError) {
    return (
      <PageSection variant="tint">
        <div style={{ maxWidth: '36rem', margin: '2rem auto', padding: '1.5rem', textAlign: 'center' }}>
          <p style={{ marginBottom: '1rem' }}>
            <Link to="/pray">← Back to Prayer collections</Link>
          </p>
          <h1>Could not load this collection right now.</h1>
          <button
            type="button"
            onClick={() => setRetryTick((n) => n + 1)}
            style={{ minHeight: '44px', padding: '0.6rem 1.25rem', borderRadius: '999px', cursor: 'pointer' }}
          >
            Try again
          </button>
        </div>
      </PageSection>
    )
  }

  if (sourceType === undefined) return <PageLoadingFallback />
  if (sourceType === 'guide') return <PrayerGuidePage />
  if (sourceType === 'synaxarium') return <SynaxariumIndexPage />
  if (sourceType === 'liturgy') return <LiturgyCollectionPage />
  if (normalizedSlug === 'mezmure-dawit') return <MezmureDawitPage />
  if (isZewterCollectionSlug(collectionSlug)) return <ZeweterContinuousPage />
  return <PrayerCollectionPage />
}
