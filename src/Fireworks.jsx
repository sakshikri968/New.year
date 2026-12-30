import {useEffect,useRef} from 'react'
export default function Fireworks(){
 const r=useRef()
 useEffect(()=>{const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
  const c=r.current,x=c.getContext('2d'),cols=['#ff4fa3','#ffc1da','#f0b59a','#fff5ee'];let p=[],f=0,id
  const size=()=>{c.width=c.clientWidth;c.height=c.clientHeight};size();addEventListener('resize',size)
  const burst=(X,Y)=>{const col=cols[Math.random()*4|0],n=c.width<600?32:60
   for(let i=0;i<n;i++){const a=i/n*6.283,s=1+Math.random()*2.5;p.push({x:X,y:Y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,col})}}
  const box=c.parentElement,tap=e=>{if(e.target.closest('button'))return;const b=c.getBoundingClientRect();burst(e.clientX-b.left,e.clientY-b.top)}
  box.addEventListener('click',tap)
  const tick=()=>{id=requestAnimationFrame(tick)
   if(!calm&&f++%45===0)burst(Math.random()*c.width,Math.random()*c.height*.45)
   x.clearRect(0,0,c.width,c.height)
   p=p.filter(q=>q.l>0);for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.025;q.vx*=.98;q.l-=.013;x.globalAlpha=Math.max(q.l,0);x.fillStyle=q.col;x.fillRect(q.x,q.y,2.5,2.5)}}
  tick();return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);box.removeEventListener('click',tap)}},[])
 return <canvas ref={r} className="fx" aria-hidden/>}
