import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { LoadStatus, Product } from '../types'

type CatalogPageProps = {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [appliedQuery, setAppliedQuery] = useState('')

  const normalizedQuery = appliedQuery.toLowerCase()
  const visibleProducts =
    normalizedQuery === ''
      ? products
      : products.filter((product) => product.title.toLowerCase().includes(normalizedQuery))

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-5 py-7 text-white shadow-sm sm:px-8 sm:py-9">
        <p className="text-sm font-medium text-indigo-100">Каталог · DummyJSON</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Каталог товаров</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-indigo-50">
          Найдите товар по названию, откройте карточку, чтобы узнать подробности, и сохраните лучшее в избранное.
        </p>
      </section>

      <SearchForm hasActiveSearch={appliedQuery !== ''} onSearch={setAppliedQuery} />

      {status === 'ready' && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="break-words text-base font-medium text-slate-800">
            {appliedQuery === ''
              ? `Все товары: ${products.length}`
              : `Результаты по запросу «${appliedQuery}»: ${visibleProducts.length}`}
          </p>
          {appliedQuery !== '' && (
            <p className="text-sm text-slate-600">Поиск по названию, без учёта регистра</p>
          )}
        </div>
      )}

      {status === 'loading' && <RequestState status="loading" />}
      {status === 'error' && <RequestState status="error" />}
      {status === 'ready' && visibleProducts.length === 0 && <RequestState status="empty" />}
      {status === 'ready' && visibleProducts.length > 0 && (
        <ProductList products={visibleProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </div>
  )
}
