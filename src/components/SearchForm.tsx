import { useState } from 'react'
import type { FormEvent } from 'react'

type SearchFormProps = {
  hasActiveSearch: boolean
  onSearch: (query: string) => void
}

const inputId = 'product-search'
const errorId = 'product-search-error'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200'

const inputErrorClass =
  'w-full rounded-xl border border-red-500 bg-red-50/30 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-200'

const primaryButtonClass =
  'inline-flex min-h-12 flex-1 items-center justify-center rounded-xl bg-indigo-600 px-5 text-base font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:flex-none'

const secondaryButtonClass =
  'inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:flex-none'

export default function SearchForm({ hasActiveSearch, onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const canReset = value !== '' || hasActiveSearch

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedValue = value.trim()

    if (trimmedValue.length === 0) {
      setError('Введите название товара')
      return
    }

    if (trimmedValue.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(trimmedValue)
  }

  function handleReset() {
    setValue('')
    setError('')
    onSearch('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      role="search"
      aria-label="Поиск товаров по названию"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-800">
            Название товара
          </label>
          <input
            id={inputId}
            name="query"
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Например, Mascara или Apple"
            autoComplete="off"
            enterKeyHint="search"
            aria-invalid={error !== '' ? true : undefined}
            aria-describedby={error !== '' ? errorId : undefined}
            className={error !== '' ? inputErrorClass : inputClass}
          />
          {error !== '' && (
            <p id={errorId} role="alert" className="mt-2 flex items-start gap-2 text-sm font-medium text-red-700">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
              <span>{error}</span>
            </p>
          )}
        </div>

        <div className="flex shrink-0 gap-2 sm:mt-7">
          <button type="submit" className={primaryButtonClass}>
            Найти
          </button>
          {canReset && (
            <button type="button" onClick={handleReset} className={secondaryButtonClass}>
              Сбросить
            </button>
          )}
        </div>
      </div>
    </form>
  )
}
