import { ShoppingCart, Shield } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { useCart } from '@/hooks/useCart'
import LanguageSwitcher from './LanguageSwitcher'

interface HeaderProps {
  onCartOpen: () => void
  onAdminOpen: () => void
}

export default function Header({ onCartOpen, onAdminOpen }: HeaderProps) {
  const { t } = useLanguage()
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-primary-700 to-primary-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center font-bold text-lg">
            G
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">{t('app.title')}</h1>
            <p className="text-[10px] text-white/70 leading-none">{t('app.subtitle')}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <button
            onClick={onAdminOpen}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={t('header.admin')}
          >
            <Shield size={20} />
          </button>

          <button
            onClick={onCartOpen}
            className="relative p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={t('header.cart')}
          >
            <ShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
