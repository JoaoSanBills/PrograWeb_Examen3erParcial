import type { Category } from '../types'

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="flex h-full flex-col gap-2 rounded-xl border border-stone-200 bg-white p-4">
      <h3 className="break-words text-lg font-semibold text-teal-950">{category.name}</h3>
      <p className="break-words text-sm text-slate-600">{category.description}</p>
    </article>
  )
}
