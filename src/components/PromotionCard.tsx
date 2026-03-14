import { Promotion, COLOR_THEMES } from '@/types'

interface PromotionCardProps {
  promotion: Promotion
}

export default function PromotionCard({ promotion }: PromotionCardProps) {
  const theme = COLOR_THEMES[promotion.colorScheme]

  return (
    <div className={`flex-shrink-0 w-72 rounded-2xl ${theme.bg} ${theme.text} p-5 relative overflow-hidden shadow-md`}>
      {/* Tag */}
      {promotion.tag && (
        <span className={`inline-block ${theme.accent} text-xs font-bold px-2.5 py-1 rounded-full mb-3`}>
          {promotion.tag}
        </span>
      )}
      <h3 className="text-xl font-bold leading-tight">{promotion.title}</h3>
      <p className="text-sm opacity-80 mt-1">{promotion.subtitle}</p>
      {/* Decorative circle */}
      <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 w-24 h-24 rounded-full bg-white/10" />
    </div>
  )
}
