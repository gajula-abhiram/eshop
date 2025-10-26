'use client'
import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { BOOKS, getBook } from './books'

type CartItem = { slug: string; qty: number }
type CartState = { items: CartItem[] }

type Action =
  | { type: 'ADD'; slug: string; qty?: number }
  | { type: 'REMOVE'; slug: string }
  | { type: 'SET'; slug: string; qty: number }
  | { type: 'CLEAR' }

function reduce(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'ADD': {
      const idx = state.items.findIndex(i => i.slug === action.slug)
      const qty = action.qty ?? 1
      if (idx >= 0) {
        const items = [...state.items]
        items[idx] = { ...items[idx], qty: Math.min(items[idx].qty + qty, 99) }
        return { items }
      }
      return { items: [...state.items, { slug: action.slug, qty }] }
    }
    case 'REMOVE':
      return { items: state.items.filter(i => i.slug !== action.slug) }
    case 'SET': {
      const items = state.items.map(i => i.slug === action.slug ? { ...i, qty: Math.max(0, Math.min(99, action.qty)) } : i)
      return { items: items.filter(i => i.qty > 0) }
    }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

const CartCtx = createContext<{
  state: CartState,
  add: (slug: string, qty?: number) => void,
  setQty: (slug: string, qty: number) => void,
  remove: (slug: string) => void,
  clear: () => void,
  totalItems: number,
  totalPriceINR: number,
} | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reduce, undefined, () => {
    if (typeof window === 'undefined') return { items: [] }
    try {
      const raw = localStorage.getItem('abhiram_cart_v1')
      return raw ? JSON.parse(raw) as CartState : { items: [] }
    } catch { return { items: [] } }
  })

  useEffect(() => {
    try { localStorage.setItem('abhiram_cart_v1', JSON.stringify(state)) } catch {}
  }, [state])

  const derived = useMemo(() => {
    let totalItems = 0, totalPriceINR = 0
    for (const it of state.items) {
      const b = getBook(it.slug)
      if (!b) continue
      totalItems += it.qty
      const price = b.currency === 'USD' ? Math.round(b.price * 84) : b.price
      totalPriceINR += price * it.qty
    }
    return { totalItems, totalPriceINR }
  }, [state])

  const api = useMemo(() => ({
    state,
    add: (slug: string, qty = 1) => dispatch({ type: 'ADD', slug, qty }),
    setQty: (slug: string, qty: number) => dispatch({ type: 'SET', slug, qty }),
    remove: (slug: string) => dispatch({ type: 'REMOVE', slug }),
    clear: () => dispatch({ type: 'CLEAR' }),
    totalItems: derived.totalItems,
    totalPriceINR: derived.totalPriceINR,
  }), [state, derived])

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>
}

export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

export function useCartLookup() {
  return {
    bookOf(slug: string) { return getBook(slug) },
    books: BOOKS
  }
}
