// Author: Abhiram — lightweight static catalog (safe on serverless)
export type Book = {
  slug: string
  title: string
  author: string
  price: number
  currency: 'INR' | 'USD'
  rating: number
  isbn: string
  tags: string[]
  stock: number
  description: string
}

export const BOOKS: Book[] = [
  {
    slug: 'clean-code',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    price: 549,
    currency: 'INR',
    rating: 4.7,
    isbn: '978-0132350884',
    tags: ['software', 'craft', 'best-practices'],
    stock: 12,
    description: 'Timeless guidelines for writing code that ages well. Practical heuristics, smells, and refactoring moves.'
  },
  {
    slug: 'pragmatic-programmer',
    title: 'The Pragmatic Programmer (20th Anniversary)',
    author: 'Andrew Hunt, David Thomas',
    price: 599,
    currency: 'INR',
    rating: 4.8,
    isbn: '978-0135957059',
    tags: ['software', 'career', 'mindset'],
    stock: 8,
    description: 'Modern classics on thinking like a builder: debugging mindset, tracer bullets, orthogonality, and more.'
  },
  {
    slug: 'designing-data-intensive-applications',
    title: 'Designing Data‑Intensive Applications',
    author: 'Martin Kleppmann',
    price: 1099,
    currency: 'INR',
    rating: 4.9,
    isbn: '978-1449373320',
    tags: ['systems', 'databases', 'distributed'],
    stock: 5,
    description: 'A lucid tour of storage engines, stream processing, consistency, and the trade‑offs behind scalable data.'
  },
  {
    slug: 'introduction-to-algorithms',
    title: 'Introduction to Algorithms',
    author: 'Cormen, Leiserson, Rivest, Stein',
    price: 1399,
    currency: 'INR',
    rating: 4.6,
    isbn: '978-0262046305',
    tags: ['algorithms', 'theory', 'reference'],
    stock: 7,
    description: 'The canonical CLRS text: rigorous but readable coverage of the algorithms that matter.'
  },
  {
    slug: 'deep-learning',
    title: 'Deep Learning',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    price: 1499,
    currency: 'INR',
    rating: 4.5,
    isbn: '978-0262035613',
    tags: ['machine-learning', 'neural-nets'],
    stock: 6,
    description: 'Foundations of neural networks — from linear algebra through convolutional and sequence models.'
  },
  {
    slug: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 399,
    currency: 'INR',
    rating: 4.7,
    isbn: '978-0735211292',
    tags: ['self-improvement', 'psychology'],
    stock: 20,
    description: 'Tiny changes, remarkable results. A field guide for compounding improvements in daily systems.'
  },
  {
    slug: 'zero-to-one',
    title: 'Zero to One',
    author: 'Peter Thiel with Blake Masters',
    price: 349,
    currency: 'INR',
    rating: 4.3,
    isbn: '978-0804139298',
    tags: ['startups', 'business'],
    stock: 14,
    description: 'Notes on startups and building the future — challenge competition, seek secrets, and create monopolies.'
  },
  {
    slug: 'elon-musk-biography',
    title: 'Elon Musk',
    author: 'Walter Isaacson',
    price: 699,
    currency: 'INR',
    rating: 4.2,
    isbn: '978-1398527495',
    tags: ['biography', 'innovation'],
    stock: 9,
    description: 'A close‑up narrative of a polarizing builder: rockets, EVs, and the relentless push for new industries.'
  }
]

export function getBook(slug: string) {
  return BOOKS.find(b => b.slug === slug) || null
}
