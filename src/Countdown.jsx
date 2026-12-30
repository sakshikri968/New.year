import {useEffect,useState} from 'react'
import {name} from './content'
export const unlockAt=new Date(2027,0,1).getTime()
export default function Countdown({done}){
 const [now,setNow]=useState(Date.now())
 useEffect(()=>{const t=setInterval(()=>{setNow(Date.now());if(Date.now()>=unlockAt)done()},1000);return()=>clearInterval(t)},[])
 const s=Math.max(0,Math.ceil((unlockAt-now)/1000))
 const units=[['Days',s/86400],['Hours',s/3600%24],['Mins',s/60%60],['Secs',s%60]]
 return <section className="center finale"><div className="hero dim"/>
  <p className="caps">A special surprise for</p><h1 className="script neon">{name} ♡</h1>
  <div className="timer" role="timer">{units.map(([l,v])=><div key={l}><b className="script neon">{String(Math.floor(v)).padStart(2,'0')}</b><span className="caps">{l}</span></div>)}</div>
  <p className="serif">Your surprise opens at midnight, as 2027 begins…</p>{location.hash==='#preview'&&<button className="btn" onClick={done}>Skip countdown (testing)</button>}</section>}
