import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

type ProductPageProps = {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

const backLinkClass =
  'inline-flex min-h-11 items-center gap-2 rounded-xl text-base font-medium text-indigo-700 transition-colors hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

const catalogLinkClass =
  'inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-600 px-5 text-base font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

const favoriteButtonClass =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 text-base font-semibold text-amber-900 transition-colors hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

const addFavoriteButtonClass =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-base font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

export default function ProductPage({ products, status, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (status === 'loading') {
    return <RequestState status="loading" />
  }

  if (status === 'error') {
    return <RequestState status="error" />
  }

  if (product === undefined) {
    return (
      <RequestState
        status="empty"
        message="Товар не найден"
        hint="Возможно, ссылка устарела или такого товара нет в каталоге."
      >
        <Link to="/" className={catalogLinkClass}>
          Перейти в каталог
        </Link>
      </RequestState>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <article className="mx-auto max-w-3xl space-y-5">
      <Link to="/" className={backLinkClass}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="m11 18-6-6 6-6" />
        </svg>
        <span>Назад в каталог</span>
      </Link>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <span className="inline-block max-w-full break-words rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
          {product.category}
        </span>

        <h1 className="mt-4 break-words text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          {product.title}
        </h1>

        <dl className="mt-7 border-t border-slate-100 pt-6">
          <dt className="text-sm font-medium text-slate-500">Цена</dt>
          <dd className="mt-1 text-3xl font-bold tabular-nums tracking-tight text-slate-900">{product.price}</dd>
        </dl>

        <div className="mt-7">
          <button
            type="button"
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(product.id)}
            className={isFavorite ? favoriteButtonClass : addFavoriteButtonClass}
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
        </div>
      </div>
    </article>
  )
}
