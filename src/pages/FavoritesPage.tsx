import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { LoadStatus, Product } from '../types'

type FavoritesPageProps = {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

const catalogLinkClass =
  'inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-600 px-5 text-base font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-indigo-700">Подборка</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Избранное</h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
          Товары, которые вы добавили в избранное. Список хранится до перезагрузки страницы.
        </p>
      </header>

      {status === 'loading' && <RequestState status="loading" />}
      {status === 'error' && <RequestState status="error" />}

      {status === 'ready' && favoriteProducts.length === 0 && (
        <RequestState
          status="empty"
          message="В избранном пока ничего нет"
          hint="Отметьте понравившиеся товары в каталоге — они появятся здесь."
        >
          <Link to="/" className={catalogLinkClass}>
            Перейти в каталог
          </Link>
        </RequestState>
      )}

      {status === 'ready' && favoriteProducts.length > 0 && (
        <>
          <p className="text-base font-medium text-slate-800">Товаров в избранном: {favoriteProducts.length}</p>
          <ProductList products={favoriteProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
        </>
      )}
    </div>
  )
}
