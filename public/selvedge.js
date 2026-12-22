// Coordinates are in hundredths of a ribbon width.
;(() => {
  const rail = document.querySelector('aside')
  const print = rail.querySelector('.disciplines')
  const words = Array.from(print.children, el => el.textContent)
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden','true')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const tau = Math.PI * 2
  const overlay = document.querySelector('dialog')
  const paused = () => document.body.classList.contains('paused')
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x))
  let time = 0, last = 0, frame, hover = false
  let w, h, text, step, loop, origin, count, diameter, clearance, rate
  let grip = null, anchor = 0, radius = 0
  // Underdamped displacement across and along the cloth.
  const across = {pos:0, speed:0}, along = {pos:0, speed:0}
  const moving = () => across.pos || along.pos || across.speed || along.speed
  function releaseSpring(axis, dt, frequency){
    const decay = 4.45
    const phase = frequency * dt
    const a = axis.pos, b = (axis.speed + decay*a)/frequency
    const flux = Math.exp(-decay*dt)
    axis.pos = flux*(a*Math.cos(phase)+b*Math.sin(phase))
    axis.speed = frequency*flux*(b*Math.cos(phase)-a*Math.sin(phase))-decay*axis.pos
    if(Math.abs(axis.pos)+Math.abs(axis.speed)/frequency<.12)axis.speed=axis.pos=0
  }
  function layout(){
    // Drift is measured in rail widths. Compensate for the narrower desktop
    // rail (3/2) and add 10% to the previous visual speed.
    rate = Number(getComputedStyle(rail).getPropertyValue('--rail-rate')) || 1
    w = rail.clientWidth
    const height = rail.clientHeight
    if (!w || !height) return
    const scale = Math.min(2.5, Math.max(1.6,devicePixelRatio))
    canvas.width = Math.round(4*w*scale)
    canvas.height = Math.round(height*scale)
    ctx.setTransform(canvas.width/400,0,0,canvas.height*w/(100*height),0,0)
    h = height*100/w
    radius = clamp(h*.245,245,425)
    const size = Math.min(w<45 ? 47 : 43, Math.max(1400/w,h*.035))
    const gap = Math.max(108,size*3.1)
    diameter=clamp(1.3*size,43,58)
    clearance=(gap-diameter)/2
    ctx.wordSpacing = size*.065+'px'
    let y=0
    text = words.map(label=>{
      const font = '395 '+size+'px Inter'
      const tracking = -size*.026+'px'
      ctx.font = font
      ctx.letterSpacing = tracking
      const m = ctx.measureText(label)
      const glyphs = Array.from(label,(char,j)=>{
        const width = ctx.measureText(char).width
        const center = ctx.measureText(label.slice(0,j+1)).width-width/2
        return {char,width,center}
      })
      const item={font, tracking, label, glyphs, y, length:m.width,
        baseline:(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2}
      y+=m.width+gap
      return item
    })
    loop=y
    step=loop/text.length
    origin=h*.5-text[1].y-text[1].length-gap*.5
    count=Math.ceil(h/loop)+2
    draw()
  }

  // A local pull tapers off along the strip. Compress the return stroke at
  // the left screen edge, keeping the printed words in view.
  function shape(){
    const x=across.pos<0 ? 21*Math.tanh(across.pos/21) : across.pos
    const dy=along.pos
    const focus=anchor+dy
    const width=radius*.76+Math.abs(x)*.53
    const center=y=>50+x*Math.exp(-.5*((y-focus)/width)**2)
    const slope=y=>(focus-y)*(center(y)-50)/(width*width)
    const map=y=>y+dy*Math.exp(-.5*((y-anchor)/radius)**2)
    const stretch=y=>Math.hypot(1,slope(y))
    return {center,slope,map,stretch}
  }
  function cloth(curve){
    ctx.fillStyle=getComputedStyle(print).backgroundColor
    if(!curve){ctx.fillRect(0,0,100,h);return}
    ctx.beginPath()
    for(let edge of [-1,1]){
      for(let j=0;j<=160;j++){
        const y=h*(edge<0?j:160-j)/160
        ctx.lineTo(curve.center(y)+edge*50*curve.stretch(y),y)
      }
    }
    ctx.closePath()
    ctx.fill()
  }
  // Use the same twelve rays and open centre as the Möbius print.
  // The gap between neighbouring labels drives the long axis of the sun.
  function sun(top,bottom,curve){
    const mid=(top+bottom)/2
    const y=curve?curve.map(mid):mid
    const tilt=curve?-Math.atan(curve.slope(y)):0
    const span=(curve?curve.map(bottom)-curve.map(top):bottom-top)*(curve?curve.stretch(y):1)
    const local=curve?Math.exp(-.5*((mid-anchor)/radius)**2):0
    const pullX=local*Math.tanh(Math.abs(across.pos)/145)
    const pullY=local*Math.tanh(Math.abs(along.pos)/radius)
    const tall=clamp((span-2*clearance)/diameter+.65*pullY,.48,1.9)
    const wide=clamp(1-.18*(tall-1)+.46*pullX,.78,1.48)
    ctx.save()
    ctx.translate(curve?curve.center(y):50,y)
    ctx.rotate(tilt)
    ctx.scale(diameter*wide/144,Math.min(span*.77,diameter*tall)/144)
    for(let i=0;i<12;i++){
      ctx.rotate(Math.PI/6)
      ctx.fillRect(-6,15,12,57)
    }
    ctx.restore()
  }
  function lettering(item,top,curve){
    ctx.font=item.font
    ctx.letterSpacing=item.tracking
    if(!curve){
      ctx.save()
      ctx.translate(50,top)
      ctx.rotate(Math.PI/2)
      ctx.fillText(item.label,0,item.baseline)
      ctx.restore()
      return
    }
    // Orient each printed glyph along the local tangent, keeping its baseline
    // centered even when the neighbouring sun is stretched or compressed.
    for(const {char,width,center} of item.glyphs){
      if(char===' ')continue
      const t=top+center
      const y=curve.map(t)
      const scale=(curve.map(t+1)-curve.map(t-1))*.5*curve.stretch(y)
      ctx.save()
      ctx.translate(curve.center(y),y)
      ctx.rotate(Math.atan2(1,curve.slope(y)))
      ctx.scale(scale,1)
      ctx.fillText(char,-width/2,item.baseline)
      ctx.restore()
    }
  }
  function draw(){
    if(!text)return
    const curve=moving()?shape():null
    ctx.clearRect(0,0,400,h+1)
    cloth(curve)
    ctx.fillStyle=getComputedStyle(rail).color
    const beat=time/3.6
    const drift=origin+(time*step*rate/11)%loop
    const drop=i=>-Math.sin(tau*(beat+i*.25))*step*.046
    for(let n=-2;n<count;n++){
      const base=drift+n*loop
      text.forEach((item,i)=>{
        const top=base+item.y+drop(i)
        const end=top+item.length
        const next=base+(text[i+1]?.y??loop)+drop(i+1)
        const margin=curve ? Math.abs(along.pos)+30:0
        if(top>h+margin||next<-margin)return
        if(end>=-margin)lettering(item,top,curve)
        if(end<h+margin)sun(end,next,curve)
      })
    }
  }
  function tick(now){
    const dt=last ? clamp(now-last,0,100)/1000 : 0
    last=now
    if(!hover&&!grip&&!paused())time+=dt
    if(!grip&&moving()){
      releaseSpring(across,dt,17)
      releaseSpring(along,dt,15)
    }
    draw()
    if(!grip&&(moving()||(!hover&&!paused())))frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=0
    if(paused()&&!grip)across.pos=across.speed=along.pos=along.speed=0
    if(!document.hidden&&!overlay.open)tick(performance.now())
  }
  function grab(e){
    if(grip||e.button!==0||!e.isPrimary)return
    rail.setPointerCapture(e.pointerId)
    rail.classList.add('pulling')
    const unit=100/w
    anchor=e.clientY*unit
    grip={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,unit,dx:across.pos,dy:along.pos}
    across.speed=along.speed=0
    sync()
  }
  function pull(e){
    if(!grip||grip.id!==e.pointerId)return
    const dt=Math.max(.008,(e.timeStamp-grip.time)/1000)
    const dx=(e.clientX-grip.x)*grip.unit+grip.dx
    const dy=(e.clientY-grip.y)*grip.unit+grip.dy
    const maxY=radius*.81
    const x=245*Math.tanh(dx/245)
    const y=maxY*Math.tanh(dy/maxY)
    across.speed=clamp(.62*across.speed+.38*(x-across.pos)/dt,-750,750)
    along.speed=clamp(.62*along.speed+.38*(y-along.pos)/dt,-900,900)
    across.pos=x
    along.pos=y
    grip.time=e.timeStamp
    draw()
  }
  function release(e){
    if(!grip||(e.pointerId!==undefined&&e.pointerId!==grip.id))return
    const id=grip.id
    if(e.timeStamp-grip.time>80)across.speed=along.speed=0
    if(e.type==="pointerup"&&Math.abs(across.pos)+Math.abs(along.pos)<4 && !paused()){
      across.speed=660
      along.speed=290
    }
    grip=null
    rail.classList.remove('pulling')
    if(rail.hasPointerCapture(id))rail.releasePointerCapture(id)
    hover=e.pointerType==='mouse'&&e.clientX>=0&&e.clientX<w&&e.clientY>=0&&e.clientY<rail.clientHeight
    sync()
  }
  document.fonts.load('395 45px Inter').then(()=>{
    rail.append(canvas)
    layout()
    rail.classList.add('ready')
    new ResizeObserver(layout).observe(rail)
    new MutationObserver(sync).observe(overlay,{attributes:true,attributeFilter:['open']})
    document.addEventListener('motion',sync)
    document.addEventListener('visibilitychange',sync)
    rail.addEventListener('transitionend',draw)
    rail.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync()}})
    rail.addEventListener('pointerleave',()=>{hover=false;sync()})
    rail.addEventListener('pointerdown',grab)
    rail.addEventListener('pointermove',pull)
    for(const name of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(name,release)
    window.addEventListener('blur',release)
    sync()
  })
})()
