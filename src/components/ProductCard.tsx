import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  showDetailsLink?: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  showDetailsLink = true,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="break-words text-sm text-slate-600">{product.category}</p>
      <h2 className="break-words text-lg font-semibold">{product.title}</h2>
      <p className="mt-auto text-xl font-bold text-teal-800">{product.price}</p>
      <div className="flex flex-col gap-3 border-t border-slate-100 pt-4">
        {showDetailsLink && (
          <Link
            to={`/products/${product.id}`}
            className="font-medium text-teal-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            Подробнее
          </Link>
        )}
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className={isFavorite
            ? 'rounded-lg border border-teal-700 bg-teal-50 px-3 py-2 text-sm font-medium text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700'
            : 'rounded-lg bg-teal-700 px-3 py-2 text-sm font-medium text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700'}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}
