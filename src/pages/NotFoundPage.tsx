import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>
      <p className="text-slate-600">Такой страницы не существует.</p>
      <Link to="/" className="inline-block font-medium text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-teal-700">
        Вернуться в каталог
      </Link>
    </section>
  )
}
