import { useState, useEffect } from 'react'
import { Product, Promotion, Category } from '@/types'
import { LanguageProvider } from '@/hooks/useLanguage'
import { CartProvider } from '@/hooks/useCart'
import { AdminProvider, useAdmin } from '@/hooks/useAdmin'
import { initialProducts } from '@/data/products'
import { initialPromotions } from '@/data/promotions'
import Header from '@/components/Header'
import SearchBar from '@/components/SearchBar'
import CategoryFilter from '@/components/CategoryFilter'
import ProductGrid from '@/components/ProductGrid'
import PromotionBanner from '@/components/PromotionBanner'
import CartDrawer from '@/components/CartDrawer'
import AdminLogin from '@/components/AdminLogin'
import AdminDashboard from '@/components/AdminDashboard'

function AppContent() {
  const { isAdmin } = useAdmin()

  // State: products & promotions (persist in localStorage so admin changes survive refresh)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('gropro-products')
      return saved ? JSON.parse(saved) : initialProducts
    } catch {
      return initialProducts
    }
  })

  const [promotions, setPromotions] = useState<Promotion[]>(() => {
    try {
      const saved = localStorage.getItem('gropro-promotions')
      return saved ? JSON.parse(saved) : initialPromotions
    } catch {
      return initialPromotions
    }
  })

  useEffect(() => { localStorage.setItem('gropro-products', JSON.stringify(products)) }, [products])
  useEffect(() => { localStorage.setItem('gropro-promotions', JSON.stringify(promotions)) }, [promotions])

  // UI state
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Category | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [adminLoginOpen, setAdminLoginOpen] = useState(false)
  const [adminDashOpen, setAdminDashOpen] = useState(false)

  const handleAdminClick = () => {
    if (isAdmin) {
      setAdminDashOpen(true)
    } else {
      setAdminLoginOpen(true)
    }
  }

  const handleAdminLoginSuccess = () => {
    setAdminLoginOpen(false)
    setAdminDashOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartOpen={() => setCartOpen(true)} onAdminOpen={handleAdminClick} />

      <main className="max-w-7xl mx-auto px-4 py-5 space-y-5">
        {/* Promotions */}
        <PromotionBanner promotions={promotions} />

        {/* Search */}
        <SearchBar value={search} onChange={setSearch} />

        {/* Category Filter */}
        <CategoryFilter active={category} onChange={setCategory} />

        {/* Products */}
        <ProductGrid products={products} search={search} category={category} />
      </main>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} products={products} />

      {/* Admin Login Modal */}
      <AdminLogin open={adminLoginOpen} onClose={() => setAdminLoginOpen(false)} onSuccess={handleAdminLoginSuccess} />

      {/* Admin Dashboard (full screen overlay) */}
      {adminDashOpen && (
        <AdminDashboard
          products={products}
          promotions={promotions}
          onUpdateProducts={setProducts}
          onUpdatePromotions={setPromotions}
          onClose={() => setAdminDashOpen(false)}
        />
      )}
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <AdminProvider>
          <AppContent />
        </AdminProvider>
      </CartProvider>
    </LanguageProvider>
  )
}
