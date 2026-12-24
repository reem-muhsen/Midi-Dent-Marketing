import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Phone, X } from 'lucide-react'
import { whatsappUrl, phone } from '../lib/catalog'
export default function Contact() {
  const [open,setOpen]=useState(false)
  const [visible,setVisible]=useState(false)
  const wrapper=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const onScroll=()=>setVisible(window.scrollY>200)
    const close=(e:MouseEvent)=>{if(!wrapper.current?.contains(e.target as Node))setOpen(false)}
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)}
    window.addEventListener('scroll',onScroll,{passive:true});onScroll()
    document.addEventListener('click',close);document.addEventListener('keydown',escape)
    return ()=>{window.removeEventListener('scroll',onScroll);document.removeEventListener('click',close);document.removeEventListener('keydown',escape)}
  },[])
  if(!visible)return null
  return <div className="contact-fab" ref={wrapper}>
    {open&&<div className="contact-popup">
      <h3>Contact Medi Dent</h3>
      <a href={'tel:+'+phone}><Phone size={16}/> Phone</a>
      <a href={whatsappUrl('مرحباً، أود الاستفسار عن المنتجات.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/> WhatsApp</a>
    </div>}
    <button className="fab-icon" type="button" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close contact':'Contact Medi Dent'} aria-expanded={open}>{open?<X size={27}/>:<MessageCircle size={28}/>}</button>
  </div>
}
