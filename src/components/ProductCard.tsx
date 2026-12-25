import { useState } from 'react'
import { Check, Plus, Minus, ShoppingCart } from 'lucide-react'
import { discount, imageUrl, isQuoted, money, productElementId } from '../lib/catalog'
import type { Product } from '../lib/types'
export default function ProductCard({product,onAdd,highlighted=false}:{product:Product,onAdd:(p:Product,q:number)=>void,highlighted?:boolean}) {
  const [quantity,setQuantity]=useState(1)
  const [added,setAdded]=useState(false)
  const [expanded,setExpanded]=useState(false)
  const saving=discount(product)
  const change=(n:number)=>setQuantity(Math.min(999,Math.max(1,Number.isFinite(n)?Math.floor(n):1)))
  return <article id={productElementId(product.id)} className={'product-card'+(highlighted?' product-highlight':'')}>
    <div className="product-image">
      <img src={imageUrl(product.image)} alt={product.name} loading="lazy" decoding="async" width="220" height="168"/>
      {saving!==null && <span className="discount-badge">SALE −{saving}%</span>}
    </div>
    <h4>{product.name}</h4>
    <p className={'product-description'+(expanded?' expanded':'')}>{product.description}</p>
    {product.description.length>90 && <button type="button" className="details-button" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}>{expanded?'Show less':'More details'}</button>}
    <div className="rating-price">
      <div className="price">
        {isQuoted(product) ? <span className="quote-price">Contact for price</span> : <>
          {saving!==null && <span className="old-price">{money(product.originalPrice!)}</span>}
          <span>{money(product.price)}</span>
        </>}
      </div>
      <div className="quantity-selector" aria-label={'Quantity for '+product.name}>
        <button type="button" className="quantity-btn" aria-label={'Decrease quantity of '+product.name} onClick={()=>change(quantity-1)} disabled={quantity<=1}><Minus size={15}/></button>
        <input type="number" min="1" max="999" inputMode="numeric" value={quantity} aria-label={'Quantity of '+product.name} onChange={e=>change(Number(e.target.value))}/>
        <button type="button" className="quantity-btn" aria-label={'Increase quantity of '+product.name} onClick={()=>change(quantity+1)} disabled={quantity>=999}><Plus size={15}/></button>
      </div>
      <button className={'add-to-cart-btn'+(added?' added':'')} type="button" onClick={()=>{onAdd(product,quantity);setAdded(true);setTimeout(()=>setAdded(false),900)}}>
        {added?<Check size={17}/>:<ShoppingCart size={17}/>} {added?'Added':'Add to Cart'}
      </button>
    </div>
  </article>
}
