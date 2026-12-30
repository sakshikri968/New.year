import {useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {motion,AnimatePresence} from 'motion/react'
import {ArrowRight,Mail,X,ChevronLeft,ChevronRight,Mouse} from 'lucide-react'
import {name,photos,letter,wish,envelopeNote} from './content'
import Fireworks from './Fireworks'
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const Btn=({children,...p})=><button className="btn" {...p}>{children}<ArrowRight size={18}/></button>
function useIntro(){const r=useRef();useEffect(()=>{if(calm())return;const c=gsap.context(()=>gsap.from('.in',{y:28,opacity:0,stagger:.14,duration:.9,ease:'power3.out'}),r);return()=>c.revert()},[]);return r}
const Title=()=><><h1 className="in script gold">Happy<br/>New Year</h1><p className="in year">2027</p></>

export function Welcome({next}){return <section ref={useIntro()} className="welcome">
 <div className="hero" role="img" aria-label="A couple watching the full moon over the city"/><div className="moon"/>
 <img className="roses" src="./art/roses.webp" alt=""/>
 <div className="copy"><Title/><p className="in script sig">{name} ♡</p><p className="in serif">A little surprise awaits you…</p><span className="in"><Btn onClick={next}>Open Surprise</Btn></span></div>
 <p className="love script">With all my love ♡</p><Mouse className="scroll" aria-label="Open the surprise to continue"/>
</section>}

export function Envelope({next}){
 const r=useIntro(),tl=useRef(),[opened,setOpened]=useState(false)
 useEffect(()=>()=>tl.current?.kill(),[])
 const open=()=>{if(tl.current)return;const q=gsap.utils.selector(r)
  tl.current=gsap.timeline({onComplete:()=>setOpened(true)}).to(q('.seal'),{scale:1.4,opacity:0,duration:.4}).to(q('.ribbon'),{opacity:0,y:30,duration:.4},'<')
  .to(q('.flap'),{rotateX:180,duration:.9,ease:'power2.inOut'}).set(q('.flap'),{zIndex:0}).to(q('.paper'),{y:'-55%',duration:.8}).to({}, {duration:.4})
  if(calm())tl.current.progress(1)}
 return <section ref={r} className="center envscreen">
  <img className="deco l" src="./art/left.webp" alt=""/><img className="deco r" src="./art/globe.webp" alt="2027 snow globe"/>
  <p className="in caps">A special surprise for</p><h1 className="in script neon">{name} ♡</h1><p className="in caps">This new year… with all my love ♡</p>
  <div className="in"><button className="env" onClick={open} aria-label="Open envelope"><span className="back"/><span className="paper script">For you ♡</span><span className="front"/><span className="flap"/><span className="ribbon"></span><span className="seal">♛</span></button></div>
  <span className="in"><Btn onClick={open}><Mail size={18}/>Click to Open Your Surprise</Btn></span><p className="in caps">A new year, a new chapter… together ♡</p>
  {opened&&<motion.div className="lightbox note" initial={{opacity:0}} animate={{opacity:1}}><motion.article className="letter" initial={{y:140,scale:.6}} animate={{y:0,scale:1}} transition={{duration:.8}}><h2 className="script">{envelopeNote.title}</h2><p>{envelopeNote.text}</p></motion.article><Btn onClick={next}>See Our Memories</Btn></motion.div>}
 </section>}

export function Gallery({next}){
 const [n,setN]=useState(null),r=useIntro()
 const go=d=>setN(v=>(v+d+photos.length)%photos.length)
 useEffect(()=>{if(n===null)return;const k=e=>{if(e.key==='Escape')setN(null);if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[n])
 return <section ref={r} className="center page">
  <h2 className="script neon">Our Beautiful Memories ♡</h2><p className="serif">Every picture holds a little story.</p>
  <div className="grid-photos">{photos.map((p,i)=><button key={p} className="in polaroid" onClick={()=>setN(i)} aria-label={`Open photo ${i+1}`}><img loading="lazy" src={p} alt={`Memory ${i+1}`}/></button>)}</div>
  <Btn onClick={next}>Continue to Your Letter</Btn>
  <AnimatePresence>{n!==null&&<motion.div className="lightbox" role="dialog" aria-modal initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
   <img src={photos[n]} alt={`Memory ${n+1}`}/>
   <button autoFocus className="round x" aria-label="Close" onClick={()=>setN(null)}><X/></button>
   <button className="round p" aria-label="Previous" onClick={()=>go(-1)}><ChevronLeft/></button>
   <button className="round n" aria-label="Next" onClick={()=>go(1)}><ChevronRight/></button>
  </motion.div>}</AnimatePresence>
 </section>}

export function Letter({next}){return <section ref={useIntro()} className="center page">
 <article className="letter"><h2 className="in script">{letter.title}</h2>{letter.lines.map(l=><p key={l} className="in">{l}</p>)}<p className="in script right">{letter.sign}</p></article>
 <Btn onClick={next}>One Last Surprise</Btn></section>}

export function Finale({next}){return <section ref={useIntro()} className="center page finale">
 <div className="hero dim"/><Fireworks/><Title/><p className="in script sig">To my favorite person, {name} ♡</p><p className="in serif">{wish}</p><p className="in caps tap">Tap anywhere for more fireworks ♡</p><Btn onClick={next}>Replay Experience</Btn></section>}
