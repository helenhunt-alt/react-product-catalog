import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product, RequestStatus } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery),
  )

  return (
    <section>
      <h1 className="text-3xl font-bold">Каталог товаров</h1>
      <p className="mb-6 mt-2 text-slate-600">Поиск товаров по названию</p>
      <div className="space-y-5">
        <SearchForm onSearch={setSearchQuery} />
        <RequestState status={status} />
        {status === 'ready' && (
          visibleProducts.length === 0 ? (
            <p className="rounded-lg bg-white p-4">Ничего не найдено</p>
          ) : (
            <ProductList
              products={visibleProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          )
        )}
      </div>
    </section>
  )
}
