import { useState } from 'react'
import { Plus, Minus, ShoppingCart } from 'lucide-react'
import { Product } from '@/types'
import { useLanguage } from '@/hooks/useLanguage'
import { useCart } from '@/hooks/useCart'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage()
  const { cart, addItem, updateQuantity } = useCart()
  const [imgError, setImgError] = useState(false)

  const qty = cart[product.id] ?? 0
  const name = language === 'ar' ? product.nameAr : language === 'fr' ? product.nameFr : product.name

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative h-40 bg-gray-100 overflow-hidden">
        {!imgError ? (
          <img
            src={product.image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <ShoppingCart size={40} />
          </div>
        )}
        {qty > 0 && (
          <div className="absolute top-2 right-2 rtl:right-auto rtl:left-2 bg-primary-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {qty}× {t('product.inCart')}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-3">
        <p className="text-xs text-gray-400 font-medium">{product.brand}</p>
        <h3 className="text-sm font-semibold text-gray-800 mt-0.5 line-clamp-2 leading-snug">{name}</h3>
        <p className="text-xs text-gray-400 mt-1">{product.unit}</p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-primary-700">{product.price.toFixed(2)} <span className="text-xs font-normal text-gray-500">{t('currency')}</span></span>

          {qty === 0 ? (
            <button
              onClick={() => addItem(product.id)}
              className="flex items-center gap-1 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors"
              aria-label={`${t('product.addToCart')}: ${name}`}
            >
              <Plus size={14} />
              {t('product.addToCart')}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(product.id, qty - 1)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold text-gray-800 w-6 text-center">{qty}</span>
              <button
                onClick={() => updateQuantity(product.id, qty + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-700 text-white transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
