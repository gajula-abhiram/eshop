'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BOOKS } from '@/lib/books'
import BookCard from '@/components/BookCard'

export default function BooksPage() {
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onSlash = (e: KeyboardEvent) => { if (e.key === '/') { e.preventDefault(); inputRef.current?.focus() } }
    window.addEventListener('keydown', onSlash)
    return () => window.removeEventListener('keydown', onSlash)
  }, [])

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return BOOKS
    return BOOKS.filter(b =>
      b.title.toLowerCase().includes(s) ||
      b.author.toLowerCase().includes(s) ||
      b.tags.some(t => t.toLowerCase().includes(s)) ||
      b.isbn.toLowerCase().includes(s)
    )
  }, [q])

  return (
    <section>
      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom: 16}}>
        <input ref={inputRef} className="input" placeholder="Search by title, author, tag, or ISBN" value={q} onChange={e => setQ(e.target.value)} />
        <span className="small">Showing {filtered.length} / {BOOKS.length}</span>
      </div>
      <div className="grid">
        {filtered.map(b => <BookCard key={b.slug} book={b} />)}
      </div>
    </section>
  )
}
