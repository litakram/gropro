import { X, Minus, Plus, Trash2, ShoppingCart, MessageCircle } from 'lucide-react'
import { Product } from '@/types'
import { useLanguage } from '@/hooks/useLanguage'
import { useCart } from '@/hooks/useCart'
import { buildWhatsAppUrl } from '@/utils/whatsapp'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  products: Product[]
}

export default function CartDrawer({ open, onClose, products }: CartDrawerProps) {
  const { t, language, dir } = useLanguage()
  const { cart, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart()
  const total = totalPrice(products)

  const cartEntries = Object.entries(cart).map(([id, qty]) => ({
    product: products.find(p => p.id === id),
    qty,
  })).filter(e => e.product != null) as { product: Product; qty: number }[]

  const handleWhatsApp = () => {
    const url = buildWhatsAppUrl(cart, products, language)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} h-full w-full sm:w-96 bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          open
            ? 'translate-x-0'
            : dir === 'rtl'
            ? '-translate-x-full'
            : 'translate-x-full'
        } flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">{t('cart.title')} ({totalItems})</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        {cartEntries.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 px-6">
            <ShoppingCart size={48} className="mb-3" />
            <p className="text-lg font-medium">{t('cart.empty')}</p>
            <p className="text-sm text-center mt-1">{t('cart.emptyMessage')}</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cartEntries.map(({ product, qty }) => {
              const name = language === 'ar' ? product.nameAr : language === 'fr' ? product.nameFr : product.name
              return (
                <div key={product.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                  <img
                    src={product.image}
                    alt={name}
                    className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    onError={e => { (e.target as HTMLImageElement).src = '' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{name}</p>
                    <p className="text-xs text-gray-400">{product.price.toFixed(2)} {t('currency')} × {qty}</p>
                    <p className="text-sm font-bold text-primary-600">{(product.price * qty).toFixed(2)} {t('currency')}</p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(product.id, qty - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-gray-200 hover:bg-gray-300 text-gray-600"
                        aria-label="Decrease"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-bold w-5 text-center">{qty}</span>
                      <button
                        onClick={() => updateQuantity(product.id, qty + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-primary-100 hover:bg-primary-200 text-primary-700"
                        aria-label="Increase"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-red-400 hover:text-red-600 p-1"
                      aria-label={t('cart.remove')}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Footer */}
        {cartEntries.length > 0 && (
          <div className="border-t p-4 space-y-3">
            <div className="flex items-center justify-between text-lg font-bold">
              <span>{t('cart.total')}</span>
              <span className="text-primary-700">{total.toFixed(2)} {t('currency')}</span>
            </div>
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              <MessageCircle size={18} />
              {t('cart.confirmWhatsApp')}
            </button>
            <button
              onClick={clearCart}
              className="w-full text-sm text-gray-500 hover:text-red-500 py-2 transition-colors"
            >
              {t('cart.clearCart')}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
