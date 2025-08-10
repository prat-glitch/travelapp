import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Tools that build what you imagine</h1>
          <p className="mt-4 text-lg text-gray-600">
            Shop reliable tools, fasteners, electrical, plumbing, and paint. Fair prices. Fast shipping.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/catalog" className="rounded bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700">Shop Catalog</Link>
            <a href="#featured" className="rounded border px-5 py-2.5 hover:bg-gray-50">Browse Featured</a>
          </div>
        </div>
        <div className="relative h-64 rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400 md:h-96">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.3),transparent_40%)]"></div>
        </div>
      </div>

      <div id="featured" className="mt-16">
        <h2 className="text-2xl font-semibold">Featured categories</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {['tools','fasteners','electrical','plumbing','paint','safety'].map((c) => (
            <div key={c} className="rounded-lg border p-4 text-center capitalize text-gray-700">{c}</div>
          ))}
        </div>
      </div>
    </section>
  )
}