import { useState } from 'react'
import { ArrowLeft, Package, Megaphone, Plus, Pencil, Trash2, Search, Camera, LogOut } from 'lucide-react'
import { Product, Promotion, Category, ColorTheme, CATEGORIES, COLOR_THEMES } from '@/types'
import { useLanguage } from '@/hooks/useLanguage'
import { useAdmin } from '@/hooks/useAdmin'
import CameraCapture from './CameraCapture'

interface AdminDashboardProps {
  products: Product[]
  promotions: Promotion[]
  onUpdateProducts: (products: Product[]) => void
  onUpdatePromotions: (promotions: Promotion[]) => void
  onClose: () => void
}

type Tab = 'products' | 'promotions'

const emptyProduct: Omit<Product, 'id'> = {
  name: '', nameAr: '', nameFr: '', brand: '', category: 'beverages',
  price: 0, unit: '', image: '', description: '',
}

const emptyPromotion: Omit<Promotion, 'id'> = {
  title: '', subtitle: '', tag: '', image: '', colorScheme: 'blueOcean',
}

export default function AdminDashboard({ products, promotions, onUpdateProducts, onUpdatePromotions, onClose }: AdminDashboardProps) {
  const { t } = useLanguage()
  const { logout } = useAdmin()
  const [tab, setTab] = useState<Tab>('products')
  const [searchAdmin, setSearchAdmin] = useState('')

  // Product form
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [showProductForm, setShowProductForm] = useState(false)
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>(emptyProduct)

  // Promotion form
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null)
  const [showPromotionForm, setShowPromotionForm] = useState(false)
  const [promotionForm, setPromotionForm] = useState<Omit<Promotion, 'id'>>(emptyPromotion)

  // Camera
  const [showCamera, setShowCamera] = useState(false)
  const [cameraTarget, setCameraTarget] = useState<'product' | 'promotion'>('product')

  // Confirm delete
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  // ─── PRODUCTS ───────────────────────────────────────
  const openAddProduct = () => {
    setEditingProduct(null)
    setProductForm(emptyProduct)
    setShowProductForm(true)
  }

  const openEditProduct = (p: Product) => {
    setEditingProduct(p)
    setProductForm({ name: p.name, nameAr: p.nameAr, nameFr: p.nameFr, brand: p.brand, category: p.category, price: p.price, unit: p.unit, image: p.image, description: p.description })
    setShowProductForm(true)
  }

  const saveProduct = () => {
    if (!productForm.name.trim() && !productForm.nameFr.trim()) return
    if (editingProduct) {
      onUpdateProducts(products.map(p => p.id === editingProduct.id ? { ...editingProduct, ...productForm } : p))
    } else {
      const newP: Product = { id: 'p' + Date.now(), ...productForm }
      onUpdateProducts([...products, newP])
    }
    setShowProductForm(false)
  }

  const deleteProduct = (id: string) => {
    onUpdateProducts(products.filter(p => p.id !== id))
    setDeleteConfirm(null)
  }

  // ─── PROMOTIONS ─────────────────────────────────────
  const openAddPromotion = () => {
    setEditingPromotion(null)
    setPromotionForm(emptyPromotion)
    setShowPromotionForm(true)
  }

  const openEditPromotion = (pr: Promotion) => {
    setEditingPromotion(pr)
    setPromotionForm({ title: pr.title, subtitle: pr.subtitle, tag: pr.tag, image: pr.image, colorScheme: pr.colorScheme })
    setShowPromotionForm(true)
  }

  const savePromotion = () => {
    if (!promotionForm.title.trim()) return
    if (editingPromotion) {
      onUpdatePromotions(promotions.map(pr => pr.id === editingPromotion.id ? { ...editingPromotion, ...promotionForm } : pr))
    } else {
      const newPr: Promotion = { id: 'promo' + Date.now(), ...promotionForm }
      onUpdatePromotions([...promotions, newPr])
    }
    setShowPromotionForm(false)
  }

  const deletePromotion = (id: string) => {
    onUpdatePromotions(promotions.filter(pr => pr.id !== id))
    setDeleteConfirm(null)
  }

  // Camera callback
  const handleCameraCapture = (dataUrl: string) => {
    if (cameraTarget === 'product') {
      setProductForm(prev => ({ ...prev, image: dataUrl }))
    } else {
      setPromotionForm(prev => ({ ...prev, image: dataUrl }))
    }
  }

  // Filtered products for admin search
  const filteredProducts = products.filter(p => {
    if (!searchAdmin) return true
    const q = searchAdmin.toLowerCase()
    return [p.name, p.nameAr, p.nameFr, p.brand].join(' ').toLowerCase().includes(q)
  })

  const handleLogout = () => {
    logout()
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 overflow-y-auto">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg" aria-label={t('admin.backToStore')}>
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-lg font-bold">{t('admin.title')}</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <LogOut size={16} />
            {t('admin.logout')}
          </button>
        </div>
        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 flex gap-1 pb-0">
          <button
            onClick={() => setTab('products')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === 'products' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Package size={16} /> {t('admin.products')}
          </button>
          <button
            onClick={() => setTab('promotions')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
              tab === 'promotions' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <Megaphone size={16} /> {t('admin.promotions')}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* ─── PRODUCTS TAB ─── */}
        {tab === 'products' && (
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
              <div className="relative flex-1 w-full sm:max-w-xs">
                <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchAdmin}
                  onChange={e => setSearchAdmin(e.target.value)}
                  placeholder={t('header.search')}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                />
              </div>
              <button onClick={openAddProduct} className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                <Plus size={16} /> {t('admin.addProduct')}
              </button>
            </div>

            {/* Product list */}
            <div className="bg-white rounded-xl border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-left rtl:text-right">
                      <th className="px-4 py-3 font-medium">Image</th>
                      <th className="px-4 py-3 font-medium">{t('admin.productNameFr')}</th>
                      <th className="px-4 py-3 font-medium">{t('admin.productBrand')}</th>
                      <th className="px-4 py-3 font-medium">{t('admin.productCategory')}</th>
                      <th className="px-4 py-3 font-medium">{t('admin.productPrice')}</th>
                      <th className="px-4 py-3 font-medium">{t('admin.productUnit')}</th>
                      <th className="px-4 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredProducts.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2">
                          <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100" onError={e => { (e.target as HTMLImageElement).style.display = 'none' }} />
                        </td>
                        <td className="px-4 py-2 font-medium text-gray-800">{p.nameFr || p.name}</td>
                        <td className="px-4 py-2 text-gray-500">{p.brand}</td>
                        <td className="px-4 py-2 text-gray-500 capitalize">{p.category}</td>
                        <td className="px-4 py-2 font-semibold">{p.price.toFixed(2)}</td>
                        <td className="px-4 py-2 text-gray-500">{p.unit}</td>
                        <td className="px-4 py-2">
                          <div className="flex items-center gap-1">
                            <button onClick={() => openEditProduct(p)} className="p-1.5 hover:bg-blue-50 text-blue-500 rounded-lg" aria-label={t('admin.editProduct')}>
                              <Pencil size={15} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(p.id)}
                              className="p-1.5 hover:bg-red-50 text-red-400 rounded-lg"
                              aria-label={t('admin.deleteProduct')}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Product Form Modal */}
            {showProductForm && (
              <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
                  <h3 className="text-lg font-bold mb-4">{editingProduct ? t('admin.editProduct') : t('admin.addProduct')}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productNameFr')}</label>
                      <input value={productForm.nameFr} onChange={e => setProductForm(f => ({ ...f, nameFr: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productNameAr')}</label>
                      <input value={productForm.nameAr} onChange={e => setProductForm(f => ({ ...f, nameAr: e.target.value }))} dir="rtl" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productName')}</label>
                      <input value={productForm.name} onChange={e => setProductForm(f => ({ ...f, name: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productBrand')}</label>
                      <input value={productForm.brand} onChange={e => setProductForm(f => ({ ...f, brand: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productCategory')}</label>
                      <select value={productForm.category} onChange={e => setProductForm(f => ({ ...f, category: e.target.value as Category }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300">
                        {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.labelEn}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productPrice')}</label>
                      <input type="number" min="0" step="0.01" value={productForm.price || ''} onChange={e => setProductForm(f => ({ ...f, price: parseFloat(e.target.value) || 0 }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productUnit')}</label>
                      <input value={productForm.unit} onChange={e => setProductForm(f => ({ ...f, unit: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.productImage')}</label>
                      <div className="flex gap-1 mt-1">
                        <input value={productForm.image} onChange={e => setProductForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                        <button onClick={() => { setCameraTarget('product'); setShowCamera(true) }} type="button" className="px-2.5 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg" aria-label={t('admin.camera')}>
                          <Camera size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-xs font-medium text-gray-500">{t('admin.productDescription')}</label>
                      <textarea value={productForm.description} onChange={e => setProductForm(f => ({ ...f, description: e.target.value }))} rows={2} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none" />
                    </div>
                    {productForm.image && (
                      <div className="sm:col-span-2">
                        <img src={productForm.image} alt="Preview" className="h-24 rounded-lg object-cover" />
                      </div>
                    )}
                  </div>
                  <div className="flex justify-end gap-2 mt-5">
                    <button onClick={() => setShowProductForm(false)} className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-lg">{t('admin.cancel')}</button>
                    <button onClick={saveProduct} className="px-5 py-2 text-sm bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg">{t('admin.save')}</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── PROMOTIONS TAB ─── */}
        {tab === 'promotions' && (
          <div>
            <div className="flex justify-end mb-4">
              <button onClick={openAddPromotion} className="flex items-center gap-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg">
                <Plus size={16} /> {t('admin.addPromotion')}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {promotions.map(pr => {
                const theme = COLOR_THEMES[pr.colorScheme]
                return (
                  <div key={pr.id} className={`${theme.bg} ${theme.text} rounded-2xl p-5 relative overflow-hidden`}>
                    {pr.tag && <span className={`inline-block ${theme.accent} text-xs font-bold px-2.5 py-1 rounded-full mb-2`}>{pr.tag}</span>}
                    <h3 className="text-lg font-bold">{pr.title}</h3>
                    <p className="text-sm opacity-80 mt-1">{pr.subtitle}</p>
                    <div className="flex gap-1 mt-3">
                      <button onClick={() => openEditPromotion(pr)} className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg" aria-label={t('admin.editPromotion')}>
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setDeleteConfirm(pr.id)} className="p-1.5 bg-white/20 hover:bg-red-500/50 rounded-lg" aria-label={t('admin.deletePromotion')}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-white/10" />
                  </div>
                )
              })}
            </div>

            {/* Promotion Form Modal */}
            {showPromotionForm && (
              <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
                  <h3 className="text-lg font-bold mb-4">{editingPromotion ? t('admin.editPromotion') : t('admin.addPromotion')}</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.promoTitle')}</label>
                      <input value={promotionForm.title} onChange={e => setPromotionForm(f => ({ ...f, title: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.promoSubtitle')}</label>
                      <input value={promotionForm.subtitle} onChange={e => setPromotionForm(f => ({ ...f, subtitle: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.promoTag')}</label>
                      <input value={promotionForm.tag} onChange={e => setPromotionForm(f => ({ ...f, tag: e.target.value }))} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.promoImage')}</label>
                      <div className="flex gap-1 mt-1">
                        <input value={promotionForm.image} onChange={e => setPromotionForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-300" />
                        <button onClick={() => { setCameraTarget('promotion'); setShowCamera(true) }} type="button" className="px-2.5 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg" aria-label={t('admin.camera')}>
                          <Camera size={16} />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">{t('admin.promoTheme')}</label>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {(Object.keys(COLOR_THEMES) as ColorTheme[]).map(key => {
                          const th = COLOR_THEMES[key]
                          return (
                            <button
                              key={key}
                              onClick={() => setPromotionForm(f => ({ ...f, colorScheme: key }))}
                              className={`px-3 py-1.5 rounded-full text-xs font-medium ${th.bg} ${th.text} ${
                                promotionForm.colorScheme === key ? 'ring-2 ring-offset-2 ring-primary-500' : ''
                              }`}
                            >
                              {t(`theme.${key}`)}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Live preview */}
                    <div className="pt-2">
                      <p className="text-xs text-gray-400 mb-1">Preview:</p>
                      <div className={`${COLOR_THEMES[promotionForm.colorScheme].bg} ${COLOR_THEMES[promotionForm.colorScheme].text} rounded-xl p-4 relative overflow-hidden`}>
                        {promotionForm.tag && <span className={`inline-block ${COLOR_THEMES[promotionForm.colorScheme].accent} text-xs font-bold px-2 py-0.5 rounded-full mb-2`}>{promotionForm.tag}</span>}
                        <h4 className="font-bold">{promotionForm.title || '...'}</h4>
                        <p className="text-sm opacity-80">{promotionForm.subtitle || '...'}</p>
                        <div className="absolute -bottom-4 -right-4 w-14 h-14 rounded-full bg-white/10" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-5">
                    <button onClick={() => setShowPromotionForm(false)} className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-lg">{t('admin.cancel')}</button>
                    <button onClick={savePromotion} className="px-5 py-2 text-sm bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg">{t('admin.save')}</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-xs p-6 text-center">
            <Trash2 size={32} className="text-red-400 mx-auto mb-3" />
            <p className="font-medium text-gray-800 mb-4">{t('admin.confirmDelete')}</p>
            <div className="flex gap-2 justify-center">
              <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-lg">{t('admin.cancel')}</button>
              <button
                onClick={() => {
                  if (tab === 'products') deleteProduct(deleteConfirm)
                  else deletePromotion(deleteConfirm)
                }}
                className="px-5 py-2 text-sm bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg"
              >
                {tab === 'products' ? t('admin.deleteProduct') : t('admin.deletePromotion')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Camera Modal */}
      {showCamera && (
        <CameraCapture onCapture={handleCameraCapture} onClose={() => setShowCamera(false)} />
      )}
    </div>
  )
}
