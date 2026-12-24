import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { imageUrl } from '../lib/catalog'
export default function Hero({onBrowse}:{onBrowse:()=>void}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=canvasRef.current
    const ctx=canvas?.getContext('2d')
    if(!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf=0, width=0,height=0
    const particles = Array.from({length:62},()=>({x:Math.random(),y:Math.random(),size:1+Math.random()*2.1,vx:(Math.random()-.5)*.0005,vy:(Math.random()-.5)*.0005,opacity:.12+Math.random()*.36}))
    function resize(){
      const rect=canvas!.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,2)
      width=rect.width;height=rect.height
      canvas!.width=Math.round(width*dpr);canvas!.height=Math.round(height*dpr)
      ctx!.setTransform(dpr,0,0,dpr,0,0)
    }
    function tick(){
      ctx!.clearRect(0,0,width,height)
      for (const p of particles) {
        p.x=(p.x+p.vx+1)%1;p.y=(p.y+p.vy+1)%1
        ctx!.beginPath();ctx!.arc(p.x*width,p.y*height,p.size,0,Math.PI*2)
        ctx!.fillStyle='rgba(0,123,255,'+p.opacity+')';ctx!.fill()
      }
      raf=requestAnimationFrame(tick)
    }
    const observer=new ResizeObserver(resize)
    observer.observe(canvas);resize();tick()
    return ()=>{cancelAnimationFrame(raf);observer.disconnect()}
  },[])
  return <section id="hero" className="hero">
    <div className="hero-watermark" style={{backgroundImage:'url("'+imageUrl('images/MD.png')+'")'}} aria-hidden="true"/>
    <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true"/>
    <div className="hero-content">
      <h1>MEDI <span>DENT</span></h1>
      <p>Providing high-quality dental and medical products for clinics, medical centers, and laboratories.</p>
      <button className="cta-button" onClick={onBrowse}>Browse Our Products Now</button>
    </div>
    <button className="scroll-cue" onClick={onBrowse} aria-label="Scroll to products"><ChevronDown size={26}/></button>
  </section>
}
