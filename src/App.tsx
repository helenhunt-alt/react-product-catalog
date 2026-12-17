import { useEffect, useState } from 'react'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'
import type { Product, ProductsResponse, RequestStatus } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data: ProductsResponse = await response.json()
        setProducts(data.products)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }

    void loadProducts()
  }, [])

  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery),
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold">Каталог товаров</h1>
        <p className="mb-6 mt-2 text-slate-600">Поиск товаров по названию</p>
        <div className="space-y-5">
          <SearchForm onSearch={setSearchQuery} />
          <RequestState status={status} />
          {status === 'ready' && (
            visibleProducts.length === 0 ? (
              <p className="rounded-lg bg-white p-4">Ничего не найдено</p>
            ) : (
              <ProductList products={visibleProducts} />
            )
          )}
        </div>
      </main>
    </div>
  )
}
