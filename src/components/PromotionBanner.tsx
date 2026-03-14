import { Promotion } from '@/types'
import PromotionCard from './PromotionCard'

interface PromotionBannerProps {
  promotions: Promotion[]
}

export default function PromotionBanner({ promotions }: PromotionBannerProps) {
  if (promotions.length === 0) return null

  return (
    <section className="overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex gap-4 px-1">
        {promotions.map(promo => (
          <PromotionCard key={promo.id} promotion={promo} />
        ))}
      </div>
    </section>
  )
}
