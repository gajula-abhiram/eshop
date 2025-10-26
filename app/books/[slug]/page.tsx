import { notFound } from 'next/navigation'
import { getBook } from '@/lib/books'
import AddToCart from './parts/AddToCart'

type Params = { params: { slug: string } }

export function generateMetadata({ params }: Params) {
  const b = getBook(params.slug)
  if (!b) return { title: 'Book not found' }
  return { title: `${b.title} — Abhiram Books`, description: b.description }
}

export default function BookDetail({ params }: Params) {
  const book = getBook(params.slug)
  if (!book) notFound()

  return (
    <article className="card" style={{padding: 24}}>
      <div className="small tag">By {book.author}</div>
      <h1 style={{margin:'6px 0 8px 0'}}>{book.title}</h1>
      <div className="small mono">ISBN: {book.isbn}</div>
      <p style={{maxWidth: 720}}>{book.description}</p>
      <div style={{display:'flex', gap: 16, alignItems:'center', marginTop: 16}}>
        <div className="price">₹ {book.price.toLocaleString('en-IN')}</div>
        <AddToCart slug={book.slug} />
      </div>
      <hr className="sep" />
      <div className="small">Tags: {book.tags.join(' · ')}</div>
      <div className="small">Rating: {book.rating.toFixed(1)} / 5</div>
      <div className="small">Stock: {book.stock}</div>
    </article>
  )
}
