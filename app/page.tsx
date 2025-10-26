import Link from 'next/link'

export default function HomePage() {
  return (
    <section className="hero">
      <div>
        <h1>Bookstack, but tiny. Built by <span className="tag">Abhiram</span></h1>
        <p className="small" style={{maxWidth: 640}}>
          A minimal e‑commerce for books with App Router. No databases, no placeholders, no fluff.
          Client‑side cart with localStorage, and a mock checkout API that returns an order id.
        </p>
        <div style={{display:'flex', gap:12, marginTop:12}}>
          <Link className="btn primary" href="/books">Browse Books</Link>
          <Link className="btn" href="/cart">View Cart</Link>
        </div>
        <hr className="sep" />
        <p className="small">Tip: Press <span className="kbd">/</span> to focus the search on the books page.</p>
      </div>
      <div className="card">
        <h3>Tech choices</h3>
        <ul className="small">
          <li>Next.js App Router</li>
          <li>Serverless‑safe (static catalog, route handler for checkout)</li>
          <li>Zero env vars, deploys cleanly on Vercel</li>
        </ul>
      </div>
    </section>
  )
}
