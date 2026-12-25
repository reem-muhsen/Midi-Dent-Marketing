import { CATEGORIES, type Product } from '../lib/types'
import ProductCard from './ProductCard'
import { categorySectionId } from '../lib/catalog'
export default function Catalog({products,onAdd,highlightedId}:{
  products:Product[];onAdd:(p:Product,q:number)=>void;highlightedId?:string
}) {
  return <section id="products" className="catalog-section">
    <div className="container">
      <div className="section-heading">
        <h2>Our Featured Products</h2>
        <p>Choose from a wide range of high-quality equipment.</p>
      </div>
      {CATEGORIES.map(cat=>{
          const list=products.filter(p=>p.category===cat)
          return list.length ? <section key={cat} className="category-section" id={categorySectionId(cat)} aria-label={cat}>
            <h3>{cat}</h3>
            <div className="products-grid">{list.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} highlighted={highlightedId===p.id}/>)}</div>
          </section>:null
        })}
    </div>
  </section>
}
