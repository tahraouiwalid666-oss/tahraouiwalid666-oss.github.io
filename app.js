const $=s=>document.querySelector(s), names=['Prison Break','SoukConnect','Settat Drought'], repos=['PrisonBreak','soukconnect','settat-drought-analysis'], tags=['Python · Pygame','Python · Git','Climate data · Python'], texts=[
['Trois clés, une sortie et deux gardes. Le premier me poursuit avec A*, le second essaie de me couper la route avec Dijkstra.','Three keys, one exit and two guards. One uses A* to chase me while the other uses Dijkstra to cut me off.'],
['Un projet en binôme pour présenter les produits des coopératives artisanales marocaines. J’ai piloté la mise en place du dépôt Git.','A two-person project showcasing goods from Moroccan artisan cooperatives. I led the initial Git setup.'],
['Comment repérer les périodes sèches à Settat ? Ce projet explore les variations des précipitations à travers le temps.','When do dry spells occur in Settat? This project explores changes in rainfall over time.']]
let i=0,en=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const tabs=names.map((n,j)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>show(j);$('.tabs').append(b);return b})
let workVisible=false,workHeld=false,workClock
const workToggle=$('#autoWork'),repoLink=$('#repo')
const meter=document.createElement('span')
meter.className='workProgress'
meter.setAttribute('aria-hidden','true')
function scheduleWork(){
 workClock?.cancel()
 workToggle.hidden=paused
 workToggle.textContent=workHeld?'▶':'Ⅱ'
 workToggle.setAttribute('aria-label',workHeld?(en?'Resume projects':'Relancer le défilement des projets'):(en?'Pause projects':'Suspendre le défilement des projets'))
 const run=workVisible&&!workHeld&&!paused&&!document.hidden&&!repoLink.matches(':focus,:hover')
 $('article').setAttribute('aria-live',run?'off':'polite')
 if(!run)return
 tabs[i].append(meter)
 workClock=meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:7500,easing:'linear'})
 workClock.onfinish=()=>show(i+1)
}
workToggle.onclick=()=>{workHeld=!workHeld;scheduleWork()}
new IntersectionObserver(([e])=>{workVisible=e.intersectionRatio>=.45;scheduleWork()},{threshold:.45}).observe($('article'))
document.addEventListener('visibilitychange',scheduleWork)
for(const evt of ['pointerenter','pointerleave','focus','blur'])repoLink.addEventListener(evt,scheduleWork)
function show(j){const direction=j<i?-1:1;i=(j+3)%3;tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===i));$('h3').textContent=names[i];$('article strong').textContent=tags[i];$('article p').textContent=texts[i][en];$('#repo').href='https://github.com/tahraouiwalid666-oss/'+repos[i];const art=$('.art'),route=$('.pursuit')
 const restart=!art.classList.contains('chase')||route.animationsPaused()
 art.classList.toggle('chase',i===0)
 if(paused||i!==0)route.pauseAnimations()
 else if(restart){route.setCurrentTime(0);route.unpauseAnimations()}
 const src=['neural-game-dark.svg','souk-still.svg','climate-still.svg'][i]
 if($('#shot').getAttribute('src')!==src)$('#shot').src=src
 $('#shot').alt=names[i]
 if(!paused){
   $('article').getAnimations().forEach(a=>a.cancel())
   $('article').animate([{opacity:0,transform:'translateX('+direction*26+'px)'},{opacity:1,transform:'none'}],{duration:580,easing:'cubic-bezier(.2,.75,.24,1)'})
 }
 scheduleWork()
}
$('#next').onclick=()=>show(i+1);$('#prev').onclick=()=>show(i-1)
document.querySelectorAll('[data-en]').forEach(e=>e.dataset.fr=e.textContent)
$('#lang').onclick=()=>{en=1-en;document.documentElement.lang=en?'en':'fr';$('#lang').textContent=en?'FR':'EN';$('#lang').ariaLabel=en?'Français':'English';document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset[document.documentElement.lang]);show(i);clock()}
function motion(){document.documentElement.classList.toggle('stop',paused);$('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-pressed',paused);document.querySelectorAll('main section').forEach(e=>e.getAnimations().forEach(a=>a.finish()));show(i)}
$('#pause').onclick=()=>{paused=!paused;motion()};motion()

const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){if(!paused)target.animate([{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'none'}],{duration:650});observer.unobserve(target)}}))
document.querySelectorAll('main section').forEach(el=>observer.observe(el))
function clock(){$('.location').firstChild.textContent=en?'◉  Settat, Morocco  ·  ':'◉  Settat, Maroc  ·  ';$('time').textContent=new Date().toLocaleTimeString('fr-FR',{timeZone:'Africa/Casablanca',hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,15000)
$('#copy').onclick=async()=>{const m='tahraouiwalid666@gmail.com';try{await navigator.clipboard.writeText(m);$('#copy').textContent=en?'Copied!':'Copié !';setTimeout(()=>$('#copy').textContent=m+' ⧉',1700)}catch{prompt('Email',m)}}
const canvas=$('canvas'),ctx=canvas.getContext('2d'),theme=$('#theme')
let light=localStorage.getItem('wt-theme')==='light',rotation=0,hover=0,aim=0,stamp=0
function palette(){document.documentElement.classList.toggle('light',light);theme.textContent=light?'☾':'☀';theme.ariaLabel=light?'Dark mode':'Light mode'}
palette();theme.onclick=()=>{light=!light;palette();localStorage.setItem('wt-theme',light?'light':'dark');draw()}
function resize(){let s=Math.min(2,devicePixelRatio);canvas.width=canvas.clientWidth*s;canvas.height=canvas.clientHeight*s;draw()}
$('header').onpointermove=e=>aim=(e.clientX/innerWidth-.5)*.54
const {cos,sin,PI}=Math
function draw(){
 const w=canvas.width,h=canvas.height,r=Math.min(w,h)*.173
 ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w*.50,h*.5);ctx.rotate(-.34+hover)
 const points=[]
 for(let j=0;j<160;j++){
 const t=j*PI/80,a=t*2+rotation*.25,b=t*3+rotation,rad=1.4+.53*cos(b)
 for(let l=0;l<34;l++){
 let q=l*PI/17+t*2,rr=rad+.51*cos(q),x=rr*cos(a),y=rr*sin(a),z=.83*sin(b)+.51*sin(q),depth=(z+1.4)/2.8
 points.push([x*r,(y*.89+z*.30)*r,depth,l,j])
 }}
 points.sort((a,b)=>a[2]-b[2])
 for(let [x,y,d,l,j] of points){
 ctx.fillStyle=light?'rgba(69,38,155,'+(.15+.8*d)+')':'hsla('+(245+22*sin(j*.039))+',98%,'+(52+d*43)+'%,'+(.22+.78*d)+')'
 ctx.beginPath();ctx.arc(x,y,Math.max(.85,r*(.005+.013*d)),0,PI*2);ctx.fill()
 }
 ctx.restore()
}
function tick(ts){if(!paused&&ts-stamp>33&&scrollY<innerHeight){rotation+=Math.min(60,ts-stamp)*.00034;hover+=(aim-hover)*.07;stamp=ts;draw()}requestAnimationFrame(tick)}
addEventListener('resize',resize);resize();requestAnimationFrame(tick)
const badge=$('#badge'),rig=$('.rig'),cords=document.querySelectorAll('.strap path')
let dx=0,dy=0,vx=0,vy=0,grab=null,last=0,angle=6
const intro=$('.hero'), ribbonText=$('.strap textPath')
function paintBadge(){
 const width=rig.clientWidth,height=rig.clientHeight,mid=width/2,rad=angle*Math.PI/180
 const x=mid+dx+Math.sin(rad)*badge.offsetHeight*.55,y=badge.offsetTop+dy-Math.cos(rad)*badge.offsetHeight*.55
 badge.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) rotate('+angle+'deg)'
 const top=innerWidth<=760?intro.offsetTop+intro.offsetHeight+18-rig.offsetTop:0
 for(const c of cords)c.setAttribute('d','M'+mid+' '+top+' Q'+(mid+dx*.22)+' '+(top+(y-top)*.65)+' '+x+' '+y)
 const length=Math.hypot(x-mid,y-top)*(innerWidth<=760?1.18:1)
 const label=length>208?'WT  ✦  AI ENGINEERING  ✦  WT':length>152?'WT  ✦  AI ENGINEERING':length>98?'WT  ✦  INNIA':length>55?'WT ✦ AI':length>28?'WT':''
 if(ribbonText.textContent!==label)ribbonText.textContent=label
}
function settle(ts){
 const dt=Math.min((ts-last)/16.67,2);last=ts
 if(!grab&&!paused){
 vx=(vx-dx*.044*dt)*Math.pow(.84,dt);vy=(vy-dy*.06*dt)*Math.pow(.8,dt);dx+=vx*dt;dy+=vy*dt
 angle+=(5+Math.sin(ts*.0014)*2-dx*.065-angle)*.14*dt
 paintBadge()
 }
 requestAnimationFrame(settle)
}
function moveBadge(x,y){
 const limX=Math.max(0,(rig.clientWidth-badge.offsetWidth)*.45),limY=Math.max(0,(rig.clientHeight-badge.offsetHeight)*.32)
 dx=Math.max(-limX,Math.min(limX,x));dy=Math.max(-limY,Math.min(limY,y));angle=5-dx*.08;paintBadge()
}
badge.onpointerdown=e=>{if(grab||e.button!==0)return;badge.setPointerCapture(e.pointerId);grab={id:e.pointerId,x:e.clientX-dx,y:e.clientY-dy};vx=vy=0}
badge.onpointermove=e=>{if(grab?.id===e.pointerId)moveBadge(e.clientX-grab.x,e.clientY-grab.y)}
badge.onlostpointercapture=e=>{if(grab?.id===e.pointerId)grab=null}
badge.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();moveBadge(dx+(e.key==='ArrowLeft'?-55:e.key==='ArrowRight'?55:0),dy+(e.key==='ArrowUp'?-35:e.key==='ArrowDown'?35:0))}else if(e.key==='Enter'||e.key===' '){moveBadge(0,0);vx=vy=0}}
$('#lang').addEventListener('click',()=>badge.setAttribute('aria-label',en?badge.dataset.label:'Déplacer le badge avec les flèches, Entrée pour recentrer'))
addEventListener('resize',()=>moveBadge(0,0));paintBadge();requestAnimationFrame(settle)

{
 const scene=$('.skillScene'),reel=$('.reel'),detail=$('.detail')
 const originals=[...reel.children],n=originals.length
 for(const edge of ['before','after']){
   const copies=originals.map(b=>{const c=b.cloneNode(true);c.tabIndex=-1;c.setAttribute('aria-hidden','true');return c})
   if(edge==='before')reel.prepend(...copies);else reel.append(...copies)
 }
 const buttons=[...reel.children]
 let pos=0,visible=false,busy=false,timer
 reel.style.setProperty('--start',-n-.5)
 $('#lang').addEventListener('click',()=>buttons.forEach(b=>b.querySelector('span').textContent=en?b.dataset.enName:b.dataset.frName))
 function select(){
   scene.style.setProperty('--hue',originals[(pos+n)%n].dataset.hue)
   buttons.forEach((b,j)=>{
     b.classList.toggle('current',j===n+pos)
     b.tabIndex=j===n+pos?0:-1
   })
   reel.style.setProperty('--pos',pos)
 }
 function schedule(){
   clearTimeout(timer)
   if(!paused&&visible&&!busy&&!document.hidden&&!scene.matches(':focus-within'))timer=setTimeout(()=>advance(1),3800)
 }
 function advance(delta,keyboard=false){
   if(busy||!delta)return
   clearTimeout(timer)
   busy=true
   pos+=delta
   reel.classList.add('glide')
   detail.classList.add('changing')
   select()
   setTimeout(()=>{
     pos=(pos+n)%n
     reel.classList.remove('glide')
     select()
     ;[...detail.children].forEach((s,j)=>s.hidden=j!==pos)
     detail.classList.remove('changing')
     if(keyboard)originals[pos].focus({preventScroll:true})
     busy=false
     schedule()
   },paused?0:740)
 }
 buttons.forEach((b,j)=>{
   b.onmousedown=e=>e.preventDefault()
   b.onclick=()=>{b.blur();advance(j-n-pos);schedule()}
   b.onkeydown=e=>{
     if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowRight'?1:-1,true)}
   }
 })
 select()
 new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.55;schedule()},{threshold:.55}).observe(scene)
 scene.addEventListener('focusin',schedule)
 scene.addEventListener('focusout',()=>setTimeout(schedule,0))
 document.addEventListener('visibilitychange',schedule)
 $('#pause').addEventListener('click',schedule)
}
