import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { LoadStatus, Product, ProductsResponse } from './types'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    let isCancelled = false

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL)

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`)
        }

        const data: ProductsResponse = await response.json()

        if (!Array.isArray(data.products)) {
          throw new Error('Unexpected response format')
        }

        const loadedProducts: Product[] = data.products.map((product) => ({
          id: product.id,
          title: product.title,
          category: product.category,
          price: product.price,
        }))

        if (!isCancelled) {
          setProducts(loadedProducts)
          setStatus('ready')
        }
      } catch {
        if (!isCancelled) {
          setStatus('error')
        }
      }
    }

    void loadProducts()

    return () => {
      isCancelled = true
    }
  }, [])

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId],
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favoriteIds.length} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-4 text-sm text-slate-500 sm:px-6">
          <p>Учебный проект «Каталог товаров»</p>
          <p>Источник данных: DummyJSON</p>
        </div>
      </footer>
    </div>
  )
}
