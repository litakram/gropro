import { CartState, Product, Language } from '@/types'

export function buildWhatsAppUrl(cart: CartState, products: Product[], language: Language): string {
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER ?? ''
  const lines: string[] = []

  const title = language === 'ar' ? 'طلب جديد - جرو برو' : language === 'fr' ? 'Nouvelle commande - GROPRO' : 'New Order - GROPRO'

  lines.push(`🛒 *${title}*`)
  lines.push('─────────────────────')

  let total = 0
  for (const [id, qty] of Object.entries(cart)) {
    const p = products.find(pr => pr.id === id)
    if (!p) continue
    const name = language === 'ar' ? p.nameAr : language === 'fr' ? p.nameFr : p.name
    const lineTotal = p.price * qty
    total += lineTotal
    lines.push(`• ${name} ×${qty} — ${lineTotal.toFixed(2)} MAD`)
  }

  lines.push('─────────────────────')
  const totalLabel = language === 'ar' ? 'المجموع' : language === 'fr' ? 'TOTAL' : 'TOTAL'
  lines.push(`*${totalLabel}: ${total.toFixed(2)} MAD*`)

  const message = encodeURIComponent(lines.join('\n'))
  return `https://wa.me/${phone}?text=${message}`
}
