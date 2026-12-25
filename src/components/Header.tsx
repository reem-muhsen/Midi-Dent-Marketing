import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { CATEGORIES, type Category } from '../lib/types'
import { imageUrl } from '../lib/catalog'

interface Props {
  query: string
  searchError: string
  cartCount: number
  onQuery: (value:string)=>void
  onSearch: ()=>void
  onCategory:(category:Category)=>void
  onCart:()=>void
}
export default function Header({query,searchError,cartCount,onQuery,onSearch,onCategory,onCart}:Props) {
  const [menu,setMenu]=useState(false)
  const dropdown=useRef<HTMLDivElement>(null)
  const header=useRef<HTMLElement>(null)
  // Measure the actual sticky header so the hero fills the remaining viewport
  // even when navigation wraps or the viewport changes on mobile.
  useLayoutEffect(()=>{
    const element=header.current
    if(!element)return
    const root=document.documentElement
    const measure=()=>root.style.setProperty('--actual-header-height', element.getBoundingClientRect().height+'px')
    measure()
    const observer=new ResizeObserver(measure)
    observer.observe(element)
    return ()=>{observer.disconnect();root.style.removeProperty('--actual-header-height')}
  },[])
  useEffect(()=>{
    function outside(e:MouseEvent){ if (!dropdown.current?.contains(e.target as Node)) setMenu(false) }
    function escape(e:KeyboardEvent){if(e.key==='Escape')setMenu(false)}
    document.addEventListener('click',outside)
    document.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('click',outside);document.removeEventListener('keydown',escape)}
  },[])
  const select = (cat:Category)=>{onCategory(cat);setMenu(false)}
  return (
    <header className="site-header" ref={header}>
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="logo" href="#hero" aria-label="Medi Dent home">
          <img src={imageUrl('images/MD.png')} alt="" width="48" height="48"/>
          <span>MEDI DENT</span>
        </a>
        <div className="search-cart-wrapper">
          <form className="search-container" role="search" onSubmit={e=>{e.preventDefault();onSearch()}}>
            <input type="search" aria-label="Search products" placeholder="Search products..." value={query} onChange={e=>onQuery(e.target.value)} aria-invalid={!!searchError} aria-describedby={searchError?'search-error':undefined}/>
            {query && <button type="button" className="search-clear" aria-label="Clear search" onClick={()=>onQuery('')}><X size={16}/></button>}
            <button type="submit" className="search-submit" aria-label="Search"><Search size={19}/></button>
            {searchError && <p id="search-error" className="search-error" role="alert">{searchError}</p>}
          </form>
          <button className="cart-icon" type="button" onClick={onCart} aria-label={'Open cart, '+cartCount+' items'}>
            <img src={imageUrl('images/iconscart.png')} width="36" height="36" alt=""/>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
        <div className="nav-links">
          <a href="#hero">Home Page</a>
          <div className="dropdown" ref={dropdown}>
            <button className="nav-button" type="button" aria-expanded={menu} onClick={()=>setMenu(s=>!s)}>Products <ChevronDown size={15}/></button>
            {menu && <div className="dropdown-menu">
              {CATEGORIES.map(cat=><button key={cat} onClick={()=>select(cat)}>{cat}</button>)}
            </div>}
          </div>
          <a href="#about">About Us</a>
        </div>
      </nav>
    </header>
  )
}
