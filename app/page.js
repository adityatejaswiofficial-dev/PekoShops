"use client"
import { useState, useEffect } from "react"

export default function Home() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products")
        const data = await res.json()
        setProducts(data)
      } catch (error) {
        console.error("Failed to load products", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleSearch = async () => {
    setIsLoading(true)
    const res = await fetch("/api/products")
    const data = await res.json()
    const results = data.filter(item => {
      return item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase()) || item.category.toLowerCase().includes(searchQuery.toLowerCase())
    })
    setProducts(results)
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <input onChange={e => setSearchQuery(e.target.value)} className="w-full rounded-full px-4 py-2 my-4 bg-slate-800 text-slate-300 placeholder:text-slate-500 border border-slate-600 focus:ring-2 focus:ring-blue-500 focus:outline-none" type="text" value={searchQuery} placeholder="Search products..." />
        <button className="px-4 py-2 mb-4 rounded-full bg-slate-800 text-slate-300 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500" onClick={handleSearch}>
          Search
        </button>

        {isLoading ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center text-slate-300 shadow-xl shadow-black/20">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center text-slate-300 shadow-xl shadow-black/20">
            No products are available right now.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article
                key={product._id}
                className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-slate-700"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-800">
                  <img
                    src={product.image || "/placeholder-image.png"}
                    alt={product.title}
                    className="h-full w-full object-cover object-center transition duration-300 hover:scale-105"
                  />
                </div>
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs uppercase tracking-[0.25em] text-sky-300">
                      {product.category || "Uncategorized"}
                    </p>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">
                      ${product.price?.toFixed(2) ?? "0.00"}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">{product.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-400 line-clamp-3">
                      {product.description || "No description available."}
                    </p>
                  </div>
                  <button className="w-full rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
