import { useMemo, useState } from 'react'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Catalog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const categories = useMemo(() => ['all', ...Array.from(new Set(products.map((p) => p.category)))], [])

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = category === 'all' || p.category === category
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCat && matchesSearch
    })
  }, [search, category])

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h2 className="text-2xl font-semibold">Catalog</h2>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded border px-3 py-2 sm:w-80"
        />
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded border px-3 py-2">
            {categories.map((c) => (
              <option key={c} value={c} className="capitalize">{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}