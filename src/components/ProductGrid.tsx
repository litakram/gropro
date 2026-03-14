import { PackageSearch } from 'lucide-react'
import { Product, Category } from '@/types'
import { useLanguage } from '@/hooks/useLanguage'
import ProductCard from './ProductCard'

interface ProductGridProps {
  products: Product[]
  search: string
  category: Category | null
}

export default function ProductGrid({ products, search, category }: ProductGridProps) {
  const { t } = useLanguage()
  const query = search.toLowerCase().trim()

  const filtered = products.filter(p => {
    if (category && p.category !== category) return false
    if (query) {
      const haystack = [p.name, p.nameAr, p.nameFr, p.brand].join(' ').toLowerCase()
      if (!haystack.includes(query)) return false
    }
    return true
  })

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <PackageSearch size={48} className="mb-3" />
        <p className="text-lg font-medium">{t('product.noResults')}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filtered.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
