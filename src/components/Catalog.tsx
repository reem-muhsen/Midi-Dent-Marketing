import { SearchX } from 'lucide-react'
import { CATEGORIES, type Product } from '../lib/types'
import ProductCard from './ProductCard'
import { categorySectionId } from '../lib/catalog'
export default function Catalog({products,onClear,onAdd}:{
  products:Product[];onClear:()=>void;onAdd:(p:Product,q:number)=>void
}) {
  return <section id="products" className="catalog-section">
    <div className="container">
      <div className="section-heading">
        <h2>Our Featured Products</h2>
        <p>Choose from a wide range of high-quality equipment.</p>
      </div>
      {!products.length ? <div className="empty-results"><SearchX size={36}/><h3>No products found</h3><p>Try a different search.</p><button className="cta-button" onClick={onClear}>Clear search</button></div> :
        CATEGORIES.map(cat=>{
          const list=products.filter(p=>p.category===cat)
          return list.length ? <section key={cat} className="category-section" id={categorySectionId(cat)} aria-label={cat}>
            <h3>{cat}</h3>
            <div className="products-grid">{list.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div>
          </section>:null
        })}
    </div>
  </section>
}
