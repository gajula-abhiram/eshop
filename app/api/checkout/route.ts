import { NextResponse } from 'next/server'

export const runtime = 'nodejs' // explicit: ensure serverless function on Vercel

export async function POST(req: Request) {
  const body = await req.json().catch(() => null) as { items?: { slug: string, qty: number }[] } | null
  if (!body || !Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ error: 'No items' }, { status: 400 })
  }
  // In real life, validate slugs, prices, create payment intent, etc.
  const orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`
  return NextResponse.json({ ok: true, orderId })
}
