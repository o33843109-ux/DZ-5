import { Link } from 'react-router-dom'
import type { Product } from '../types'

type ProductCardProps = {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (productId: number) => void
}

const favoriteButtonClass =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

const addFavoriteButtonClass =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      <span className="mb-3 max-w-full self-start break-words rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
        {product.category}
      </span>

      <h2 className="break-words text-lg font-semibold leading-snug text-slate-900">
        <Link
          to={`/products/${product.id}`}
          className="rounded-sm transition-colors hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          {product.title}
        </Link>
      </h2>

      <div className="mt-auto pt-5">
        <p className="text-sm font-medium text-slate-500">Цена</p>
        <p className="mt-0.5 text-2xl font-bold tabular-nums tracking-tight text-slate-900">{product.price}</p>
      </div>

      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(product.id)}
        className={`mt-4 ${isFavorite ? favoriteButtonClass : addFavoriteButtonClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill={isFavorite ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path d="M12 3.6l2.6 5.27 5.82.85-4.21 4.1.99 5.79L12 16.87 6.8 19.61l.99-5.79-4.21-4.1 5.82-.85L12 3.6z" />
        </svg>
        <span>{isFavorite ? 'Убрать из избранного' : 'В избранное'}</span>
      </button>
    </article>
  )
}
