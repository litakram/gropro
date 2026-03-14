import { useState } from 'react'
import { X, Lock, AlertTriangle } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { useAdmin } from '@/hooks/useAdmin'

interface AdminLoginProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function AdminLogin({ open, onClose, onSuccess }: AdminLoginProps) {
  const { t } = useLanguage()
  const { login, isLocked } = useAdmin()
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLocked) return
    if (login(pin)) {
      setPin('')
      setError('')
      onSuccess()
    } else {
      setError(isLocked ? t('admin.locked') : t('admin.wrongPin'))
      setPin('')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 rtl:right-auto rtl:left-3 p-1.5 hover:bg-gray-100 rounded-lg" aria-label="Close">
          <X size={18} />
        </button>

        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-3">
            <Lock size={24} className="text-primary-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">{t('admin.login')}</h2>
        </div>

        {isLocked ? (
          <div className="flex flex-col items-center text-red-500 gap-2">
            <AlertTriangle size={32} />
            <p className="font-medium text-center">{t('admin.locked')}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              value={pin}
              onChange={e => setPin(e.target.value)}
              placeholder={t('admin.pinPlaceholder')}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-primary-400"
              autoFocus
              maxLength={10}
            />
            {error && <p className="text-sm text-red-500 text-center">{error}</p>}
            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              {t('admin.loginButton')}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
