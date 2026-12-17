import { Link } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 sm:px-6" aria-label="Основная навигация">
        <Link to="/" className="font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-teal-700">
          Каталог
        </Link>
        <Link to="/favorites" className="font-medium text-slate-700 hover:underline focus-visible:outline-2 focus-visible:outline-teal-700">
          Избранное ({favoriteCount})
        </Link>
      </nav>
    </header>
  )
}
