import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product, ProductsResponse, RequestStatus } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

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

  function toggleFavorite(id: number) {
    setFavoriteIds((current) => {
      if (current.includes(id)) {
        return current.filter((favoriteId) => favoriteId !== id)
      }

      return [...current, id]
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoriteCount={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={
            <CatalogPage
              products={products}
              status={status}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          } />
          <Route path="/favorites" element={
            <FavoritesPage
              products={products}
              status={status}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          } />
          <Route path="/products/:id" element={
            <ProductPage
              products={products}
              status={status}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
