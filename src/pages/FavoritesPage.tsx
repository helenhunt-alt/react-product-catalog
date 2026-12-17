import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold">Избранное</h1>
      <RequestState status={status} />
      {status === 'ready' && (
        favoriteProducts.length === 0 ? (
          <p className="rounded-lg bg-white p-4">В избранном пока ничего нет</p>
        ) : (
          <ProductList
            products={favoriteProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        )
      )}
    </section>
  )
}
