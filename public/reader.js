const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const num=i=>String(i+1).padStart(2,'0')
const compact=!!$('#drift')
const features=typeof stories==='undefined'?{}:stories
const redirects=new Map(Object.entries(features).flatMap(([id,item])=>(item.from||[]).map(old=>[old,id])))
const entries=typeof withFolios==="function"?withFolios(collection):collection
const studies=entries.filter(item=>!item.work&&!redirects.has(item.id))
const promoted=entries.filter(item=>item.work&&!redirects.has(item.id))
const archive=[works[1],works[0],...works.slice(2),...promoted.map(item=>[
 item.id,item.title,item.work.type||'',item.work.cover||item.src,item.work.copy||item.note||'',item.work.media||item.views?.map(view=>view.src)||[item.src]
])].filter(([id])=>!Object.hasOwn(features,id))
for(const [id,item] of Object.entries(features)){
 archive.push([id,item.title,item.type,item.clip?.poster||'work/'+item.folder+'/cover.webp',item.copy])
}
const byId=new Map(archive.map(item=>[item[0],item]))
const homeProjects=homeOrder.map(id=>byId.get(id)).filter(Boolean)
const fragmentIds=new Set(studies.map(item=>item.id))
const projects=archive.filter(([id])=>!fragmentIds.has(id))
if(typeof readingOrder!=='undefined'){
 const rank=new Map(readingOrder.map((id,i)=>[id,i]))
 projects.sort(([a],[b])=>(rank.get(a)??Infinity)-(rank.get(b)??Infinity))
}
const number=n=>String(n).padStart(2,'0')
$('#work sup').textContent='('+number(projects.length)+')'
$('#fragments sup').textContent='('+number(studies.length)+')'
const dialog=$('dialog'),motion=matchMedia('(prefers-reduced-motion:reduce)')
function setPause(state){
 document.body.classList.toggle('paused',state)
 $('#motion').textContent=state?'Play motion':'Pause motion'
 document.dispatchEvent(new Event('motion'))

}
$('#motion').onclick=()=>setPause(!document.body.classList.contains('paused'))
function changeTime(){
 $('time').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',second:'2-digit'})
}
changeTime();setInterval(changeTime,1000)
const chapters=all('main section'),nav=all('nav a')
function updateChapter(){
 const active=chapters.filter(s=>s.isConnected&&s.getBoundingClientRect().top<innerHeight*.42).pop()||chapters[0]
 if(document.body.dataset.place===active.id)return
 document.body.dataset.place=active.id
 nav.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',updateChapter,{passive:true})
updateChapter()
// Keep the prototype's side rail in sync even when motion is disabled.
new MutationObserver(()=>{
 if(document.body.classList.contains('paused'))document.dispatchEvent(new Event('motion'))
}).observe(document.body,{attributes:true,attributeFilter:['data-place']})
const thumb=(img,large=false)=>/\.(jpg|png|webp|avif|jpeg)$/i.test(img)?img:large?''+img+'.jpg':'th-'+img+'.jpg'
const editions=$('#editions')
// Keep playback local to visible covers. The global pause setting and
// reduced-motion preference apply to both animation and preview footage.
const clips={
 water:{src:'work/water/fresh.mp4',poster:'work/water/fresh.webp',width:880,height:1368},
 portrait:{src:'home-video.mp4',poster:'self-frame.jpg',width:736,height:720}
}
for(const [id,item] of Object.entries(features))if(item.clip)clips[id]=item.clip
const isFilm=path=>/\.(mp4|webm)$/i.test(path)
function preview({src,poster,width,height}){
 const size=width&&height?' width="'+width+'" height="'+height+'"':''
 const still=poster?' poster="'+poster+'"':''
 return '<video class="preview" muted playsinline loop preload="metadata" aria-hidden="true"'+size+still+' src="'+src+'"></video>'
}
function cover(id,img,large=false){
 if(id==='gardner'&&typeof gardnerLens!=='undefined')return gardnerLens.cover(large)
 if(compact&&Object.hasOwn(clips,id))return preview(clips[id])
 if(Object.hasOwn(features,id)){
   const src=large?img:'work/'+features[id].folder+'/thumb.webp'
   return '<img src="'+src+'" alt=""'+(large?' loading="lazy"':'')+'>'
 }
 if(isFilm(img))return preview({src:img,poster:promoted.find(p=>p.id===id)?.poster})
 return '<img src="'+thumb(img,large)+'" alt="">'
}
const visibleFilms=new Set()
function updateFilm(v){
 const play=visibleFilms.has(v)&&!document.hidden&&!dialog.open&&!document.body.classList.contains('paused')
 if(!play){v.pause();return}
 v.muted=true
 v.play().catch(()=>{})
}
const observer=new IntersectionObserver(entries=>{
 for(const {target:v,isIntersecting} of entries){
   if(!v.isConnected)continue
   if(isIntersecting)visibleFilms.add(v)
   else visibleFilms.delete(v)
   updateFilm(v)
 }
})
function observeFilms(parent){
 parent.querySelectorAll('video.preview').forEach(v=>observer.observe(v))
}
function syncFilms(){visibleFilms.forEach(updateFilm)}
document.addEventListener('motion',syncFilms)
document.addEventListener('visibilitychange',syncFilms)
new MutationObserver(syncFilms).observe(dialog,{attributes:true,attributeFilter:['open']})
editions.innerHTML=homeProjects.map(([id,title,type,img])=>`<a href="#p/${id}" aria-label="${title}">${cover(id,img)}<span>${title}</span></a>`).join('')
observeFilms(editions)
if(homeProjects.length>9){
 editions.classList.add('extended')
 if(typeof rollEditions==='function')rollEditions(editions)
}
const filters=$('#work-filters')
const allProjects=projects.map((_,i)=>i)
let listed=allProjects,category='all'
function tagsFor(id){
 const tags=workTags[id]||promoted.find(item=>item.id===id)?.work.categories||[]
 return tags.filter(tag=>Object.hasOwn(disciplines,tag)).slice(0,2)
}
if(filters){
 filters.innerHTML=Object.entries({all:'All',...disciplines}).map(([value,label])=>
  `<button type="button" data-category="${value}" aria-controls="catalog">${label}</button>`
 ).join('')
 filters.onclick=e=>{
  const button=e.target.closest('button')
  if(button)changeCatalog('category',button.dataset.category==='all'?'':button.dataset.category)
 }
}
function catalog(large,filter='all'){
 const list=$('#catalog')
 if(filters){
   category=Object.hasOwn(disciplines,filter)?filter:'all'
   listed=category==='all'?allProjects:allProjects.filter(i=>tagsFor(projects[i][0]).includes(category))
   filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.category===category))
   $('#work sup').textContent='('+number(listed.length)+')'
 }
 list.querySelectorAll('video.preview').forEach(v=>{
   observer.unobserve(v)
   visibleFilms.delete(v)
   v.pause()
 })
 list.classList.toggle('images',large)
 all('.switch button').forEach((b,i)=>b.setAttribute('aria-pressed',Boolean(i)===large))
 list.innerHTML=listed.map((index,i)=>{
   const [id,title,type,img]=projects[index]
   const name=`<span class="number">${num(i)}</span><h3>${title}</h3>`
   if(filters){
     const year=type.match(/ · (\d{4}(?: \/ \d{4})?)/)?.[1]||''
     const subject=tagsFor(id).map(tag=>disciplines[tag]).join(' · ')
     const imageCategory=subject?`<span class="image-category">${subject}${year?' · ':''}</span>`:''
     const meta=large?imageCategory+year:subject
     const end=large?cover(id,img,true):`<span class="year">${year}</span>`
     return `<a href="#p/${id}" class="row">${name}<span class="type">${meta}</span>${end}</a>`
   }
   return `<a href="#p/${id}" class="row">${name}<span class="type">${type}</span>${cover(id,img,large)}</a>`
 }).join('')
 observeFilms(list)
}
function syncCatalog(force=false){
 const params=new URLSearchParams(location.search)
 const large=compact&&params.get('view')==='images'
 const filter=params.get('category')||'all'
 if(force||filter!==category||large!==$('#catalog').classList.contains('images'))catalog(large,filter)
}
function changeCatalog(key,value){
 const url=new URL(location.href)
 if(value)url.searchParams.set(key,value)
 else url.searchParams.delete(key)
 url.hash='work'
 history.replaceState(history.state,'',url)
 syncCatalog()
}
syncCatalog(true)
all('.switch button').forEach((b,i)=>b.onclick=()=>{
 if(compact)changeCatalog('view',i?'images':'')
 else catalog(!!i)
})
function media(path,title='',controls=true){
 if(/\.(mp4|webm)$/i.test(path))return '<video loop muted playsinline preload="metadata" '+(controls?'controls':'')+' src="'+path+'"></video>'
 return '<img src="'+(/\.[a-z0-9]+$/i.test(path)?path:path+'.jpg')+'" alt="'+title+'" loading="lazy">'
}
$('.field').innerHTML=studies.map(({id,src,title,poster})=>`<a href="#f/${id}">${compact&&isFilm(src)?preview({src,poster}):media(poster||src,'',false)}<span>${title}</span></a>`).join('')
observeFilms($('.field'))
setPause(motion.matches);motion.onchange=e=>setPause(e.matches)
function figure(path,label,style=''){
 return '<figure class="'+style+'">'+media(path,label)+'</figure>'
}
function waterLoop(){
 const playing=!document.body.classList.contains('paused')
 function pond(name,alt){
  const base='work/water/'+name
  const source=playing?`<source media="(max-width:760px)" srcset="${base}-small.gif?v=2" width="504" height="784">`:''
  const src=base+(playing?'.gif':'.webp')+'?v=2'
  return `<picture>${source}<img src="${src}" width="880" height="1368" fetchpriority="high" alt="${alt}"></picture>`
 }
 return pond('water','Spy Pond Risograph poster with a pink ring inside a yellow-green O and paired rows of ripples.')
       +pond('fresh','Fresh Pond Risograph poster with fluorescent pink lettering, yellow accents and a halftone shoreline.')
}
function bindWaterLoop(){
 const loop=dialog.querySelector('.water-loop')
 function sync(){
  const shouldPlay=!document.body.classList.contains('paused')
  if(shouldPlay!==!!loop.querySelector('source'))loop.innerHTML=waterLoop()
 }
 document.addEventListener('motion',sync)
 return ()=>document.removeEventListener('motion',sync)
}
function pages(i){
 const [id,title,,,,files]=projects[i]
 if(id==='before'&&typeof beforeOne!=='undefined')return beforeOne.markup()
 if(Object.hasOwn(features,id))return storyPages(features[id])
 const image=(name,style='')=>figure(''+name,title,style)
 if(promoted.some(item=>item.id===id))return files.map(path=>figure(path,title)).join('')
 switch(id){
  case 'glossier':return [0,2,1,3,4,5,6,7,8,9,10,11,12,13,14,15].map(k=>image(files[k],[0,2,13].includes(k)?'wide':'')).join('')
  case 'almost-scarf':return image('wear')+image('read','narrow')+image('11_0','pages')
  case 'gardner':return image('5_1','pages')
  case 'water':return `<figure class="water-loop">${waterLoop()}</figure>
   <figure class="pages">
    <img src="work/water/poster.webp" srcset="work/water/poster-small.webp 816w, work/water/poster.webp 1632w" sizes="(max-width:760px) 92vw, min(76vw, 1300px)" width="1632" height="2496" alt="Appreciation of the Fluidity, a map of Boston waterways with translucent pink circles and a peach river on a brown ground." loading="lazy" decoding="async">
   </figure>`+image('10_1','pages')
  case 'moment':return image('7_0','pages')
  case 'portrait':return image('3_0','narrow')+figure('portrait',title,'pages')+image('3_2','narrow')
  case 'error':return image('9_0')+image('9_1','pages')
  default:return files.map(f=>image(f)).join('')
 }
}
let returnTo=null,current,releaseProject
function show(i,study){
 releaseProject?.()
 releaseProject=null
 // Home launches the full archive even if a filter is active in Work.
 const scope=!study&&!history.state?.fromHome&&listed.includes(i)?listed:allProjects
 const position=study?i:scope.indexOf(i)
 const len=study?studies.length:scope.length
 const n=study?(i+1)%len:scope[(position+1)%len]
 const [id,title,type,,copy]=study?['',studies[i].title,'Fragments']:projects[i]
 const gardner=id==='gardner'&&typeof gardnerLens!=='undefined'
 const scarf=id==='almost-scarf'&&typeof almostScarf!=='undefined'
 const folio=study&&studies[i].views?studies[i]:null
 current={position,study,scope}
 dialog.classList.toggle('study',study)
 dialog.innerHTML=`<div class="bar"><div><span class="code">${num(position)} / ${len.toString().padStart(2,'0')}</span> &nbsp; ${study?'Fragments':'Work'}</div><button id="dismiss">Close ×</button></div>
 ${gardner?gardnerLens.markup(title,type):scarf?almostScarf.markup():folio?folioMarkup(folio):`<div class="intro"><h2 id="title">${title}</h2><div class="copy">${study?type:'<div class="work-meta">'+type+'</div>'}${copy?'<p>'+copy+'</p>':''}${id==='gardner'?'<p><a href="https://gardner-lens-demo.futureseed10.chatgpt.site/" target="_blank" rel="noopener">Try prototype ↗</a></p>':''}</div></div>
 ${study?figure(studies[i].src,title):pages(i)}`}
 <div class="pager"><button id="prev">← Previous</button><button id="next">${study?studies[n].title:projects[n][1]} →</button></div>`
 if(folio)bindFolio(folio)
 $('#dismiss').onclick=exit
 $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1)
 if(len===1)dialog.querySelector('.pager').style.display='none'
 if(!dialog.open)dialog.showModal()
 if(gardner)releaseProject=gardnerLens.mount(dialog)
 if(scarf)releaseProject=almostScarf.mount(dialog)
 if(id==='before'&&typeof beforeOne!=='undefined')releaseProject=beforeOne.mount(dialog)
 if(id==='water')releaseProject=bindWaterLoop()
 if(id==='linger'){
  const film=bindLingerFilm(dialog), lift=bindLingerLift(dialog), pleats=bindLingerPleats(dialog)
  releaseProject=()=>{film();lift();pleats()}
  bindLingerFeed(dialog)
 }
 if(typeof openingLayout!=='undefined'){
  openingLayout.disconnect()
  if(dialog.querySelector(openingMedia)){
   dialog.querySelectorAll('.bar,.pager,.intro').forEach(el=>openingLayout.observe(el))
   openingLayout.observe(dialog)
  }
 }
 const movie=id==='linger'?null:dialog.querySelector('video')
 if(movie&&!document.body.classList.contains('paused')){
   movie.muted=true
   movie.play().catch(()=>{})
 }
 // Announce the project title on entry. Tab still reaches all navigation controls.
 if(id==='linger'){
  const heading=dialog.querySelector('#title')
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
 }else $('#dismiss').focus({preventScroll:true})
 dialog.scrollTop=0
 document.title=title+' — zeyuartchive'
}
function step(dir){
 const {position,study,scope}=current,len=study?studies.length:scope.length
 if(len<2)return
 const offset=(position+dir+len)%len,j=study?offset:scope[offset]
 history.replaceState(history.state,'',study?'#f/'+studies[j].id:'#p/'+projects[j][0])
 show(j,study)
}
function exit(){
 if(history.state?.overlay){history.back();return}
 history.replaceState(null,'',current.study?'#fragments':'#work')
 route();$(location.hash).scrollIntoView({behavior:'instant'})
}
function route(){
 if(filters)syncCatalog()
 let [kind,key]=location.hash.slice(1).split('/')
 if(kind==='p'||kind==='f'){
  let study=kind==='f'
  // Preserve existing bookmarks and the original home strip links.
  if(!study&&fragmentIds.has(key)){
    study=true
    history.replaceState(history.state,'','#f/'+key)
  }else if(study&&(redirects.has(key)||promoted.some(item=>item.id===key))){
    key=redirects.get(key)||key
    study=false
    history.replaceState(history.state,'','#p/'+key)
  }
  const i=study?studies.findIndex(item=>item.id===key):projects.findIndex(p=>p[0]===key)
  if(Number.isInteger(i)&&i>=0&&i<(study?studies.length:projects.length)){show(i,study);return}
 }
 if(dialog.open){
  releaseProject?.()
  releaseProject=null
  if(typeof openingLayout!=='undefined')openingLayout.disconnect()
  dialog.close();dialog.innerHTML='';document.dispatchEvent(new Event('motion'))
  returnTo?.focus({preventScroll:true})
  document.title='zeyuartchive — Zeyu Yin'
 }
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#p/"],a[href^="#f/"]')
 if(!link||e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault();returnTo=link;history.pushState({overlay:true,fromHome:editions.contains(link)},'',link.hash);route()
})
window.addEventListener('popstate',route)
dialog.oncancel=e=>{e.preventDefault();exit()}
dialog.onkeydown=e=>{if(!e.target.closest('video')&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowRight'?1:-1)}
route()
// Fading CMY registration marks, limited to the interactive canvas.
let last=0
$('#object').onpointermove=e=>{
 if(e.pointerType==='touch'||document.body.classList.contains('paused')||e.timeStamp-last<30)return
 last=e.timeStamp
 ;['#0ff','#f0f','#ff0'].forEach((color,i)=>{
  const dot=document.createElement('i'),angle=i*2.094+e.timeStamp*.001
  const x=e.clientX+Math.cos(angle)*11,y=e.clientY+Math.sin(angle)*11
  dot.style.cssText='left:'+x+'px;top:'+y+'px;background:'+color
  $('#pointer').append(dot)
  dot.animate([{opacity:.45,scale:'1'},{opacity:0,scale:'.38'}],{duration:490,easing:'ease-out'}).onfinish=()=>dot.remove()
 })
}
