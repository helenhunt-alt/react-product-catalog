import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="break-words text-sm text-slate-600">{product.category}</p>
      <h2 className="break-words text-lg font-semibold">{product.title}</h2>
      <p className="mt-auto text-xl font-bold text-teal-800">{product.price}</p>
    </article>
  )
}
