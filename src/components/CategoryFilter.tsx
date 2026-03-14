import { CATEGORIES, Category } from '@/types'
import { useLanguage } from '@/hooks/useLanguage'

interface CategoryFilterProps {
  active: Category | null
  onChange: (cat: Category | null) => void
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  const { t } = useLanguage()

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onChange(null)}
        className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
          active === null
            ? 'bg-primary-600 text-white shadow-md'
            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
        }`}
      >
        {t('category.all')}
      </button>
      {CATEGORIES.map(cat => (
        <button
          key={cat.key}
          onClick={() => onChange(cat.key)}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
            active === cat.key
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          {t(`category.${cat.key}`)}
        </button>
      ))}
    </div>
  )
}
