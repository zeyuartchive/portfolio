// Each image is a full spread. A turning leaf carries the outgoing page
// on one face and the incoming spread's opposite page on its reverse.
function boundBook(sheet, pages, onChange, signal){
 const canvas=sheet.querySelector('canvas'), ctx=canvas.getContext('2d')
 const total=pages.length
 const cache=new Map()
 const wrap=n=>(n+total)%total
 let current=0, wanted=0, active=false, moving=false, frame, quality
 let width,height,cx,cy,scale
 function picture(i){
  const url=pages[i].path+(quality?'':'-sm')+'.webp'
  if(!cache.has(url)){
   const img=new Image()
   img.src=url
   cache.set(url,img)
  }
  return cache.get(url)
 }
 function warm(){
  const keep=[current,wrap(current-1),wrap(current+1),wanted].map(picture)
  for(const [key,img] of cache)if(!keep.includes(img))cache.delete(key)
 }
 function line(context,points,fill){
  context.beginPath()
  points.forEach(([x,y],i)=>i?context.lineTo(x,y):context.moveTo(x,y))
  context.closePath()
  context.fillStyle=fill
  context.fill()
 }
 // A low arch at the binding with a flatter fore edge. Coordinates
 // are in page widths, with a slightly elevated camera above the book.
 const lift=u=>.15*(1-Math.exp(-14*u))-.135*u
 function point(side,x,z){
  return [cx+side*width*x*(1+.07*z),cy-height/2-width*z*.14,cy+height/2+width*z*.085]
 }
 function block(c,side,weight){
  const layers=Math.round((.015+.03*weight)*width)
  const contour=[]
  for(let j=0;j<=60;j++){
   const u=j/60,[x,y,bottom]=point(side,u,lift(u))
   if(!j)contour.push([x,y])
   contour.push([x,bottom])
   if(j===60)contour.push([x,y])
  }
  // The covers extend just past the cut edges of the paper.
  for(let j=layers+3;j>0;j--){
   const depth=j/layers
   const dx=side*(j*.64+Math.sin(j*37)*.36)
   const edge=contour.map(([x,y])=>{
    const u=Math.abs(x-cx)/width
    // All the leaves meet a common spine, even near the first and last page.
    const drop=j+(.027*width-layers)*Math.min(1,depth)*Math.exp(-16*u)
    return [x+dx*u,y+drop]
   })
   const grad=c.createLinearGradient(cx,0,cx+side*(width+Math.abs(dx)),0)
   const tone=j>layers?(j===layers+1?212:85):Math.round(176+33*Math.sin(1.23*j)+20*depth)
   for(const [pos,f] of [[0,.34],[.04,.76],[.17,1],[.86,.92],[.976,.85],[1,.59]]){
    const v=Math.floor(tone*f)
    grad.addColorStop(pos,'rgb('+v+','+v+','+(v-2)+')')
   }
   line(c,edge,grad)
  }
 }
 // Map narrow strips of the original page onto the projected surface.
 // Snapping shared boundaries to device pixels keeps the raster continuous.
 function strip(c,img,u,v,a,b){
  let [x,y,h]=a,[end,y2,h2]=b
  x=Math.round(x);end=Math.round(end)
  if(x===end)return
  const left=Math.min(u,v)*img.naturalWidth
  const top=(y+y2)/2
  c.drawImage(img,left,0,Math.abs(v-u)*img.naturalWidth,img.naturalHeight,
   Math.min(x,end),top,Math.abs(end-x),(h+h2)/2-top)
 }
 function flat(c,img,side){
  const middle=Math.round(cx), outer=Math.round(point(side,1,lift(1))[0])
  const n=Math.abs(outer-middle)
  // Resample along the projected width, keeping the printed type aligned.
  for(let j=0;j<n;){
   const k=Math.min(n,j+(j<n*.2?2:5))
   const a=j/n,b=k/n
   const p=point(side,a,lift(a)),q=point(side,b,lift(b))
   p[0]=middle+side*j;q[0]=middle+side*k
   strip(c,img,.5+side*.5*a,.5+side*.5*b,p,q)
   j=k
  }
  const shade=c.createLinearGradient(middle,0,outer,0)
  for(const [t,o] of [[0,.55],[.005,.39],[.019,.235],[.048,.115],[.092,.045],[.18,0],[.42,.009],[.85,.028],[.98,.045],[1,.09]]){
   shade.addColorStop(t,'rgba(31,24,16,'+o*(side===1?1:.77)+')')
  }
  const edge=[]
  for(let j=0;j<=90;j++){
   const [x,y,b]=point(side,j/90,lift(j/90))
   edge.push([x,y]);edge.unshift([x,b])
  }
  line(c,edge,shade)
 }
 function base(c,left,right,position){
  c.clearRect(0,0,canvas.width,canvas.height)
  const ratio=position/(total-1)
  block(c,-1,ratio)
  block(c,1,1-ratio)
  flat(c,left,-1)
  flat(c,right,1)
 }
 function curl(from,to,side,t){
  let x=0,z=0,prev=point(side,0,0)
  const bend=Math.sin(t*Math.PI), phase=Math.cos(t*Math.PI)
  const count=Math.ceil(width/3)
  for(let i=0;i<count;i++){
   const u=(i+.5)/count
   // Integrate the page tangent to preserve the length of the sheet.
   const angle=t*Math.PI+bend*(1.24*(.4-u)+.25*phase)
   x+=Math.cos(angle)/count
   z+=Math.sin(angle)/count
   const v=(i+1)/count
   const next=point(side,x,z+lift(v)*phase*phase)
   const face=next[0]>prev[0]?1:-1
   const a=Math.round(prev[0]),b=Math.round(next[0])
   if(a!==b){
    strip(ctx,face===side?from:to,.5+face*.5*i/count,.5+face*.5*v,prev,next)
    const darkness=.29*(1-Math.abs(Math.cos(angle)))+.4*Math.exp(-30*u)*phase*phase
    ctx.fillStyle='rgba(28,21,15,'+darkness+')'
    ctx.fillRect(Math.min(a,b),(prev[1]+next[1])/2,Math.abs(b-a),(prev[2]+next[2]-prev[1]-next[1])/2)
   }
   prev=next
  }
 }
 function paint(){
  const image=picture(current)
  if(!image.naturalWidth)return
  base(ctx,image,image,current)
  sheet.classList.add('one-ready')
  canvas.setAttribute('aria-label',pages[current].alt)
 }
 function animate(from,to,side,destination){
  return new Promise(done=>{
   const under=document.createElement('canvas')
   under.width=canvas.width;under.height=canvas.height
   base(under.getContext('2d'),side>0?from:to,side>0?to:from,destination)
   const start=performance.now()
   function draw(now){
    const dt=Math.min(1,Math.max(0,(now-start)/740))
    if(dt===1||document.body.classList.contains('paused')){done();return}
    const t=dt*dt*(3-2*dt)
    ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.drawImage(under,0,0)
    const strength=Math.sin(Math.PI*t)
    const shadow=ctx.createLinearGradient(cx-width,0,cx+width,0)
    const edge=.5+.45*side*Math.cos(Math.PI*t)
    shadow.addColorStop(0,'transparent')
    shadow.addColorStop(edge,'rgba(18,13,9,'+(.27*strength)+')')
    shadow.addColorStop(1,'transparent')
    ctx.fillStyle=shadow
    ctx.fillRect(cx-width,cy-height/2,width*2,height)
    curl(from,to,side,t)
    frame=requestAnimationFrame(draw)
   }
   frame=requestAnimationFrame(draw)
  })
 }
 function measure(){
  scale=Math.min(2.5,Math.max(2,devicePixelRatio))
  const w=Math.min(2800,Math.round(sheet.clientWidth*scale))
  if(!w||width&&canvas.width===w)return
  canvas.width=w;canvas.height=Math.round(w*13/17)
  cx=w/2;cy=canvas.height/2
  width=w*.477;height=width*11/8.5
  quality=w>1088
 }
 async function render(direction){
  if(moving||signal.aborted)return
  moving=true
  measure()
  const dest=wanted,from=picture(current),to=picture(dest)
  try{
   await to.decode()
   if(signal.aborted)return
   if(dest!==current&&from.naturalWidth&&sheet.classList.contains('one-ready')&&!document.body.classList.contains('paused')){
    await animate(from,to,direction,dest)
   }
   if(signal.aborted)return
   current=dest
   paint()
   warm()
  }catch{
   cache.clear()
   wanted=current
   onChange(current)
  }
  moving=false
  if(wanted!==current)render(lastDirection)
  else if(sheet.clientWidth&&canvas.width!==Math.min(2800,Math.round(sheet.clientWidth*scale)))render()
 }
 let lastDirection=1
 function go(n,dir){
  lastDirection=dir||Math.sign(n-wanted)
  wanted=wrap(n)
  onChange(wanted)
  render(lastDirection)
 }
 const watcher=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){
   active=true;watcher.disconnect();render()
  }
 },{root:sheet.closest('dialog'),rootMargin:'500px 0px'})
 watcher.observe(sheet)
 const resize=new ResizeObserver(()=>{if(active&&!moving)render()})
 resize.observe(sheet)
 signal.addEventListener('abort',()=>{
  cancelAnimationFrame(frame);resize.disconnect();watcher.disconnect();cache.clear()
 })
 return {step:dir=>go(wanted+dir,dir),select:n=>go(n)}
}
