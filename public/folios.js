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
 const order=['masonry','pocket-archive','identified','hyper','january','identities-blurred-reflected',
  'doppelganger','familiar-faces','divisionism-wikipamphlet','askance','donors','pictograms','mfa-boston']
 const rank=new Map(order.map((id,i)=>[id,i]))
 return Array.from(entries.values(),item=>item.views?item:{
   ...item,views:[{src:item.src,alt:item.alt||item.title}]
  })
  .sort((a,b)=>(rank.get(a.id)??order.length)-(rank.get(b.id)??order.length))
}

function folioMarkup({title,year,medium,format,views,poster}){
 const {src,alt}=views[0]
 const art=isFilm(src)
  ? `<video src="${src}" poster="${poster||''}" aria-label="${alt}" controls loop muted playsinline preload="metadata"></video>`
  : `<a href="${src}" target="_blank" rel="noopener" aria-label="Open full-size image in a new tab">
      <img src="${src}" alt="${alt}">
     </a>`
 return `<article class="folio">
  <div class="folio-name"><h2 id="title">${title}</h2>${year?`<span>${year}</span>`:''}</div>
  <div class="folio-art">${art}</div>
  <div class="folio-spec"><span>${medium||''}</span>${format?'<span>'+format+'</span>':''}</div>
  ${views.length>1?folioControls(title,views):''}
 </article>`
}

function folioControls(title,views){
 return `  <div class="folio-controls" role="group" aria-label="Images of ${title}">
   <div class="folio-thumbs">${views.map(({thumb,alt},i)=>`<button aria-label="View ${num(i)} — ${alt}" aria-pressed="${!i}"><img src="${thumb}" alt=""></button>`).join('')}</div>
   <div class="folio-count">
    <span role="status" aria-live="polite" aria-atomic="true"></span>
    <button aria-label="Previous image">←</button><button aria-label="Next image">→</button>
   </div>
  </div>`
}

function bindFolio({views}){
 if(views.length<2)return
 const art=$('.folio-art a'),img=art.querySelector('img'),buttons=all('.folio-thumbs button')
 const [prev,next]=all('.folio-count button')
 const count=$('.folio-count span')
 let active=0
 function select(index){
  active=(index+views.length)%views.length
  const current=views[active]
  img.src=art.href=current.src
  img.alt=current.alt
  count.textContent=num(active)+' / '+number(views.length)
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===active))
 }
 select(0)
 buttons.forEach((button,i)=>button.onclick=()=>select(i))
 prev.onclick=()=>select(active-1)
 next.onclick=()=>select(active+1)
 const navigate=e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault()
  e.stopPropagation()
  select(active+(e.key==='ArrowLeft'?-1:1))
  if(buttons.includes(e.target))buttons[active].focus({preventScroll:true})
 }
 $('.folio').onkeydown=navigate
 $('#dismiss').onkeydown=navigate
 // Native vertical scrolling and pinch zoom stay available on touch screens.
 let start=null
 const stage=$('.folio-art')
 stage.addEventListener('touchstart',e=>{
  start=e.touches.length===1?e.touches[0]:null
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
