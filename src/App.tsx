import {useEffect,useState,ReactNode} from 'react'
import {AnimatePresence,motion as m} from 'framer-motion'
import {ArrowLeft,Heart,Star,Volume2,VolumeX,Lock} from 'lucide-react'

const load=()=>{try{const n=Number(localStorage.getItem('step'));return n>=0&&n<7?Math.floor(n):0}catch{return 0}}
let ctx:AudioContext|undefined
function chime(){try{ctx??=new AudioContext();void ctx.resume();[660,880,1320].forEach((f,i)=>{const o=ctx!.createOscillator(),g=ctx!.createGain(),t=ctx!.currentTime+i*.09;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g).connect(ctx!.destination);o.start(t);o.stop(t+.5)})}catch{}}

const Btn=({children,onClick}:{children:ReactNode,onClick:()=>void})=><m.button className="btn" whileTap={{scale:.94}} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.4}} onClick={onClick}>{children}</m.button>
const Text=({t,d=0}:{t:string,d?:number})=><m.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:d}}>{t}</m.p>
const Burst=({n=36}:{n?:number})=><div className="burst" aria-hidden>{Array.from({length:n},(_,i)=>{const a=i*2.4,r=90+(i*37)%220;return <m.span key={i} initial={{x:0,y:0,opacity:1}} animate={{x:Math.cos(a)*r,y:Math.sin(a)*r,opacity:0,scale:1.8}} transition={{duration:1.8,delay:(i%6)*.05}}>❤</m.span>})}</div>
const Fall=({c}:{c:string})=><div className="fall" aria-hidden>{Array.from({length:28},(_,i)=><span key={i} style={{left:`${(i*37)%100}%`,animationDelay:`-${(i*1.7)%9}s`,animationDuration:`${7+i%5}s`,fontSize:10+i%4*4}}>{c[i%c.length]}</span>)}</div>

const cards=[['Твоя улыбка','Она способна сделать даже самый обычный день особенным.'],['Твои глаза','В них можно потеряться и совершенно не хотеть находить дорогу обратно.'],['Твой характер','В тебе есть что-то такое, что невозможно описать словами.'],['Ты сама','Потому что ты — это ты. И именно такой ты мне очень дорога.']]
const wishes=['Пусть этот год подарит тебе бесконечное количество счастливых моментов.','Пусть все твои мечты постепенно становятся реальностью.','Пусть здоровье, счастье и любовь всегда будут рядом.','Пусть в твоей жизни будет больше поводов для искренней улыбки.','И пусть всё, о чём ты молча мечтаешь, однажды обязательно сбудется.']
const letter=['Знаешь, я хочу, чтобы в новом году у тебя было как можно больше поводов улыбаться. Чтобы все тревоги становились меньше, мечты — ближе, а каждый новый день приносил что-то хорошее.','Я хочу, чтобы ты всегда чувствовала себя любимой, нужной и особенной. Чтобы рядом были люди, с которыми можно быть собой, смеяться до слёз и не бояться показывать свои настоящие эмоции.','Спасибо тебе за то, что ты есть в моей жизни. ❤️']
const greet=['Пусть 2027 год станет для тебя годом исполнения желаний, невероятных возможностей, счастливых моментов и новых открытий.','Желаю тебе огромного счастья, крепкого здоровья, душевного спокойствия, искренних улыбок и тепла.','Пусть в твоей жизни будет меньше переживаний, больше радости, меньше грустных дней и намного больше поводов чувствовать себя счастливой.','Я очень хочу, чтобы этот год принёс тебе всё самое прекрасное. Ты заслуживаешь этого!']

function Stage({step,next,restart,sfx}:{step:number,next:()=>void,restart:()=>void,sfx:()=>void}){
 const [open,setOpen]=useState<number[]>([])
 const [flag,setFlag]=useState(false)
 const [hug,setHug]=useState(0)
 const tap=(i:number)=>{sfx();setOpen(o=>o.includes(i)?o:[...o,i])}
 const show=()=>{sfx();setFlag(true)}
 switch(step){
 case 0:return <><m.div className="gift" animate={{rotate:[0,-6,6,0]}} transition={{repeat:Infinity,duration:2,repeatDelay:1}}>🎁</m.div><h1>У меня для тебя кое-что особенное... ❤️</h1><Text d={.3} t="Это маленький сюрприз, который я подготовил специально для тебя."/><Btn onClick={next}>Открыть мой сюрприз ✨</Btn></>
 case 1:return <><h2>Прежде чем мы встретим Новый год, я хочу кое-что тебе сказать...</h2><div className="decor">🌹 ✨ 🌹</div>
  <m.button className="bigheart" aria-label="Нажми на сердечко" onClick={show} animate={flag?{scale:0,opacity:0}:{scale:[1,1.15,1]}} transition={flag?{duration:.3}:{repeat:Infinity,duration:1.2}}><Heart size={96} fill="currentColor"/></m.button>
  {flag?<><Burst/><Text d={.5} t="Моё сердце становится чуточку теплее каждый раз, когда я думаю о тебе."/></>:<small>Нажми на сердечко</small>}<Btn onClick={next}>Я тебя слушаю 💗</Btn></>
 case 2:return <><h2>Знаешь, что делает тебя особенной?</h2><div className="grid">{cards.map(([a,b],i)=><m.button key={a} className={open.includes(i)?'card on':'card'} onClick={()=>tap(i)} animate={open.includes(i)?[{rotateY:[90,0]},{scale:[.6,1.06,1]},{rotate:[-8,5,0]},{y:[40,0]}][i]:{}}><b>{a}</b><span>{open.includes(i)?b:'нажми ♡'}</span></m.button>)}</div>{open.length===4&&<Btn onClick={next}>Хочу узнать дальше ❤️</Btn>}</>
 case 3:return <><h2>А теперь самое главное...</h2>{!flag?<><m.div className="env" animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:3}}><span>❤</span></m.div><Btn onClick={show}>Открыть письмо 💌</Btn></>:<><m.article className="letter" initial={{scaleY:0,y:-60}} animate={{scaleY:1,y:0}} transition={{duration:.9}}>{letter.map((t,i)=><Text key={i} d={.8+i*.8} t={t}/>)}</m.article><Btn onClick={next}>Дальше ✨</Btn></>}</>
 case 4:return <><h2>А теперь загадай желание... ✨</h2><small>Открой все пять звёздочек</small><div className="sky">{wishes.map((_,i)=><m.button key={i} aria-label={`Звёздочка ${i+1}`} className={open.includes(i)?'star on':'star'} style={{left:`${[8,28,45,63,80][i]}%`,top:`${[55,15,60,10,48][i]}%`}} whileTap={{scale:1.8,rotate:72}} onClick={()=>{tap(i);setHug(i+1)}}><Star fill="currentColor"/></m.button>)}</div>{hug>0&&<Text key={hug} t={wishes[hug-1]}/>}{open.length===5&&<Btn onClick={next}>Мой главный сюрприз 🎆</Btn>}</>
 case 5:return <><Fall c="❄•✦❄"/><div className="lights">{'●●●●●●●●●'.split('').map((c,i)=><i key={i} style={{animationDelay:`${i*.2}s`}}>{c}</i>)}</div><div className="year">{[...'2027'].map((d,i)=><m.span key={i} initial={{y:-120,opacity:0,rotate:-30}} animate={{y:0,opacity:1,rotate:0}} transition={{delay:i*.25,type:'spring'}}>{d}</m.span>)}</div><h2>С НОВЫМ 2027 ГОДОМ, МОЯ ЛЮБИМАЯ! ❤️</h2>{greet.map((t,i)=><Text key={i} d={1.2+i*.7} t={t}/>)}<h1>Обнимаю тебя крепко-крепко! ❤️</h1><Btn onClick={next}>И ещё кое-что…</Btn></>
 default:return <><Fall c="✦·♥·"/><h2>И знаешь... Среди всех желаний на этот год у меня есть одно особенное — чтобы у тебя всегда были причины улыбаться. И чтобы я тоже мог быть одной из них. ❤️</h2>
  {flag?<m.p className="secret" initial={{opacity:0,filter:'blur(12px)'}} animate={{opacity:1,filter:'blur(0px)'}} transition={{duration:1.5}}>Признаюсь: когда я загадываю своё желание на новый год, в нём обязательно есть ты.</m.p>:<button className="link" onClick={show}><Lock size={14}/> Секретное послание</button>}
  <Btn onClick={()=>{sfx();setHug(h=>h+1)}}>Обними меня 🤗</Btn>{hug>0&&<><Burst key={hug} n={70}/><h1>Считай, что я тебя сейчас крепко-крепко обнял!</h1></>}<Btn onClick={restart}>Посмотреть ещё разочек ✨</Btn></>
 }
}

export default function App(){
 const [step,setStep]=useState(load)
 const [sound,setSound]=useState(false)
 useEffect(()=>{try{localStorage.setItem('step',String(step))}catch{}window.scrollTo(0,0)},[step])
 const sfx=()=>{if(sound)chime()}
 const go=(n:number)=>{sfx();setStep(n)}
 return <main className={`s${step}`}>
  <header>{step>0?<button aria-label="Назад" onClick={()=>go(step-1)}><ArrowLeft/></button>:<span/>}
   <div className="dots" aria-label={`Этап ${step+1} из 7`}>{Array.from({length:7},(_,i)=><i key={i} className={i<=step?'on':''}/>)}</div>
   <button aria-label={sound?'Выключить звук':'Включить звук'} onClick={()=>{if(!sound)chime();setSound(!sound)}}>{sound?<Volume2/>:<VolumeX/>}</button></header>
  <AnimatePresence mode="wait"><m.section key={step} initial={{opacity:0,scale:.92,filter:'blur(8px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} exit={{opacity:0,scale:1.06}} transition={{duration:.45}}>
   <Stage step={step} next={()=>go(step+1)} restart={()=>go(0)} sfx={sfx}/></m.section></AnimatePresence>
 </main>
}
