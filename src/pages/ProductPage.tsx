import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import RequestState from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface ProductPageProps {
  products: Product[]
  status: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  return (
    <section className="max-w-2xl space-y-5">
      <h1 className="text-3xl font-bold">{status === 'ready' && !product ? 'Товар не найден' : 'Товар'}</h1>
      <RequestState status={status} />
      {status === 'ready' && product && (
        <ProductCard
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          showDetailsLink={false}
          onToggleFavorite={onToggleFavorite}
        />
      )}
      <Link to="/" className="inline-block font-medium text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-teal-700">
        Вернуться в каталог
      </Link>
    </section>
  )
}
