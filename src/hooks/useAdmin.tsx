import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface AdminContextType {
  isAdmin: boolean
  login: (pin: string) => boolean
  logout: () => void
  attempts: number
  isLocked: boolean
}

const MAX_ATTEMPTS = 5
const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN ?? '0000'

const AdminContext = createContext<AdminContextType | null>(null)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('gropro-admin') === '1')
  const [attempts, setAttempts] = useState(0)
  const isLocked = attempts >= MAX_ATTEMPTS

  const login = useCallback(
    (pin: string): boolean => {
      if (isLocked) return false
      if (pin === ADMIN_PIN) {
        setIsAdmin(true)
        setAttempts(0)
        sessionStorage.setItem('gropro-admin', '1')
        return true
      }
      setAttempts(prev => prev + 1)
      return false
    },
    [isLocked],
  )

  const logout = useCallback(() => {
    setIsAdmin(false)
    sessionStorage.removeItem('gropro-admin')
  }, [])

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout, attempts, isLocked }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider')
  return ctx
}
