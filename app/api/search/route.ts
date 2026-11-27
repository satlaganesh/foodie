import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { prisma } from '@/lib/prisma'

type SearchFilters = {
  dish: string | null
  cuisine: string | null
  maxDistanceKm: number | null
  minRating: number | null
  maxDeliveryFee: number | null
  isVeg: boolean | null
  openOnly: boolean
}

const groq = process.env.GROQ_API_KEY
  ? new Groq({ apiKey: process.env.GROQ_API_KEY })
  : null

const systemPrompt = `You are a food ordering app search parser for Hyderabad, India.
Extract search filters from the user's natural language input.
Return ONLY a valid JSON object with exactly these fields:
{
  "dish": string or null,
  "cuisine": string or null,
  "maxDistanceKm": number or null,
  "minRating": number or null,
  "maxDeliveryFee": number or null,
  "isVeg": boolean or null,
  "openOnly": boolean
}
No explanation. No markdown. No backticks. Just raw JSON.`

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()

    if (!query) {
      return NextResponse.json(
        { error: 'Query is required' },
        { status: 400 }
      )
    }

    // Step 1 — Send to Groq when configured
    let rawText = '{}'
    if (groq) {
      try {
        const completion = await groq.chat.completions.create({
          model: 'llama-3.1-8b-instant',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: query }
          ],
          temperature: 0.1
        })
        rawText = completion.choices[0]?.message?.content || '{}'
        console.log('Groq response:', rawText)
      } catch (error) {
        console.error('Groq search parsing failed:', error)
      }
    }

    // Step 2 — Parse JSON
    let filters: SearchFilters = {
      dish: null,
      cuisine: null,
      maxDistanceKm: null,
      minRating: null,
      maxDeliveryFee: null,
      isVeg: null,
      openOnly: false
    }
    try {
      const cleaned = rawText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim()
      filters = JSON.parse(cleaned)
    } catch {
      console.log('Could not parse filters')
      filters = {
        dish: null,
        cuisine: null,
        maxDistanceKm: null,
        minRating: null,
        maxDeliveryFee: null,
        isVeg: null,
        openOnly: false
      }
    }

    console.log('Parsed filters:', filters)

    // Step 3 — Build database query
    const where: {
      avgRating?: { gte: number }
      isOpen?: true
      deliveryFee?: { lte: number }
      OR?: Array<Record<string, unknown>>
    } = {}

    if (filters.minRating) {
      where.avgRating = { gte: filters.minRating }
    }

    if (filters.openOnly === true) {
      where.isOpen = true
    }

    if (filters.maxDeliveryFee) {
      where.deliveryFee = { lte: filters.maxDeliveryFee }
    }

    if (filters.cuisine || filters.dish) {
      const searchTerm = (filters.cuisine || filters.dish) as string
      where.OR = [
        { cuisineTypes: { has: searchTerm } },
        { name: { contains: searchTerm, mode: 'insensitive' } }
      ]
    }

    // Step 4 — Query database
    let results = await prisma.restaurant.findMany({
      where,
      orderBy: { avgRating: 'desc' }
    })

    // Step 5 — Fallback if no results
    let isFallback = false
    if (results.length === 0) {
      results = await prisma.restaurant.findMany({
        orderBy: { avgRating: 'desc' },
        take: 5
      })
      isFallback = true
    }

    return NextResponse.json({
      filters,
      results,
      isFallback,
      total: results.length
    })

  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}