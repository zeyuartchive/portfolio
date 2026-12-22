;(()=>{
  const fine=matchMedia('(any-hover:hover) and (any-pointer:fine) and (forced-colors:none)')
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  const root=document.documentElement, reader=document.querySelector('dialog')
  const layer=document.createElement('div')
  layer.id='sun-cursor'
  layer.setAttribute('aria-hidden','true')
  // Same hollow centre and ray proportions as the print on the ribbon.
  const rays=Array.from({length:12},(_,i)=>
    `<rect x="-6" y="15" width="12" height="57" transform="rotate(${i*30})"/>`).join('')
  layer.innerHTML=`<div class="sun-point"><div class="sun-rays"><svg viewBox="-72 -72 144 144">${rays}</svg></div><div class="sun-note"></div></div>`
  const point=layer.firstElementChild, mark=point.firstElementChild, note=point.lastElementChild
  const native='input:not([data-sun-drag]),select,textarea,[contenteditable=true],video[controls],audio[controls]'
  const interactive='[data-sun-drag],a[href],button:enabled,summary,.sc-fallback,aside.ready,.sc-fabric.grabbing canvas,canvas[data-over-cloth]'
  let x=0,y=0,time=0,active=false,hint='',relax

  function rest(){
    clearTimeout(relax)
    mark.style.transition=''
    mark.style.transform=''
  }
  function hide(){
    if(!active)return
    active=false
    root.classList.remove('sun-active')
    point.classList.remove('down')
    rest()
  }
  function describe(target){
    if(!target||target.closest(native)){hide();return}
    const over=target.closest(interactive)
    point.classList.toggle('hot',!!over)
    let next=''
    if(over){
      if(over.matches('aside'))next='Pull'
      else if(over.matches('canvas,[data-sun-drag]'))next='Drag'
      else if(over.matches('.one-sheet button,.one-controls button,.sc-flip'))next='Flip'
      else if(over.matches('a[href^="#p/"],a[href^="#f/"]'))next='View <span>↗</span>'
    }
    if(next!==hint){note.innerHTML=next;hint=next}
    if(hint){
      note.classList.toggle('left',x>innerWidth-96)
      note.classList.toggle('up',y>innerHeight-50)
    }
  }
  function stretch(dx,dy,dt){
    const distance=Math.hypot(dx,dy)
    if(!distance||reduced.matches||document.body.classList.contains('paused'))return
    const angle=Math.atan2(dy,dx)
    const amount=Math.min(.4,distance/Math.max(8,dt)*.21)
    // Stretch along the velocity vector without rotating the artwork or delaying the hotspot.
    mark.style.transition='none'
    mark.style.transform=`rotate(${angle}rad) scale(${1+amount},${1-amount*.55}) rotate(${-angle}rad)`
    clearTimeout(relax)
    relax=setTimeout(()=>{
      mark.style.transition='transform .34s cubic-bezier(.22,1.6,.36,1)'
      mark.style.transform=''
    },32)
  }
  function track(e){
    if(e.pointerType!=='mouse'||!fine.matches){hide();return}
    if(!active&&e.type!=='pointermove'&&e.type!=='pointerdown')return
    if(active&&e.type==='pointermove')stretch(e.clientX-x,e.clientY-y,e.timeStamp-time)
    x=e.clientX;y=e.clientY;time=e.timeStamp
    point.style.transform=`translate3d(${x}px,${y}px,0)`
    point.classList.toggle('down',!!(e.buttons&1))
    if(!active){
      if(e.target.closest(native))return
      active=true
      root.classList.add('sun-active')
    }
    describe(e.target)
  }
  function refresh(){
    if(active&&!point.classList.contains('down'))describe(document.elementFromPoint(x,y))
  }
  // A modal lives above the document, and changing projects replaces its children.
  function mount(){
    const parent=reader.open?reader:document.body
    if(layer.parentNode!==parent)parent.append(layer)
    refresh()
  }
  mount()
  new MutationObserver(mount).observe(reader,{attributes:true,attributeFilter:['open'],childList:true})
  for(const type of ['pointermove','pointerdown','pointerup','pointerover']){
    document.addEventListener(type,track,{passive:true})
  }
  document.addEventListener('scroll',refresh,{capture:true,passive:true})
  document.addEventListener('motion',rest)
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)hide()})
  document.addEventListener('keydown',e=>{if(e.key==='Tab')hide()})
  for(const type of ['blur','pagehide','pointercancel','dragstart'])window.addEventListener(type,hide)
  document.addEventListener('visibilitychange',hide)
  fine.addEventListener('change',hide)
})()
