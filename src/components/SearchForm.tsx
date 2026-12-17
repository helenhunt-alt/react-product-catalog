import { useState, type SubmitEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  function submitSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      setError('Введите название товара')
      return
    }

    if (trimmedQuery.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(trimmedQuery.toLowerCase())
  }

  return (
    <form className="rounded-xl border border-slate-200 bg-white p-4" onSubmit={submitSearch}>
      <label htmlFor="search" className="mb-2 block text-sm font-medium">
        Название товара
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="search"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Например, phone"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 focus:border-teal-700 focus:outline-2 focus:outline-teal-700"
        />
        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-5 py-2 font-medium text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Найти
        </button>
      </div>
      {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  )
}
