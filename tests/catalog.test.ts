import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { ORIGINAL_PRODUCTS, buildOrderMessage, cartLines, cartTotal, categorySectionId, discount, findProduct, isQuoted, searchProducts, updateCart, validProduct } from '../src/lib/catalog'
import { CATEGORIES } from '../src/lib/types'

describe('Migrated product data',()=>{
  it('keeps all 110 live original catalog items and four categories with unique IDs',()=>{
    expect(ORIGINAL_PRODUCTS).toHaveLength(110)
    expect(new Set(ORIGINAL_PRODUCTS.map(p=>p.id)).size).toBe(110)
    expect(new Set(ORIGINAL_PRODUCTS.map(p=>p.category))).toEqual(new Set(CATEGORIES))
    expect(ORIGINAL_PRODUCTS.every(validProduct)).toBe(true)
    for(const product of ORIGINAL_PRODUCTS) expect(existsSync(resolve('public', product.image)),product.name).toBe(true)
  })
  it('uses quote-only for the 14 zero-price entries and does not show invalid sales',()=>{
    expect(ORIGINAL_PRODUCTS.filter(isQuoted)).toHaveLength(14)
    expect(discount(ORIGINAL_PRODUCTS[0])).toBeNull()
    expect(discount({...ORIGINAL_PRODUCTS[0],price:75,originalPrice:100})).toBe(25)
  })
})
describe('Search and section navigation',()=>{
  it('searches title and description with case-insensitive words',()=>{
    const results=searchProducts(ORIGINAL_PRODUCTS,'DENTAL BIB')
    expect(results.length).toBeGreaterThan(0)
    expect(results.every(p=>(p.name+' '+p.description+' '+p.category).toLowerCase().includes('bib'))).toBe(true)
  })
  it('keeps the original catalog order and returns no matches for unknown products',()=>{
    expect(searchProducts(ORIGINAL_PRODUCTS,'').map(p=>p.id)).toEqual(ORIGINAL_PRODUCTS.map(p=>p.id))
    expect(searchProducts(ORIGINAL_PRODUCTS,'no-such-item-xyz')).toHaveLength(0)
  })
  it('selects the exact matching product first, supports partial search, and rejects empty queries',()=>{
    expect(findProduct(ORIGINAL_PRODUCTS,'  DENTAL BIB CLIP  ')?.id).toBe('md-003')
    expect(findProduct(ORIGINAL_PRODUCTS,'bib clip')?.id).toBe('md-003')
    expect(findProduct(ORIGINAL_PRODUCTS,'')).toBeUndefined()
    expect(findProduct(ORIGINAL_PRODUCTS,'no-such-item-xyz')).toBeUndefined()
  })
  it('gives each original category a unique section target',()=>{
    expect(new Set(CATEGORIES.map(categorySectionId)).size).toBe(CATEGORIES.length)
    expect(categorySectionId('Dental Labs')).toBe('section-dental-labs')
  })
})
describe('Cart',()=>{
  it('adds, increments, caps and removes quantities',()=>{
    const id=ORIGINAL_PRODUCTS[0].id
    let cart=updateCart([],id,2)
    cart=updateCart(cart,id,3)
    expect(cart).toEqual([{productId:id,quantity:5}])
    expect(updateCart(cart,id,2000)[0].quantity).toBe(999)
    expect(updateCart(cart,id,-5)).toEqual([])
  })
  it('sums priced products and clearly requests a quote for unpriced products',()=>{
    const p=ORIGINAL_PRODUCTS[0], quote=ORIGINAL_PRODUCTS.find(isQuoted)!
    const items=cartLines([{productId:p.id,quantity:2},{productId:quote.id,quantity:1}],ORIGINAL_PRODUCTS)
    expect(cartTotal(items)).toBe(p.price*2)
    const msg=buildOrderMessage(items)
    expect(msg).toContain(p.name)
    expect(msg).toContain(quote.name)
    expect(msg).toContain('يرجى تحديد السعر')
    expect(msg).toContain('₪'+(p.price*2))
  })
})
