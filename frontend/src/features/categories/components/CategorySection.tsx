import { useEffect, useState } from 'react'
import { Spinner } from '../../../components/atoms/Spinner'
import { Pagination } from '../../../components/molecules/Pagination'
import { getCategories } from '../services/categories.service'
import type { CategoriesResponse } from '../types'
import { CategoryCard } from './CategoryCard'

interface CategorySectionProps {
  pageSize?: number
}

export function CategorySection({ pageSize = 4 }: CategorySectionProps) {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<CategoriesResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadCategories() {
      try {
        const data = await getCategories(page, pageSize)

        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadCategories()
    return () => {
      ignoreResult = true
    }
  }, [page, pageSize])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  const totalPages = response?.totalPages ?? 0

  return (
    <section aria-labelledby="categories-heading" className="mt-14 border-t border-stone-200 pt-10">
      <h2 id="categories-heading" className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
        Categorías
      </h2>

      {isLoading && <Spinner label="Cargando categorías…" />}
      {!isLoading && hasError && (
        <p role="alert" className="text-red-700">No se pudieron cargar las categorías.</p>
      )}
      {!isLoading && !hasError && response && (
        response.categories.length > 0
          ? (
            <ul className="flex flex-row gap-4 overflow-x-auto pb-2">
              {response.categories.map((category) => (
                <li key={category.id} className="w-64 shrink-0">
                  <CategoryCard category={category} />
                </li>
              ))}
            </ul>
          )
          : <p role="status">No hay categorías disponibles</p>
      )}

      {!hasError && totalPages > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={changePage}
          ariaLabel="Paginación de categorías"
        />
      )}
    </section>
  )
}
