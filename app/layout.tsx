import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import Providers from './providers'

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: 'Abhiram Books — Minimal Next.js E‑Commerce',
  description: 'A clean, serverless‑ready book store built by Abhiram using Next.js App Router.',
  authors: [{ name: 'Abhiram' }],
  creator: 'Abhiram',
  applicationName: 'Abhiram Books',
  keywords: ['Books', 'E‑commerce', 'Next.js', 'Abhiram'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <nav className="nav">
            <div className="brand">
              <Link href="/">📚 Abhiram Books</Link>
              &nbsp;&nbsp;<span className="badge mono">App Router</span>
            </div>
            <div style={{ display:'flex', gap:12, alignItems:'center' }}>
              <Link className="btn" href="/books">Browse</Link>
              <Link className="btn" href="/cart">Cart</Link>
            </div>
          </nav>
          <main className="container">{children}</main>
          <footer className="footer small">
            © {new Date().getFullYear()} Abhiram — Built with Next.js App Router. No placeholders. All code hand‑assembled.
          </footer>
        </Providers>
      </body>
    </html>
  )
}
