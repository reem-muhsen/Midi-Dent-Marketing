import { useCallback, useEffect, useState } from 'react'
import { productElementId } from '../lib/catalog'

const SPOTLIGHT_DURATION = 3000

/** Highlights the existing card without filtering or moving the catalog. */
export function useProductSpotlight() {
  const [active,setActive]=useState<{id:string}|null>(null)
  const clearSpotlight=useCallback(()=>setActive(null),[])
  const showSpotlight=useCallback((id:string)=>setActive({id}),[])

  useEffect(()=>{
    if(!active)return
    const card=document.getElementById(productElementId(active.id))
    if(!card){clearSpotlight();return}
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    card.scrollIntoView({behavior:reducedMotion?'instant':'smooth',block:'center',inline:'nearest'})
    let motion:Animation|undefined
    const wiggleTimer=window.setTimeout(()=>{
      if(reducedMotion||!card.animate)return
      motion=card.animate([
        {transform:'translateY(0) rotate(0) scale(1.01)',offset:0},
        {transform:'translateY(-5px) rotate(0) scale(1.025)',offset:.18},
        {transform:'translateY(0) rotate(-1.5deg) scale(1.01)',offset:.37},
        {transform:'translateY(0) rotate(1.5deg) scale(1.01)',offset:.52},
        {transform:'translateY(0) rotate(-1deg) scale(1.01)',offset:.69},
        {transform:'translateY(-3px) rotate(0) scale(1.02)',offset:.84},
        {transform:'translateY(0) rotate(0) scale(1.01)',offset:1}
      ],{duration:1200,iterations:2,easing:'ease-in-out'})
    },350)
    const timer=window.setTimeout(clearSpotlight,SPOTLIGHT_DURATION)
    function keydown(e:KeyboardEvent){if(e.key==='Escape')clearSpotlight()}
    function outside(e:PointerEvent){if(!card!.contains(e.target as Node))clearSpotlight()}
    document.addEventListener('keydown',keydown)
    document.addEventListener('pointerdown',outside)
    return ()=>{
      window.clearTimeout(timer)
      window.clearTimeout(wiggleTimer)
      motion?.cancel()
      document.removeEventListener('keydown',keydown)
      document.removeEventListener('pointerdown',outside)
    }
  },[active,clearSpotlight])
  return {highlightedId:active?.id,showSpotlight,clearSpotlight}
}
