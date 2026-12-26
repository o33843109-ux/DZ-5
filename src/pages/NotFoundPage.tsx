import { Link } from 'react-router-dom'

const catalogLinkClass =
  'mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-600 px-5 text-base font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm sm:px-8 sm:py-16">
      <p className="text-5xl font-extrabold tracking-tight text-indigo-600 sm:text-6xl">404</p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Маршрут не найден</h1>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-slate-600">
        Такой страницы нет. Проверьте адрес или вернитесь к каталогу товаров.
      </p>
      <Link to="/" className={catalogLinkClass}>
        Вернуться в каталог
      </Link>
    </section>
  )
}
