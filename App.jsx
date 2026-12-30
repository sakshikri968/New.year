import {useRef,useState} from 'react'
import {AnimatePresence,MotionConfig,motion} from 'motion/react'
import {Music,VolumeX} from 'lucide-react'
import {Welcome,Envelope,Gallery,Letter,Finale} from './Screens'
import Countdown,{unlockAt} from './Countdown'
const screens=[Welcome,Envelope,Gallery,Letter,Finale]
export default function App(){
 const [i,setI]=useState(0),[on,setOn]=useState(false),[bad,setBad]=useState(false),a=useRef()
 const [locked,setLocked]=useState(()=>Date.now()<unlockAt)
 const play=()=>a.current.play().catch(()=>{})
 const next=()=>{if(i===0)play();setI((i+1)%5)}
 const S=screens[i]
 return <MotionConfig reducedMotion="user">
  <audio ref={a} src="./audio/piano.mp3" loop onPlay={()=>setOn(true)} onPause={()=>setOn(false)} onError={()=>setBad(true)}/>
  <header><span className="foryou">For You ♡</span>
   <div className="player"><button disabled={bad} aria-pressed={on} onClick={()=>on?a.current.pause():play()}>{on?<Music size={16}/>:<VolumeX size={16}/>}{bad?'No audio':on?'Music ON':'Music OFF'}</button>
   <input type="range" aria-label="Volume" min="0" max="1" step=".05" defaultValue="1" onChange={e=>a.current.volume=+e.target.value}/></div></header>
  <div className="petals" aria-hidden>{Array.from({length:14},(_,k)=><i key={k} style={{left:`${k*7.3}%`,animationDelay:`${-k*1.7}s`,animationDuration:`${9+k%5*2}s`}}/>)}</div>
  {locked?<main><Countdown done={()=>setLocked(false)}/></main>:<AnimatePresence mode="wait"><motion.main key={i} initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} exit={{opacity:0,filter:'blur(8px)'}} transition={{duration:.6}}><S next={next}/></motion.main></AnimatePresence>}
 </MotionConfig>}
