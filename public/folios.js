// The first view supplies the Fragments tile. The full sequence stays with
// the entry so a future Work promotion can reuse all of the photographs.
const folios = [
 {
  id:'mfa-boston', title:'MFA Boston Promotional Poster', year:2023,
  medium:'Information Design', format:'24 × 36.9 in',
  views:[
   ['poster','Museum of Fine Arts, Boston poster with red arrows and bold black type on multicolored bands of textured paper.']
  ]
 },
 {
  id:'masonry', title:'Masonry', year:2024,
  medium:'Typographic posters', format:'18 × 24 in',
  views:[
   ['celestial','Cream letters spelling The Celestial Path on a deep blue grid'],
   ['grid','Black modules spaced across a fine white grid'],
   ['blue','Narrow green letterforms on a sky-blue grid']
  ]
 },
 {
  id:'pocket-archive', title:'Pocket Archive', year:2025,
  medium:'G-shaped zine · Photography & drawing', format:'12.5 × 19',
  views:[
   ['held','A hand holds the folded blue zine against a red striped shirt'],
   ['pocket','Pocket Archive tucked into a jacket pocket'],
   ['book','The opening spread beside the closed zine on blue fabric'],
   ['page','A photograph and a list of objects printed across two pages'],
   ['folds','The zine opens in several directions on the floor'],
   ['sheet','Pale blue photographic panels seen from above'],
   ['fabric','Illustrated folds of the zine laid out on a bed'],
   ['standing','The folded publication standing upright in shadow']
  ]
 },
 {
  id:'identities-blurred-reflected', title:'Identities, Blurred, Reflected', year:2024,
  medium:'Book design', format:'6.5 × 9.25 in',
  views:[
   ['makeup','An open book held against evergreen branches, with an eye and lips on the left page'],
   ['detail-b','Fragments of faces and a portrait with blue makeup on a white spread'],
   ['fashion','Two fashion portraits set between blocks of text'],
   ['detail-a','A page turning between a red and teal photograph and a dark blue image'],
   ['type','Large black type opposite a curved purple page'],
   ['city','Two photographs of modern architecture beside narrow columns of text'],
   ['pink','A pink flower fills the right page of the book'],
   ['horses','Calligraphy beside a painting of horses in a landscape'],
   ['cover','Shadows of leaves and stems crossing the white book cover on the ground']
  ]
 },
 {
  id:'divisionism-wikipamphlet', title:'Divisionism Wikipamphlet', year:2025,
  medium:'Booklet', format:'4.25 × 11 in',
  views:[
   ['plates','Small reproductions of paintings on pages 12 and 13'],
   ['cover','The narrow white cover with the title set along its edges'],
   ['08','A painting opposite a column of text on pages 8 and 9'],
   ['10','An illustrated spread open to pages 10 and 11'],
   ['18','Detail of a painting beneath text on pages 18 and 19'],
   ['20','The final text spread on pages 20 and 21']
  ]
 },
 {
  id:'donors',
  views:[
   ['pair','Black and grey Donkey Donors caps side by side'],
   ['details','A grey embroidered cap hanging from a hook and a close-up of the two stacked caps'],
   ['worn','Two people wearing the black and grey Donkey Donors caps'],
   ['logo','Donkey Donors logo with a white donkey profile and orange and pink lettering']
  ]
 },
 {
  id:'pictograms', medium:'Wayfinding & pictograms',
  views:[
   ['pictograms','Pictograms for visitor services, facilities and directions'],
   ['signage','Two directional signs shown at human scale'],
   ['directory','Museum directory organized by floor']
  ]
 }
]
const singles=[
 {id:'familiar-faces',title:'Familiar Faces',year:2025,
  medium:'Digital drawing · Motion',format:'4.5 s',
  alt:'Ten portraits in profile, changing from one face to the next',
  src:'motion-studies/faces.mp4',poster:'motion-studies/faces.jpg'}
]
// Keep the original titles and descriptions in data.js for both the strip
// and the light table. Panel coordinates refer to the intact 1700×6871 print.
const fragmentEditions={
 portrait:{
  src:'home-video.mp4',poster:'self-frame.jpg',
  views:[
   'A blue profile with a yellow eye and pink lips against a grainy green ground.',
   'White streaks of light cross a blue face with a gold eye.',
   'Speckled black outlines and rough turquoise marks on a pale ground.',
   'A charcoal profile with rust-red lips on warm yellow paper.',
   'A soft blue face with dark hair and pink lips against muted green.',
   'A blurred blue silhouette with a green eye and luminous magenta lips.',
   'Loose dark outlines and pale washes of blue, green and pink.',
   'Jagged blue and green squares surround a coral eye and pink lips.',
   'A blue profile traced in heavy black strokes against deep green.',
   'A pale blue profile with a glowing yellow eye on a light green ground.'
  ].map((alt,i)=>({src:'fragments/portrait/'+String(i+1).padStart(2,'0')+'.png',alt}))
 },
 moment:{
  src:'moment.jpg',
  views:[
   [0,1278,'A camera flash reflected in a mirror surrounded by blue contour lines.'],
   [1335,1195,'A hanging poster with a small mirror and a detail of its folded construction.'],
   [2588,2272,'A visitor appears inside the blue contours on the mirrored print.'],
   [4921,1950,'The pink contours surround a reflection beside a blue silhouette.']
  ].map(([top,height,alt])=>({src:'7_0.jpg',alt,panel:{top,height,width:1700,total:6871}}))
 }
}
// Keep the short cover loop on the strip and the original film in the viewer.
function kiraFolio({title,folder,type,copy,clip,sequence}){
 const parts=type.split(' · '),year=parts.pop(),medium=parts.join(' · ')
 const views=[]
 let caption=medium
 for(const row of sequence){
  if(typeof row==='string'){caption=row;continue}
  for(const [file,alt] of row.slice(1)){
   const film=file.endsWith('.mp4')
   const src='work/'+folder+'/'+file+(film?'':'.webp')
   views.push({src,alt,caption,thumb:film?clip.poster:src})
  }
 }
 return {id:'kira',title,year,medium,note:copy,src:clip.src,poster:clip.poster,views}
}
function withFolios(items){
 const entries=new Map(items.filter(item=>item.id!=='docking').map(item=>[item.id,item]))
 for(const item of folios){
  const folder='fragments/'+item.id+'/'
  const original=entries.get(item.id)
  entries.set(item.id,{...original,...item,src:original?.src||folder+'tile.webp',
   views:item.views.map(([file,alt])=>({
    src:folder+file+'.webp',thumb:folder+file+'-sm.webp',alt
   }))
  })
 }
 // Single images and films use the same viewer as image sequences.
 for(const item of singles)entries.set(item.id,item)
 for(const [id,title,type,,note] of works){
  if(!Object.hasOwn(fragmentEditions,id))continue
  const [medium,year]=type.split(' · ')
  entries.set(id,{id,title,medium,year,note,...fragmentEditions[id]})
 }
 entries.set('kira',kiraFolio(stories.kira))
 const order=['masonry','pocket-archive','identified','hyper','january','identities-blurred-reflected',
  'doppelganger','familiar-faces','portrait','divisionism-wikipamphlet','askance','donors',
  'pictograms','mfa-boston','moment','kira']
 const rank=new Map(order.map((id,i)=>[id,i]))
 return Array.from(entries.values(),item=>item.views?item:{
   ...item,views:[{src:item.src,alt:item.alt||item.title}]
  })
  .sort((a,b)=>(rank.get(a.id)??order.length)-(rank.get(b.id)??order.length))
}

function folioImage({src,thumb,alt,panel},small=false){
 const url=small&&thumb?thumb:src
 const image=`<img src="${url}" alt="${small?'':alt}" fetchpriority="${small?'low':'high'}">`
 if(!panel)return image
 // Frame each photograph in the browser, leaving the full print accessible.
 const {top,height,width,total}=panel
 return `<span class="folio-panel" style="--ratio:${width/height};--offset:${-100*top/total}%">${image}</span>`
}
function folioArt(view,poster){
 const {src,alt}=view
 return isFilm(src)
  ? `<video src="${src}" poster="${poster||''}" aria-label="${alt}" controls loop muted playsinline preload="metadata"></video>`
  : `<a href="${src}" target="_blank" rel="noopener" aria-label="Open full-size image in a new tab">
      ${folioImage(view)}
     </a>`
}
function folioMarkup({id,title,year,medium,format,note,views,poster}){
 return `<article class="folio" data-folio="${id}">
  <div class="folio-name"><h2 id="title">${title}</h2>${year?`<span>${year}</span>`:''}${note?`<p>${note}</p>`:''}</div>
  <div class="folio-art">${folioArt(views[0],poster)}</div>
  <div class="folio-spec"><span>${medium||''}</span>${format?'<span>'+format+'</span>':''}</div>
  ${views.length>1?folioControls(title,views):''}
 </article>`
}

function folioControls(title,views){
 return `  <div class="folio-controls" role="group" aria-label="Images of ${title}">
   <div class="folio-thumbs">${views.map((view,i)=>{
    const film=isFilm(view.src)
    const play=film?'<span class="film-play" aria-hidden="true"></span>':''
    return `<button aria-label="${film?'View film':'View'} ${num(i)} — ${view.alt}" aria-pressed="${!i}">${folioImage(view,true)}${play}</button>`
   }).join('')}</div>
   <div class="folio-count">
    <span role="status" aria-live="polite" aria-atomic="true"></span>
    <button aria-label="Previous image">←</button><button aria-label="Next image">→</button>
   </div>
  </div>`
}

function bindFolio({views,poster}){
 if(views.length<2)return
 const stage=$('.folio-art'),buttons=all('.folio-thumbs button')
 const [prev,next]=all('.folio-count button')
 const count=$('.folio-count span')
 let active=0
 function select(index){
  const previous=active
  active=(index+views.length)%views.length
  const current=views[active]
  if(previous!==active){
   stage.querySelector('video')?.pause()
   stage.innerHTML=folioArt(current,poster)
   if(current.caption)$('.folio-spec span').textContent=current.caption
   const video=stage.querySelector('video')
   if(video&&!document.body.classList.contains('paused'))video.play().catch(()=>{})
  }
  count.textContent=num(active)+' / '+number(views.length)
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===active))
 }
 select(0)
 buttons.forEach((button,i)=>button.onclick=()=>select(i))
 prev.onclick=()=>select(active-1)
 next.onclick=()=>select(active+1)
 const navigate=e=>{
  if(e.target.closest('video')||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  e.stopPropagation()
  select(active+(e.key==='ArrowLeft'?-1:1))
  if(buttons.includes(e.target))buttons[active].focus({preventScroll:true})
 }
 $('.folio').onkeydown=navigate
 $('#dismiss').onkeydown=navigate
 // Native vertical scrolling and pinch zoom stay available on touch screens.
 let start=null
 stage.addEventListener('touchstart',e=>{
  const film=e.target.closest('video')
  const onControls=film&&e.touches[0]?.clientY>film.getBoundingClientRect().bottom-54
  start=e.touches.length===1&&!onControls?e.touches[0]:null
 },{passive:true})
 // Claim horizontal swipes before the browser starts a fling, which can
 // otherwise consume the next tap on Close. Leave vertical movement alone.
 stage.addEventListener('touchmove',e=>{
  if(!start||e.touches.length!==1||!e.cancelable)return
  const dx=e.touches[0].clientX-start.clientX,dy=e.touches[0].clientY-start.clientY
  if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)*1.5)e.preventDefault()
 },{passive:false})
 stage.addEventListener('touchcancel',()=>{start=null})
 stage.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  start=null
  if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.5){
   if(e.cancelable)e.preventDefault()
   select(active+(dx<0?1:-1))
  }
 },{passive:false})
}
