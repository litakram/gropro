import { useLanguage } from '@/hooks/useLanguage'
import { Language } from '@/types'

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'عربي' },
]

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-lg p-0.5">
      {LANG_OPTIONS.map(opt => (
        <button
          key={opt.code}
          onClick={() => setLanguage(opt.code)}
          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
            language === opt.code
              ? 'bg-white text-primary-700 shadow-sm'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
          aria-label={`Switch to ${opt.code}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
