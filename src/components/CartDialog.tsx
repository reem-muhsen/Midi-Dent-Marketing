import { useEffect, useRef } from 'react'
import { Minus, Plus, X, Trash2, ShoppingCart, MessageCircle } from 'lucide-react'
import { buildOrderMessage, cartTotal, imageUrl, isQuoted, money, whatsappUrl } from '../lib/catalog'
import type { CartLine } from '../lib/types'
export default function CartDialog({lines,onChange,onRemove,onClear,onClose}:{lines:CartLine[],onChange:(id:string,d:number)=>void,onRemove:(id:string)=>void,onClear:()=>void,onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el=ref.current
    el?.showModal()
    const prev=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{el?.close();document.body.style.overflow=prev}
  },[])
  const total=cartTotal(lines)
  const quote=lines.some(l=>isQuoted(l.product))
  return <dialog ref={ref} className="cart-dialog" aria-labelledby="cart-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
    <div className="cart-body">
      <div className="cart-heading"><h2 id="cart-title"><ShoppingCart size={23}/> Your Cart</h2><button type="button" className="icon-btn" onClick={onClose} aria-label="Close cart"><X size={23}/></button></div>
      {!lines.length?<div className="cart-empty"><ShoppingCart size={42}/><h3>Your cart is empty</h3><p>Browse our products and add items to get started.</p><button className="cta-button" onClick={onClose}>Continue shopping</button></div>:<>
        <div className="cart-items">
          {lines.map(({product,quantity})=><div className="cart-row" key={product.id}>
            <img src={imageUrl(product.image)} alt="" width="64" height="64"/>
            <div className="cart-item-info">
              <strong>{product.name}</strong>
              <span>{isQuoted(product)?'Price on request':money(product.price)+' each'}</span>
              <div className="cart-item-controls">
                <button type="button" className="quantity-btn" aria-label={'Decrease '+product.name} onClick={()=>onChange(product.id,-1)}><Minus size={14}/></button>
                <span>{quantity}</span>
                <button type="button" className="quantity-btn" aria-label={'Increase '+product.name} onClick={()=>onChange(product.id,1)} disabled={quantity>=999}><Plus size={14}/></button>
                <button type="button" className="remove-btn" aria-label={'Remove '+product.name} onClick={()=>onRemove(product.id)}><Trash2 size={16}/></button>
              </div>
            </div>
            <strong className="line-price">{isQuoted(product)?'Quote':money(product.price*quantity)}</strong>
          </div>)}
        </div>
        <div className="cart-summary"><span>{quote?'Priced items subtotal':'Total'}</span><strong>{money(total)}</strong></div>
        {quote && <p className="cart-note">Some items require a price quotation. The final amount will be confirmed by Medi Dent.</p>}
        <a className="whatsapp-order" href={whatsappUrl(buildOrderMessage(lines))} target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/> Order via WhatsApp</a>
        <button className="clear-cart" onClick={onClear} type="button"><Trash2 size={16}/> Clear cart</button>
      </>}
    </div>
  </dialog>
}
