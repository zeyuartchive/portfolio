;(()=>{
 const host=$('#fragments'), field=$('#drift'), toggle=$('#floatMotion')
 if(!studies.length){
   host.remove()
   $('nav a[href="#fragments"]').remove()
   return
 }
 // Editorial placements in units of 1% of the usable width. The image is
 // always fitted inside its envelope. New prints continue on the next spread.
 // centre x, centre y, width, height, initial rotation, stacking order
 const desktop=[
  [15.2,23,24,32,-9,3], [44,16.4,33,25,5,2], [84.5,18,21,28,10,3],
  [61.4,32,18,18,-8,5], [29.2,48.5,18.5,28,7,5], [78.5,53.2,28,22,-5,3],
  [15.7,76.8,28,23,-6,2], [47,69,23,23,9,3], [81,82,23,23,-6,1],
  [31,99,20.5,28,-10,5], [57,102,20.5,28,8,5], [84,111,23,23,-5,3],
  [16,129,28,21.5,8,3], [45,135,19,28,-7,2], [73,144,24,31,6,4],
  [24,158,35,20,-5,3]
 ]
 const mobile=[
  [27,36,45,61,-8,2], [66,58,56,43,7,4], [68,111,45,60,9,2], [26,123,40,41,-9,5],
  [29,180,40,59,5,3], [67,207,57,45,-6,4], [34,259,54,44,-6,2], [71,282,43,46,9,5],
  [30,328,43,44,-6,2], [71,355,43,59,7,5], [30,392,42,57,-8,1],
  [69,426,48,49,7,4], [29,462,52,40,-6,5], [71,494,43,59,6,3],
  [29,532,45,58,-7,4], [68,566,57,33,6,5]
 ]
 const titles={letter:'Letter Carving Workshop',creative:'Creative Coding Workshop',kelli:'Kelli Anderson · Paper Workshop'}
 const finishes={letter:'curl',january:'calendar',kelli:'press',masonry:'press'}
 const hash=s=>Array.from(s).reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,41)
 const items=Array.from(field.children).map((link,i)=>{
   const item=studies[i], media=link.firstElementChild, seed=hash(item.id)
   const sheet=document.createElement('div')
   sheet.className='sheet'
   if(Object.hasOwn(finishes,item.id))sheet.classList.add('papergrain',finishes[item.id])
   if(item.title==='Multiple Formats Book Fair'&&Object.hasOwn(titles,item.id)){
     link.querySelector('span').textContent=titles[item.id]
     item.title=titles[item.id]+' — '+item.title
   }
   link.setAttribute('aria-label',item.title)
   link.draggable=media.draggable=false
   sheet.append(media)
   if(sheet.classList.contains('curl'))sheet.append(document.createElement('i'))
   link.prepend(sheet)
   const state={link,media,seed,ratio:0,angle:0,time:0,rate:.72+(seed%83)*.006,
     period:9+seed%8,phase:(seed%151)/24,delay:2+(i*3.8)%10,held:false,onscreen:false}
   function loaded(){
     const aspect=media.naturalWidth/media.naturalHeight||media.videoWidth/media.videoHeight
     if(aspect>0&&state.ratio!==aspect){state.ratio=aspect;layoutSoon()}
   }
   media.addEventListener('load',loaded)
   media.addEventListener('loadedmetadata',loaded)
   state.ratio=media.naturalWidth/media.naturalHeight||media.videoWidth/media.videoHeight||0
   link.addEventListener('pointerenter',e=>{
     if(e.pointerType==='mouse'){state.held=true;link.classList.add('front')}
   })
   link.addEventListener('pointerleave',()=>{state.held=false;link.classList.remove('front')})
   link.addEventListener('focus',()=>{state.focused=link.matches(':focus-visible')})
   link.addEventListener('blur',()=>{state.focused=false})
   return state
 })
 let unit=1, frame=0, previous=0, resizeFrame=0
 function layoutSoon(){
   if(!resizeFrame)resizeFrame=requestAnimationFrame(layout)
 }
 function layout(){
   resizeFrame=0
   const narrow=field.clientWidth<640
   const spread=narrow?mobile:desktop
   unit=field.clientWidth/100
   let edge=0
   items.forEach((state,i)=>{
     const page=Math.floor(i/spread.length)
     let [x,y,w,h,r,z]=spread[i%spread.length]
     if(page%2){x=100-x;r=-r}
     y+=page*(narrow?590:173)
     if(items.length===1){x=50;w=narrow?69:38;h=narrow?83:43;y=h*.6;r=-5}
     else if(items.length===2&&!narrow){x=i?67:32;y=i?24:20;w=i?40:31;h=36}
     const ratio=state.ratio||w/h
     w=Math.min(w,h*ratio)
     h=w/ratio
     state.angle=r
     Object.assign(state.link.style,{left:(x-w*.5)+'%',top:((y-h*.5)*unit)+'px',width:w+'%',height:(h*unit)+'px',zIndex:z})
     edge=Math.max(edge,y+h/2+w*.12)
     paint(state)
   })
   field.style.height=((edge+(narrow?9:4))*unit)+'px'
 }
 function paint(s){
   const t=s.time*s.rate,u=s.phase
   const size=Math.min(12,unit*1.45)
   // An isolated extra tilt every 9–16 seconds, returning with zero velocity.
   const cycle=(s.time-s.delay)/s.period
   const v=(cycle-Math.floor(cycle))*s.period/2.45
   const nudge=cycle>=0&&v<1?Math.sin(Math.PI*v)**2*Math.sin(4.4*v+.65)*Math.cos(Math.floor(cycle)*2.31+u):0
   const x=size*(.56*Math.sin(t*.72+u)+.27*Math.sin(t*1.23+u*2)+nudge*1.18)
   const y=size*(.8*Math.cos(t*.93+u*1.2)+.32*Math.sin(t*.41+u)-nudge*.65)
   const r=s.angle+1.9*Math.sin(t*.65+u)+.54*Math.cos(t*1.25-u)+4.4*nudge
   s.link.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) rotate('+r.toFixed(2)+'deg)'
   s.link.style.setProperty('--counter',(-r).toFixed(2)+'deg')
 }
 const paused=()=>document.body.classList.contains('paused')
 function animate(now){
   const dt=previous?Math.min(80,Math.max(0,now-previous))/1000:0
   previous=now
   for(const s of items){
     if(!s.onscreen||s.held||s.focused)continue
     s.time+=dt;paint(s)
   }
   frame=requestAnimationFrame(animate)
 }
 function sync(){
   cancelAnimationFrame(frame)
   previous=0
   toggle.textContent=paused()?'Play motion':'Pause motion'
   if(!document.hidden&&!dialog.open&&!paused()&&items.some(s=>s.onscreen))frame=requestAnimationFrame(animate)
 }
 toggle.onclick=()=>setPause(!paused())
 const observer=new IntersectionObserver(events=>{
   for(const event of events){
     const item=items.find(s=>s.link===event.target)
     item.onscreen=event.isIntersecting
   }
   sync()
 },{rootMargin:'70px'})
 if(dialog.open&&dialog.classList.contains('study'))route()
 layout()
 items.forEach(s=>observer.observe(s.link))
 new ResizeObserver(layoutSoon).observe(field)
 document.addEventListener('motion',sync)
 document.addEventListener('visibilitychange',sync)
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
 sync()
 if(location.hash==='#fragments'){
   const root=document.documentElement
   root.style.scrollBehavior='auto'
   host.scrollIntoView({behavior:'instant'})
   window.addEventListener('load',()=>requestAnimationFrame(()=>root.style.removeProperty('scroll-behavior')),{once:true})
 }
})()

// Keep long titles out of the navigation, including on narrow screens.
;(()=>{
 const panel=document.querySelector('dialog')
 function compact(){
   if(!panel.classList.contains('study'))return
   const next=panel.querySelector('#next')
   if(!next||next.hasAttribute('aria-label'))return
   next.setAttribute('aria-label','Next — '+next.textContent.replace(/ →$/,''))
   next.textContent='Next →'
 }
 new MutationObserver(compact).observe(panel,{childList:true})
 compact()
})()
