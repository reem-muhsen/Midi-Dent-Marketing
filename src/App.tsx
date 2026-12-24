import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import CartDialog from './components/CartDialog'
import Contact from './components/Contact'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ORIGINAL_PRODUCTS, cartLines, categorySectionId, searchProducts, updateCart } from './lib/catalog'
import type { CartItem, Category, Product } from './lib/types'
function validCart(value:unknown):value is CartItem[]{
  return Array.isArray(value) && value.every(v=>v && typeof v.productId==='string' && Number.isInteger(v.quantity) && v.quantity>0 && v.quantity<=999)
}
export default function App() {
  const [query,setQuery]=useState('')
  const [cart,setCart]=useLocalStorage<CartItem[]>('medi-dent-cart-v2',[],validCart)
  const [cartOpen,setCartOpen]=useState(false)
  const [toast,setToast]=useState('')
  const lines=useMemo(()=>cartLines(cart,ORIGINAL_PRODUCTS),[cart])
  const filtered=useMemo(()=>searchProducts(ORIGINAL_PRODUCTS,query),[query])
  const count=lines.reduce((n,l)=>n+l.quantity,0)
  useEffect(()=>{
    if(!toast)return
    const id=setTimeout(()=>setToast(''),2600)
    return ()=>clearTimeout(id)
  },[toast])
  const scrollTo=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})
  const browse=()=>scrollTo('products')
  const selectCategory=(c:Category)=>{
    setQuery('')
    requestAnimationFrame(()=>scrollTo(categorySectionId(c)))
  }
  const add=(product:Product,quantity:number)=>{
    setCart(old=>updateCart(old,product.id,quantity))
    setToast('Added '+quantity+' × '+product.name+' to your cart')
  }
  const reset=()=>setQuery('')
  return <>
    <a className="skip-link" href="#products">Skip to products</a>
    <Header query={query} onQuery={setQuery} cartCount={count} onSearch={browse} onCategory={selectCategory} onCart={()=>setCartOpen(true)}/>
    <main>
      <Hero onBrowse={browse}/>
      <Catalog products={filtered} onClear={reset} onAdd={add}/>
      <section id="about" className="about-section">
        <div className="container about-content">
          <div><h2>About Us</h2>
          <p><strong>At Medi Dent</strong>, we specialize in providing high-quality medical and dental supplies to clinics, medical centers, and laboratories. Our goal is to support healthcare professionals by offering reliable products that meet daily clinical needs with efficiency and safety.</p>
          <p>We believe that quality in the medical field is not an option — it is a necessity. That’s why we carefully select our products from trusted suppliers to ensure durability, compliance, and consistent performance.</p></div>
        </div>
      </section>
    </main>
    <footer><div className="container"><a href="#hero" className="footer-brand">MEDI DENT</a><p>© {new Date().getFullYear()} Medi Dent. All rights reserved.</p></div></footer>
    <Contact/>
    {cartOpen&&<CartDialog lines={lines} onChange={(id,d)=>setCart(old=>updateCart(old,id,d))} onRemove={id=>setCart(old=>old.filter(i=>i.productId!==id))} onClear={()=>setCart([])} onClose={()=>setCartOpen(false)}/>}
    {toast&&<div className="toast" role="status"><CheckCircle2 size={22}/><span>{toast}</span><button type="button" aria-label="Dismiss message" onClick={()=>setToast('')}><X size={17}/></button></div>}
  </>
}
