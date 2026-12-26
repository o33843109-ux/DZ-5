import { Link, NavLink } from 'react-router-dom'

type NavigationProps = {
  favoritesCount: number
}

const navLinkBase =
  'inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-xl px-2 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:px-3'

function navLinkClass(isActive: boolean) {
  return `${navLinkBase} ${
    isActive ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
  }`
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-2 sm:px-6">
        <Link
          to="/"
          className="flex min-h-11 items-center gap-2 rounded-xl pr-1 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white sm:h-9 sm:w-9"
          >
            В
          </span>
          <span className="text-base font-bold tracking-tight sm:text-lg">Витрина</span>
        </Link>

        <nav aria-label="Основная навигация" className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
            Каталог
          </NavLink>

          <NavLink
            to="/favorites"
            aria-label={`Избранное, товаров: ${favoritesCount}`}
            className={({ isActive }) => navLinkClass(isActive)}
          >
            {({ isActive }) => (
              <>
                <span>Избранное</span>
                <span
                  className={`inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-sm font-semibold leading-5 ${
                    isActive ? 'bg-white text-indigo-700' : 'bg-indigo-100 text-indigo-700'
                  }`}
                >
                  {favoritesCount}
                </span>
              </>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
