import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../../lib/prisma'
export async function POST(request: NextRequest) {
  console.log('API KEY:', process.env.ANTHROPIC_API_KEY)
  // ... rest of your code
}
export async function GET() {
  try {
    const restaurants = await prisma.restaurant.findMany({
      orderBy: { avgRating: 'desc' }
    })
    return NextResponse.json(restaurants)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    )
  }
}