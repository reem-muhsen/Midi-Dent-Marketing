import data from '../data/products.json'
import { CATEGORIES, type Category, type Product, type CartItem, type CartLine } from './types'
export const ORIGINAL_PRODUCTS: Product[] = data.map(p => ({...p, category: p.category as Category}))
export const money = (value: number) => '₪' + value.toLocaleString('en-US', {maximumFractionDigits: 2, minimumFractionDigits: 0})
export const isQuoted = (product: Product) => product.price === 0
export function discount(product: Product): number | null {
  const { originalPrice, price } = product
  return originalPrice !== null && price > 0 && originalPrice > price
    ? Math.round((1 - price / originalPrice) * 100) : null
}
export function imageUrl(image: string) {
  if (/^https:\/\//i.test(image)) return image
  return new URL(import.meta.env.BASE_URL + image.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/'), document.baseURI).href
}
export const categorySectionId = (category: Category) => 'section-' + category.toLowerCase().replace(/\s+/g, '-')
export function searchProducts(products: Product[], query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return products.filter(p => {
    const search = (p.name + ' ' + p.description + ' ' + p.category).toLowerCase()
    return words.every(w => search.includes(w))
  }).sort((a,b) => a.sortOrder - b.sortOrder)
}
export function findProduct(products: Product[], query: string): Product | undefined {
  const term = query.trim().toLowerCase()
  if (!term) return undefined
  const candidates = searchProducts(products, term)
  return candidates.find(p => p.name.toLowerCase().trim() === term)
    ?? candidates.find(p => p.name.toLowerCase().includes(term))
    ?? candidates.find(p => p.description.toLowerCase().includes(term))
    ?? candidates[0]
}
export const productElementId = (id: string) => 'product-' + id
export function validProduct(value: unknown): value is Product {
  if (!value || typeof value !== 'object') return false
  const p = value as Product
  return typeof p.id === 'string' && !!p.id && typeof p.name === 'string' && !!p.name.trim() &&
    typeof p.description === 'string' && CATEGORIES.includes(p.category) && typeof p.image === 'string' &&
    /^(images\/|https:\/\/)/.test(p.image) && Number.isFinite(p.price) && p.price >= 0 &&
    (p.originalPrice === null || (Number.isFinite(p.originalPrice) && p.originalPrice >= 0)) &&
    Number.isFinite(p.sortOrder)
}
export function updateCart(cart: CartItem[], productId: string, change: number): CartItem[] {
  const current = cart.find(i => i.productId === productId)?.quantity || 0
  const qty = Math.min(999, Math.max(0, Math.trunc(current + change)))
  if (!qty) return cart.filter(i => i.productId !== productId)
  return current ? cart.map(i => i.productId === productId ? {...i, quantity: qty} : i) : [...cart, {productId, quantity: qty}]
}
export function cartLines(cart: CartItem[], products: Product[]): CartLine[] {
  return cart.flatMap(i => {
    const product = products.find(p => p.id === i.productId)
    return product ? [{product, quantity: i.quantity}] : []
  })
}
export function cartTotal(lines: CartLine[]) { return lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0) }
export function buildOrderMessage(lines: CartLine[]) {
  const items = lines.map(({product,quantity}) => '- ' + quantity + ' × ' + product.name + (isQuoted(product) ? ' (يرجى تحديد السعر)' : ' — ' + money(product.price * quantity)))
  const quote = lines.some(l => isQuoted(l.product))
  return ['مرحباً، أود الاستفسار عن الطلب التالي:', ...items, (quote ? 'الإجمالي للمنتجات ذات السعر المحدد: ' : 'الإجمالي: ') + money(cartTotal(lines)), ...(quote ? ['يرجى تأكيد أسعار المنتجات التي تحتاج إلى عرض سعر.'] : [])].join('\n')
}
export const phone = (import.meta.env.VITE_WHATSAPP_PHONE || '972599980107').replace(/\D/g, '')
export const whatsappUrl = (message: string) => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message)
