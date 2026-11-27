'use client'

import { useCart } from '@/store/cart'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Header() {
  const count = useCart(state => state.count())
  const router = useRouter()

  return (
    <header className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-[#1C1C1E]">
          f<span className="text-[#F45C2A]">OO</span>die
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-gray-500 hover:text-[#F45C2A]">
            Login
          </Link>
          <button
            onClick={() => router.push('/cart')}
            className="relative bg-[#F45C2A] text-white px-4 py-2 rounded-xl text-sm font-semibold"
          >
            🛒 Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}