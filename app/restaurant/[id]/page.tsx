'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/store/cart'
import { useRouter } from 'next/navigation'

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

const mockMenu = [
  { id: 1, name: 'Chicken Biryani', description: 'Aromatic basmati rice with tender chicken', price: 280, category: 'Biryani', isVeg: false },
  { id: 2, name: 'Mutton Biryani', description: 'Slow cooked mutton with fragrant spices', price: 350, category: 'Biryani', isVeg: false },
  { id: 3, name: 'Veg Biryani', description: 'Fresh vegetables with saffron rice', price: 220, category: 'Biryani', isVeg: true },
  { id: 4, name: 'Raita', description: 'Cooling yogurt with cucumber', price: 60, category: 'Sides', isVeg: true },
  { id: 5, name: 'Shorba', description: 'Rich aromatic soup', price: 80, category: 'Sides', isVeg: false },
]

export default function RestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [loading, setLoading] = useState(true)
  const addItem = useCart(state => state.addItem)
  const count = useCart(state => state.count())
  const router = useRouter()

  useEffect(() => {
    fetch('/api/restaurants')
      .then(res => res.json())
      .then(data => {
        const found = data.find((r: Restaurant) => r.id === parseInt(id))
        setRestaurant(found || null)
        setLoading(false)
      })
  }, [id])

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#888' }}>Loading...</p>
    </div>
  )

  if (!restaurant) return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#888' }}>Restaurant not found</p>
    </div>
  )

  const categories = [...new Set(mockMenu.map(item => item.category))]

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
        <Link href="/" style={{ fontSize: '22px', fontWeight: 'bold', textDecoration: 'none', color: '#1C1C1E' }}>
          f<span style={{ color: '#F45C2A' }}>OO</span>die
        </Link>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Link href="/login" style={{ fontSize: '14px', color: '#888', textDecoration: 'none' }}>Login</Link>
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
            🛒 Cart {count > 0 && `(${count})`}
          </button>
        </div>
      </nav>

      {/* Hero image */}
      <img
        src={restaurant.imageUrl}
        alt={restaurant.name}
        style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
      />

      {/* Content */}
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>

        {/* Restaurant info */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
          border: '1px solid #eee'
        }}>
          <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1C1C1E', marginBottom: '6px' }}>
            {restaurant.name}
          </h1>
          <p style={{ color: '#888', fontSize: '13px', marginBottom: '12px' }}>
            {restaurant.cuisineTypes.join(' · ')}
          </p>
          <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#666', marginBottom: '8px' }}>
            <span style={{ color: '#F45C2A', fontWeight: 'bold' }}>⭐ {restaurant.avgRating}</span>
            <span>🚴 ₹{restaurant.deliveryFee} delivery</span>
            <span>{restaurant.isOpen ? '🟢 Open now' : '🔴 Closed'}</span>
          </div>
          <p style={{ color: '#aaa', fontSize: '12px' }}>{restaurant.address}</p>
        </div>

        {/* Menu */}
        {categories.map(category => (
          <div key={category} style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '17px', fontWeight: '600', color: '#1C1C1E', marginBottom: '12px' }}>
              {category}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {mockMenu
                .filter(item => item.category === category)
                .map(item => (
                  <div
                    key={item.id}
                    style={{
                      background: 'white',
                      borderRadius: '14px',
                      padding: '16px',
                      border: '1px solid #eee',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          border: `2px solid ${item.isVeg ? '#22c55e' : '#ef4444'}`,
                          display: 'inline-block',
                          flexShrink: 0
                        }} />
                        <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#1C1C1E', margin: 0 }}>
                          {item.name}
                        </h3>
                      </div>
                      <p style={{ color: '#aaa', fontSize: '12px', marginBottom: '6px', paddingLeft: '18px' }}>
                        {item.description}
                      </p>
                      <p style={{ color: '#F45C2A', fontWeight: 'bold', fontSize: '14px', paddingLeft: '18px', margin: 0 }}>
                        ₹{item.price}
                      </p>
                    </div>
                    <button
                      onClick={() => addItem({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        quantity: 1,
                        restaurantId: restaurant.id,
                        restaurantName: restaurant.name
                      })}
                      style={{
                        marginLeft: '16px',
                        background: '#F45C2A',
                        color: 'white',
                        border: 'none',
                        padding: '8px 18px',
                        borderRadius: '10px',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        flexShrink: 0
                      }}
                    >
                      Add
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}