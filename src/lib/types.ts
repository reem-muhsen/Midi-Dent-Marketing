export const CATEGORIES = ['Dental Clinics', 'Dental Labs', 'Medical Supplies', 'Dental Devices'] as const
export type Category = typeof CATEGORIES[number]
export interface Product {
  id: string
  name: string
  description: string
  category: Category
  image: string
  price: number
  originalPrice: number | null
  sortOrder: number
}
export interface CartItem { productId: string; quantity: number }
export interface CartLine { product: Product; quantity: number }
export type ProductInput = Omit<Product, 'id' | 'sortOrder'>
