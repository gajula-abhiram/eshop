'use client'
import { useCart } from '@/lib/cart'

export default function AddToCart({ slug }: { slug: string }) {
  const { add } = useCart()
  return <button className="btn primary" onClick={() => add(slug, 1)}>Add to cart</button>
}
