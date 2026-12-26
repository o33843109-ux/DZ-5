import type { ReactNode } from 'react'

type RequestStateKind = 'loading' | 'error' | 'empty'

type RequestStateProps = {
  status: RequestStateKind
  message?: string
  hint?: string
  children?: ReactNode
}

const defaultContent: Record<RequestStateKind, { message: string; hint: string }> = {
  loading: {
    message: 'Загрузка товаров…',
    hint: 'Подождите немного — список товаров уже загружается.',
  },
  error: {
    message: 'Не удалось загрузить товары',
    hint: 'Проверьте подключение к интернету и обновите страницу.',
  },
  empty: {
    message: 'Ничего не найдено',
    hint: 'Попробуйте изменить запрос или сбросить поиск.',
  },
}

export default function RequestState({ status, message, hint, children }: RequestStateProps) {
  const defaults = defaultContent[status]
  const text = message ?? defaults.message
  const description = hint ?? defaults.hint
  const isError = status === 'error'

  const containerClass = isError
    ? 'rounded-2xl border border-red-200 bg-red-50/40 px-5 py-12 text-center shadow-sm sm:px-8 sm:py-16'
    : 'rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm sm:px-8 sm:py-16'

  const messageClass = isError
    ? 'text-lg font-semibold text-red-800 sm:text-xl'
    : 'text-lg font-semibold text-slate-900 sm:text-xl'

  return (
    <section role={isError ? 'alert' : 'status'} className={containerClass}>
      <div className="flex justify-center" aria-hidden="true">
        {status === 'loading' && (
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          </span>
        )}

        {status === 'error' && (
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-700">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7"
            >
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
            </svg>
          </span>
        )}

        {status === 'empty' && (
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </span>
        )}
      </div>

      <p className={`mt-4 ${messageClass}`}>{text}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">{description}</p>

      {children !== undefined && <div className="mt-6 flex justify-center">{children}</div>}
    </section>
  )
}
