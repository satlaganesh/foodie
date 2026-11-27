'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useCart } from '@/store/cart'

const suggestions = [
  'Biryani within 2km',
  'South Indian 4.5+ stars',
  'Desserts open now',
  'Cheap delivery under ₹20',
  'Veg food near me'
]

const cuisines = [
  { name: 'Biryani', emoji: '🍚' },
  { name: 'South Indian', emoji: '🥘' },
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Desserts', emoji: '🍨' },
  { name: 'Kebabs', emoji: '🍢' },
  { name: 'Chinese', emoji: '🍜' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const count = useCart(state => state.count())

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    router.push(`/search?q=${encodeURIComponent(query)}`)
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
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
          f<span style={{ color: '#F45C2A' }}>OO</span>die
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/login" style={{ fontSize: '14px', color: '#888', textDecoration: 'none' }}>
            Login
          </Link>
          <button
            onClick={() => router.push('/cart')}
            style={{
              position: 'relative',
              background: '#F45C2A',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            🛒 Cart
            {count > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: 'red',
                color: 'white',
                fontSize: '11px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #eee',
        padding: '60px 24px',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-block',
          background: '#FFF0EA',
          color: '#F45C2A',
          fontSize: '12px',
          fontWeight: '600',
          padding: '4px 12px',
          borderRadius: '20px',
          marginBottom: '16px'
        }}>
          ✨ AI Powered Search
        </div>
        <h2 style={{
          fontSize: '40px',
          fontWeight: 'bold',
          color: '#1C1C1E',
          lineHeight: '1.2',
          marginBottom: '12px'
        }}>
          Find food the way<br />
          <span style={{ color: '#F45C2A' }}>you think about it</span>
        </h2>
        <p style={{ color: '#888', fontSize: '16px', marginBottom: '32px' }}>
          Just describe what you want — our AI finds it for you
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            gap: '8px',
            background: 'white',
            border: '2px solid #eee',
            borderRadius: '16px',
            padding: '8px',
          }}>
            <span style={{ fontSize: '20px', padding: '8px' }}>🔍</span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: biryani within 2km with 4.2+ stars"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '15px',
                background: 'transparent',
                padding: '8px 0'
              }}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              style={{
                background: '#F45C2A',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                opacity: loading || !query.trim() ? 0.5 : 1
              }}
            >
              {loading ? '...' : 'Search'}
            </button>
          </div>

          {/* Quick pills */}
          <div style={{
            display: 'flex',
            gap: '8px',
            marginTop: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                style={{
                  padding: '6px 14px',
                  background: 'white',
                  border: '1px solid #eee',
                  borderRadius: '20px',
                  fontSize: '12px',
                  color: '#666',
                  cursor: 'pointer'
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Cuisine grid */}
      <div style={{ padding: '40px 24px', maxWidth: '900px', margin: '0 auto' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>
          Browse by cuisine
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '12px'
        }}>
          {cuisines.map((c) => (
            <button
              key={c.name}
              onClick={() => router.push(`/search?q=${encodeURIComponent(c.name)}`)}
              style={{
                background: 'white',
                border: '1px solid #eee',
                borderRadius: '16px',
                padding: '16px 8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
            >
              <span style={{ fontSize: '28px' }}>{c.emoji}</span>
              <span style={{ fontSize: '12px', fontWeight: '500', color: '#444' }}>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: '0 24px 60px', maxWidth: '900px', margin: '0 auto' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', textAlign: 'center' }}>
          How fOOdie works
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[
            { title: 'Type naturally', desc: 'Say "biryani within 2km with 4+ stars" just like you\'d tell a friend', emoji: '💬' },
            { title: 'AI finds matches', desc: 'Our AI parses your request and finds the best matching restaurants', emoji: '🤖' },
            { title: 'Order & enjoy', desc: 'Browse menus, add to cart and place your order in seconds', emoji: '🍽️' },
          ].map((item) => (
            <div key={item.title} style={{
              background: 'white',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid #eee',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{item.emoji}</div>
              <h4 style={{ fontWeight: '600', marginBottom: '8px', fontSize: '15px' }}>{item.title}</h4>
              <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.6' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}