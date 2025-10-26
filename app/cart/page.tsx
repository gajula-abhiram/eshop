'use client'
import Link from 'next/link'
import { useCart, useCartLookup } from '@/lib/cart'
import { useState } from 'react'

export default function CartPage() {
  const { state, setQty, remove, clear, totalItems, totalPriceINR } = useCart()
  const { bookOf } = useCartLookup()
  const [placing, setPlacing] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  async function checkout() {
    setPlacing(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ items: state.items })
      })
      const data = await res.json()
      setOrderId(data.orderId as string)
      clear()
    } catch (e) {
      alert('Checkout failed. Please try again.')
    } finally {
      setPlacing(false)
    }
  }

  return (
    <section>
      <h1>Cart</h1>
      {state.items.length === 0 && !orderId && (
        <p className="small">Empty cart. <Link className="btn" href="/books">Browse books</Link></p>
      )}
      {orderId && (
        <div className="card" style={{marginBottom: 16}}>
          <p>✅ Order placed successfully.</p>
          <p className="small">Order Id: <span className="mono">{orderId}</span></p>
          <Link className="btn" href="/books">Continue shopping</Link>
        </div>
      )}
      {state.items.length > 0 && (
        <>
          <table className="table">
            <thead>
              <tr><th>Book</th><th>Qty</th><th>Price (₹)</th><th>Subtotal (₹)</th><th></th></tr>
            </thead>
            <tbody>
              {state.items.map((it) => {
                const b = bookOf(it.slug)
                if (!b) return null
                const subtotal = b.price * it.qty
                return (
                  <tr key={it.slug}>
                    <td>
                      <div style={{display:'flex', flexDirection:'column'}}>
                        <strong>{b.title}</strong>
                        <span className="small">{b.author}</span>
                        <span className="small mono">ISBN: {b.isbn}</span>
                      </div>
                    </td>
                    <td>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={it.qty}
                        onChange={e => setQty(it.slug, Number(e.target.value))}
                        className="input"
                        style={{width: 80}}
                      />
                    </td>
                    <td>{b.price.toLocaleString('en-IN')}</td>
                    <td>{subtotal.toLocaleString('en-IN')}</td>
                    <td><button className="btn warn" onClick={() => remove(it.slug)}>Remove</button></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop: 12}}>
            <div className="small">Items: {totalItems}</div>
            <div style={{display:'flex', alignItems:'center', gap: 12}}>
              <strong>Total: ₹ {totalPriceINR.toLocaleString('en-IN')}</strong>
              <button className="btn primary" disabled={placing} onClick={checkout}>
                {placing ? 'Placing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
