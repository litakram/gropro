import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { CartState, Product } from '@/types'

interface CartContextType {
  cart: CartState
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, qty: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: (products: Product[]) => number
}

const CartContext = createContext<CartContextType | null>(null)

function loadCart(): CartState {
  try {
    const raw = sessionStorage.getItem('gropro-cart')
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveCart(cart: CartState) {
  sessionStorage.setItem('gropro-cart', JSON.stringify(cart))
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(loadCart)

  const persist = (next: CartState) => {
    setCart(next)
    saveCart(next)
  }

  const addItem = useCallback((productId: string) => {
    setCart(prev => {
      const next = { ...prev, [productId]: (prev[productId] ?? 0) + 1 }
      saveCart(next)
      return next
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setCart(prev => {
      const next = { ...prev }
      delete next[productId]
      saveCart(next)
      return next
    })
  }, [])

  const updateQuantity = useCallback((productId: string, qty: number) => {
    setCart(prev => {
      if (qty <= 0) {
        const next = { ...prev }
        delete next[productId]
        saveCart(next)
        return next
      }
      const next = { ...prev, [productId]: qty }
      saveCart(next)
      return next
    })
  }, [])

  const clearCart = useCallback(() => {
    persist({})
  }, [])

  const totalItems = Object.values(cart).reduce((sum, q) => sum + q, 0)

  const totalPrice = useCallback(
    (products: Product[]) => {
      return Object.entries(cart).reduce((sum, [id, qty]) => {
        const product = products.find(p => p.id === id)
        return sum + (product ? product.price * qty : 0)
      }, 0)
    },
    [cart],
  )

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
