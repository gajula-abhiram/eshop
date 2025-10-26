import { BOOKS } from '@/lib/books'

export default function sitemap() {
  const base = 'https://example.com'
  const routes = ['', '/books', '/cart'].map(p => ({
    url: base + p,
    lastModified: new Date(),
  }))
  const bookRoutes = BOOKS.map(b => ({
    url: `${base}/books/${b.slug}`,
    lastModified: new Date(),
  }))
  return [...routes, ...bookRoutes]
}
