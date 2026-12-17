import type { RequestStatus } from '../types'

interface RequestStateProps {
  status: RequestStatus
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p role="status" className="rounded-lg bg-slate-100 p-4 text-slate-700">
        Загрузка товаров…
      </p>
    )
  }

  if (status === 'error') {
    return (
      <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
        Не удалось загрузить товары
      </p>
    )
  }

  return null
}
