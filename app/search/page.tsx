'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/store/cart'

type Restaurant = {
  id: number
  name: string
  description: string
  cuisineTypes: string[]
  imageUrl: string
  avgRating: number
  deliveryFee: number
  isOpen: boolean
  address: string
}

type SearchResponse = {
  filters: {
    dish: string | null
    cuisine: string | null
    maxDistanceKm: number | null
    minRating: number | null
    maxDeliveryFee: number | null
    openOnly: boolean
  }
  results: Restaurant[]
  isFallback: boolean
  total: number
}

export default function SearchPage() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [data, setData] = useState<SearchResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [newQuery, setNewQuery] = useState('')
  const count = useCart(state => state.count())

  useEffect(() => {
    const syncQuery = () => {
      const currentQuery = new URLSearchParams(window.location.search).get('q') || ''
      setQuery(currentQuery)
      setNewQuery(currentQuery)
    }
    syncQuery()
    window.addEventListener('popstate', syncQuery)
    return () => window.removeEventListener('popstate', syncQuery)
  }, [])

  useEffect(() => {
    if (!query) return

    const controller = new AbortController()

    fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
      signal: controller.signal
    })
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })

    return () => controller.abort()
  }, [query])

  function handleSearch(e: import('react').FormEvent) {
    e.preventDefault()
    if (newQuery.trim()) {
      setLoading(true)
      const url = `/search?q=${encodeURIComponent(newQuery.trim())}`
      window.history.pushState(null, '', url)
      setQuery(newQuery.trim())
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0' }}>

      {/* Navbar */}
      <nav style={{
        background: 'white',
        borderBottom: '1px solid #eee',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <Link href="/" style={{
          fontSize: '22px',
          fontWeight: 'bold',
          textDecoration: 'none',
          color: '#1C1C1E',
          flexShrink: 0
        }}>
          f<span style={{ color: '#F45C2A' }}>OO</span>die
        </Link>

        <form onSubmit={handleSearch} style={{ flex: 1, display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={newQuery}
            onChange={(e) => setNewQuery(e.target.value)}
            placeholder="Search again..."
            style={{
              flex: 1,
              padding: '10px 16px',
              fontSize: '14px',
              border: '2px solid #eee',
              borderRadius: '12px',
              outline: 'none',
              background: 'white'
            }}
          />
          <button
            type="submit"
            style={{
              background: '#F45C2A',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Search
          </button>
        </form>

        <button
          onClick={() => router.push('/cart')}
          style={{
            position: 'relative',
            background: '#F45C2A',
            color: 'white',
            border: 'none',
            padding: '10px 16px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          🛒 {count > 0 && `(${count})`}
        </button>
      </nav>

      {/* Main content */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 24px' }}>

        {/* AI filter tags */}
        {data?.filters && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
            {data.filters.dish && (
              <span style={{
                background: '#FFF0EA', color: '#F45C2A',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '500'
              }}>
                🍛 {data.filters.dish}
              </span>
            )}
            {data.filters.minRating && (
              <span style={{
                background: '#FFFBE6', color: '#B7791F',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '500'
              }}>
                ⭐ {data.filters.minRating}+ stars
              </span>
            )}
            {data.filters.maxDistanceKm && (
              <span style={{
                background: '#EBF8FF', color: '#2B6CB0',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '500'
              }}>
                📍 Within {data.filters.maxDistanceKm}km
              </span>
            )}
            {data.filters.maxDeliveryFee && (
              <span style={{
                background: '#F0FFF4', color: '#276749',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '500'
              }}>
                🚴 Under ₹{data.filters.maxDeliveryFee} delivery
              </span>
            )}
            {data.filters.openOnly && (
              <span style={{
                background: '#F0FFF4', color: '#276749',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '500'
              }}>
                🟢 Open now
              </span>
            )}
          </div>
        )}

        {/* Fallback notice */}
        {data?.isFallback && (
          <div style={{
            background: '#FFF8F0',
            border: '1px solid #F45C2A',
            borderRadius: '12px',
            padding: '12px 16px',
            marginBottom: '20px',
            fontSize: '13px',
            color: '#c04a1a'
          }}>
            🔍 No exact matches — showing similar restaurants you might like
          </div>
        )}

        {/* Result count */}
        {!loading && data && (
          <p style={{ color: '#888', fontSize: '13px', marginBottom: '20px' }}>
            {data.total} restaurant{data.total !== 1 ? 's' : ''} found
            <span style={{ color: '#F45C2A', fontWeight: '500' }}> for &quot;{query}&quot;</span>
          </p>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px'
          }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                background: 'white',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #eee'
              }}>
                <div style={{ height: '180px', background: '#f0f0f0' }} />
                <div style={{ padding: '16px' }}>
                  <div style={{ height: '16px', background: '#f0f0f0', borderRadius: '8px', marginBottom: '8px', width: '75%' }} />
                  <div style={{ height: '12px', background: '#f0f0f0', borderRadius: '8px', width: '50%' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results grid */}
        {!loading && data?.results && data.results.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {data.results.map((r) => (
              <div
                key={r.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #eee'
                }}
              >
                <div style={{ position: 'relative' }}>
                  <img
                    src={r.imageUrl}
                    alt={r.name}
                    style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'white',
                    borderRadius: '10px',
                    padding: '4px 8px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: '#F45C2A'
                  }}>
                    ⭐ {r.avgRating}
                  </div>
                </div>
                <div style={{ padding: '16px' }}>
                  <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#1C1C1E', marginBottom: '4px' }}>
                    {r.name}
                  </h2>
                  <p style={{ color: '#aaa', fontSize: '12px', marginBottom: '10px' }}>
                    {r.cuisineTypes.join(' · ')}
                  </p>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#888', marginBottom: '14px' }}>
                    <span>🚴 ₹{r.deliveryFee}</span>
                    <span>{r.isOpen ? '🟢 Open' : '🔴 Closed'}</span>
                  </div>
                  <Link
                    href={`/restaurant/${r.id}`}
                    style={{
                      display: 'block',
                      width: '100%',
                      background: '#F45C2A',
                      color: 'white',
                      padding: '10px',
                      borderRadius: '12px',
                      fontSize: '13px',
                      fontWeight: '600',
                      textAlign: 'center',
                      textDecoration: 'none'
                    }}
                  >
                    View Menu →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && data?.results?.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontSize: '48px', marginBottom: '16px' }}>🍽️</p>
            <p style={{ color: '#888', fontSize: '16px', fontWeight: '500', marginBottom: '8px' }}>
              No restaurants found
            </p>
            <p style={{ color: '#aaa', fontSize: '13px' }}>Try a different search</p>
            <button
              onClick={() => router.push('/')}
              style={{
                marginTop: '24px',
                background: '#F45C2A',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Back to home
            </button>
          </div>
        )}

      </div>
    </div>
  )
}