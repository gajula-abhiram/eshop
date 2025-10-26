'use client'
import Link from 'next/link'
import { Book } from '@/lib/books'
import { useCart } from '@/lib/cart'

export default function BookCard({ book }: { book: Book }) {
  const { add } = useCart()
  return (
    <div className="card">
      <div className="small tag" title={book.tags.join(', ')}>⭐ {book.rating.toFixed(1)} · {book.author}</div>
      <h3 style={{margin:'10px 0 6px 0'}}>{book.title}</h3>
      <div className="small mono">ISBN: {book.isbn}</div>
      <p className="small" style={{minHeight: 54}}>{book.description}</p>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop: 8}}>
        <div className="price">₹ {book.price.toLocaleString('en-IN')}</div>
        <div style={{display:'flex', gap:8}}>
          <button className="btn" onClick={() => add(book.slug, 1)}>Add</button>
          <Link className="btn" href={`/books/${book.slug}`}>View</Link>
        </div>
      </div>
    </div>
  )
}
