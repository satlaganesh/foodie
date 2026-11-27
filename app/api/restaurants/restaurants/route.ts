import { NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'

export async function POST() {
  console.log('API KEY:', process.env.ANTHROPIC_API_KEY)
  // ... rest of your code
}
export async function GET() {
  try {
    const restaurants = await prisma.restaurant.findMany({
      orderBy: { avgRating: 'desc' }
    })
    return NextResponse.json(restaurants)
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    )
  }
}