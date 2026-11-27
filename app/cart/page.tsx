'use client'

import { useCart } from '@/store/cart'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CartPage() {
  const { items, updateQuantity, total, clearCart } = useCart()
  const router = useRouter()

  if (items.length === 0) return (
    <div style={{ minHeight: '100vh', background: '#FFF8F0' }}>

      {/* Navbar */}
      <nav style={{
        background: 'white',
        borderBottom: '1px solid #eee',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Link href="/" style={{ fontSize: '22px', fontWeight: 'bold', textDecoration: 'none', color: '#1C1C1E' }}>
          f<span style={{ color: '#F45C2A' }}>OO</span>die
        </Link>
      </nav>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 24px'
      }}>
        <p style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</p>
        <p style={{ color: '#888', fontSize: '16px', marginBottom: '24px' }}>Your cart is empty</p>
        <button
          onClick={() => router.push('/')}
          style={{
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
          Find Food
        </button>
      </div>
    </div>
  )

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
        <button
          onClick={() => router.back()}
          style={{
            background: 'none',
            border: '1px solid #eee',
            padding: '8px 16px',
            borderRadius: '12px',
            fontSize: '13px',
            color: '#666',
            cursor: 'pointer'
          }}
        >
          ← Back
        </button>
      </nav>

      {/* Content */}
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '24px' }}>

        <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1C1C1E', marginBottom: '8px' }}>
          Your Cart
        </h1>
        <p style={{ color: '#888', fontSize: '13px', marginBottom: '20px' }}>
          From: <span style={{ color: '#1C1C1E', fontWeight: '500' }}>{items[0].restaurantName}</span>
        </p>

        {/* Cart items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          {items.map(item => (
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
                <p style={{ fontSize: '14px', fontWeight: '600', color: '#1C1C1E', marginBottom: '4px' }}>
                  {item.name}
                </p>
                <p style={{ color: '#F45C2A', fontSize: '14px', fontWeight: 'bold', margin: 0 }}>
                  ₹{item.price * item.quantity}
                </p>
              </div>

              {/* Quantity controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '2px solid #eee',
                    background: 'white',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#666'
                  }}
                >
                  -
                </button>
                <span style={{ fontSize: '14px', fontWeight: '600', minWidth: '16px', textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: 'none',
                    background: '#F45C2A',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid #eee',
          marginBottom: '20px'
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#1C1C1E', marginBottom: '16px' }}>
            Order Summary
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#888', marginBottom: '8px' }}>
            <span>Subtotal</span>
            <span>₹{total()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#888', marginBottom: '16px' }}>
            <span>Delivery fee</span>
            <span>₹30</span>
          </div>
          <div style={{
            borderTop: '1px solid #eee',
            paddingTop: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '16px',
            fontWeight: 'bold',
            color: '#1C1C1E'
          }}>
            <span>Total</span>
            <span>₹{total() + 30}</span>
          </div>
        </div>

        {/* Place order */}
        <button
          onClick={() => {
            alert('Order placed successfully! 🎉')
            clearCart()
            router.push('/')
          }}
          style={{
            width: '100%',
            background: '#F45C2A',
            color: 'white',
            border: 'none',
            padding: '16px',
            borderRadius: '16px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Place Order · ₹{total() + 30}
        </button>

      </div>
    </div>
  )
}