// The order follows the sewn panels. The first and last pages have no tag.
const almostScarf=(()=>{
 const path='work/scarf/'
 const voices=[
  {title:'I Almost Lived'},
  {title:'Stayed',id:'stayed',duration:156.547,cue:12,excerpt:'I stayed here.'},
  {title:'Train',id:'train',duration:155.666,cue:76.4,excerpt:'Sometimes I dream in half English, half Chinese.'},
  {title:'Online',id:'online',duration:176.146,cue:33.7,excerpt:'Sometimes I film without pressing record.'},
  {title:'Fashion',id:'fashion',duration:158.568,cue:20.5,excerpt:'So I started drawing dresses.'},
  {title:'Econ',id:'econ',duration:112.198,cue:96.2,excerpt:'Did I choose this, or did I just follow the dotted lines?'},
  {title:'Disappeared',id:'disappeared',duration:122.6,cue:97.6,excerpt:'Almost said it. Didn’t.'},
  {title:'Sing',id:'sing',duration:174.45,cue:99,excerpt:'让我感情用事'},
  {title:'Do I need to choose?'}
 ]
 const photos={
  273:['The scarf laid out on glass in the exhibition',1279,1525],
  275:['A phone playing Voice Clip (5) after a scan',676,808],
  277:['The scarf worn over the shoulder',1052,1255],
  281:['The two sides draped across cardboard boxes',2100,1575],
  283:['Large black letters hanging down the side of a plinth',1032,1376],
  287:['A hand angles a mirror toward the printed words on the scarf',2100,1375],
  302:['A spiral printed on the scarf covering a face',2100,1575],
  304:['A close view of the printed fabric folding around a neck',1032,774],
  310:['The reverse side laid across a red chair opposite a mirror',2100,1575],
  316:['The folded scarf held up to its reflection',2059,1544],
  318:['I AM NOT ONE mirrored along a seam',2068,1552]
 }
 const photo=n=>storyMedia({folder:'scarf'},[String(n),...photos[n]])
 const two=n=>String(n).padStart(2,'0')
 const clock=t=>Math.floor(t/60)+':'+two(Math.floor(t%60))
 const icon=arrow=>'<svg aria-hidden="true" width="21" height="18" viewBox="0 0 21 18"><path stroke="currentColor" stroke-width="1.5" fill="none" d="'+(arrow==='left'?'M20 9H1m8-8L1 9l8 8':'M1 9h19M12 1l8 8-8 8')+'"/></svg>'
 function markup(){
  return `<article class="scarf">
   <div class="sc-opening">
    <div class="sc-title intro"><h2 id="title">Almost Scarf</h2>
     <div class="copy"><div class="work-meta">Textile publication · 11 × 76.5 in · 2025</div>
     <p>I stitched nine printed panels into a scarf. Seven of them carry the voice of someone I might have been.</p></div>
    </div>
    <div class="sc-stage">
     <div class="sc-print" hidden>
      <button data-move="-1" aria-label="Previous panel">${icon('left')}</button>
      <div class="sc-artwork"><img alt=""></div>
      <button data-move="1" aria-label="Next panel">${icon('right')}</button>
      <div class="code"></div>
     </div>
     <div class="sc-fabric">
      <div class="sc-fallback" aria-hidden="true"></div>
      <canvas aria-label="Double-sided scarf in nine panels. Use the voice controls below to listen." role="img"></canvas>
      <span class="sc-pin code" aria-hidden="true"></span>
     </div>
     <div class="sc-tools"><span class="sc-tip">Drag the fabric · Tap a panel to listen</span>
      <div><button class="sc-rest">Motion off</button><button class="sc-flip"><span aria-hidden="true">↻</span> Flip</button><button class="sc-read" hidden>3D view ↙</button></div>
     </div>
    </div>
    <div class="sc-selections" role="group" aria-label="Seven recordings in scarf order">
     ${voices.map((t,i)=>t.id?`<button data-voice="${i}" aria-label="Play ${t.title}"><span class="code">${two(i+1)}</span>${t.title}</button>`:'').join('')}
    </div>
    <div class="sc-line"><button class="sc-cue"></button><a href="#sc-object">The object ↓</a></div>
   </div>
   <div class="sc-player" role="group" aria-label="Audio player">
    <audio preload="none"></audio>
    <button class="sc-play"><svg aria-hidden="true" width="15" height="17" viewBox="0 0 15 17"><path fill="currentColor" d="M1 1L14 8.5L1 16Z"/></svg><span>Play</span></button>
    <span class="sc-now" aria-live="polite"></span>
    <span class="sc-elapsed code">0:00</span>
    <div class="sc-track">
     <svg viewBox="0 0 1320 100" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
     <svg viewBox="0 0 1320 100" preserveAspectRatio="none" aria-hidden="true"><path/></svg>
     <input aria-label="Seek in recording" type="range" min="0" value="0" step="0.1">
    </div>
    <span class="sc-duration code"></span>
    <button data-step="-1" aria-label="Previous voice">${icon('left')}</button>
    <button data-step="1" aria-label="Next voice">${icon('right')}</button>
    <span class="sc-error" role="alert"></span>
   </div>
   <div class="story sc-object" id="sc-object">
    <div class="sc-chapter"><h3>On the body</h3><p>When I wrap the scarf around my neck, one life slips under another. A face disappears into a fold. A sentence comes back on the other side.</p></div>
    <figure class="sc-cover">${photo(302)}</figure>
    <figure class="offset">${photo(304)}${photo(281)}</figure>
    <figure class="reverse">${photo(310)}${photo(283)}</figure>
    <div class="sc-chapter"><h3>Within reach</h3><p>I hid NFC tags in the fabric. Hold a phone close and a voice comes through. In one recording, I never left Shijiazhuang. In another, I’m on a train, still waiting to feel like I’ve arrived.</p></div>
    <figure class="trio">${photo(273)}${photo(275)}${photo(277)}</figure>
    <figure class="lead">${photo(287)}</figure>
    <figure class="pair">${photo(316)}${photo(318)}</figure>
    <div class="sc-end"><p>“What if I’m all of them?”</p><button>Back to the scarf ↑</button></div>
   </div>
  </article>`
 }
 function mount(dialog){
  const root=dialog.querySelector('.scarf'), el=s=>root.querySelector(s), list=s=>Array.from(root.querySelectorAll(s))
  const sound=el('audio'), play=el('.sc-play'), seek=el('input'), cue=el('.sc-cue')
  const print=el('.sc-print'), fabric=el('.sc-fabric'), flip=el('.sc-flip'),read=el('.sc-read')
  const signal=new AbortController()
  let current=2,page=2,peaks={},back=false,flat=false,cloth=null,request=0
  const bar=dialog.querySelector('.bar'),pager=dialog.querySelector('.pager')
  const sizing=new ResizeObserver(()=>{
   root.style.setProperty('--sc-head',bar.offsetHeight+'px')
   root.style.setProperty('--sc-foot',pager.offsetHeight+'px')
  })
  sizing.observe(bar);sizing.observe(pager)
  function waveform(){
   const samples=peaks[voices[current].id]
   const d=samples?samples.map((n,i)=>'M'+(3*i+1)+' '+(50-n/2)+'v'+n).join(''):'M0 50H1320'
   list('.sc-track path').forEach(p=>p.setAttribute('d',d))
  }
  fetch(path+'waveforms.json',{signal:signal.signal}).then(r=>r.json()).then(data=>{peaks=data;waveform()}).catch(()=>{})
  function position(){
   const t=sound.currentTime||0
   seek.value=t
   el('.sc-elapsed').textContent=clock(t)
   seek.setAttribute('aria-valuetext',clock(t)+' of '+clock(Number(seek.max)))
   el('.sc-track').style.setProperty('--fill',(t/Number(seek.max)*100)+'%')
  }
  function playing(){
   const live=!sound.paused&&!sound.ended
   root.classList.toggle('sc-playing',live)
   play.querySelector('span').textContent=live?'Pause':'Play'
   play.querySelector('path').setAttribute('d',live?'M2 1h4v15H2ZM10 1h4v15h-4Z':'M1 1L14 8.5L1 16Z')
   for(const b of list('[data-voice]'))b.setAttribute('aria-label',(live&&+b.dataset.voice===current?'Pause ':'Play ')+voices[+b.dataset.voice].title)
   cloth?.update(current,live)
  }
  function fail(){el('.sc-error').textContent='Couldn’t load the recording. Press Play to retry.'}
  function start(){
   const id=++request
   el('.sc-error').textContent=''
   if(sound.error)sound.load()
   sound.play().catch(e=>{if(id===request&&e.name!=='AbortError')fail()})
  }
  function toggle(){if(sound.paused)start();else sound.pause()}
  function select(i,autoplay=true){
   const v=voices[i]
   if(!v?.id){sound.pause();showPrint(i);return}
   if(sound.hasAttribute('src')&&i===current){
    if(flat&&page!==i){showPrint(i);if(autoplay&&sound.paused)start()}
    else if(autoplay)toggle()
    return
   }
   request++
   sound.pause()
   sound.src=path+v.id+'.m4a'
   current=i
   seek.max=v.duration
   el('.sc-error').textContent=''
   el('.sc-now').textContent=v.title
   el('.sc-duration').textContent=clock(v.duration)
   cue.innerHTML='<span class="code">▶ '+clock(v.cue)+'</span><em>“'+v.excerpt+'”</em>'
   cue.setAttribute('aria-label','Play from '+clock(v.cue)+'. '+v.excerpt)
   for(const b of list('[data-voice]'))b.setAttribute('aria-pressed',+b.dataset.voice===i)
   if(flat)showPrint(i)
   waveform();position();playing()
   if(autoplay)start()
  }
  sound.ontimeupdate=position
  sound.onplay=sound.onpause=sound.onended=playing
  sound.onerror=fail
  play.onclick=toggle
  seek.oninput=()=>{sound.currentTime=Number(seek.value);position()}
  cue.onclick=()=>{sound.currentTime=voices[current].cue;start()}
  list('[data-voice]').forEach(b=>b.onclick=()=>select(+b.dataset.voice))
  list('[data-step]').forEach(b=>b.onclick=()=>select(1+(current-1+ +b.dataset.step+7)%7))
  function showPrint(i){
   page=(i+9)%9;flat=true
   fabric.hidden=true;el('.sc-rest').hidden=true;print.hidden=false
   const reverse=back
   cloth?.suspend(true)
   read.hidden=false
   const url=path+(reverse?'reverse':'front-'+(page+1))+'.webp'
   print.querySelector('img').src=url
   list('[data-move]').forEach(button=>button.hidden=reverse)
   print.querySelector('img').alt=reverse?'The full back of the scarf with ThE DPPLGäNGR printed along its length':'Panel '+(page+1)+' — '+voices[page].title
   print.querySelector('.code').textContent=reverse?'Reverse · 01 — 09':two(page+1)+' / 09'
   el('.sc-tip').textContent=reverse?'Reverse side':voices[page].id?voices[page].title:'Silent panel'
  }
  list('[data-move]').forEach(b=>b.onclick=()=>showPrint(page+ +b.dataset.move))
  read.onclick=()=>{
   read.hidden=true
   flat=false;print.hidden=true;el('.sc-rest').hidden=false;fabric.hidden=flip.hidden=false
   el('.sc-tip').textContent=back?reverseTip:tip
   cloth?.suspend(false)
  }
  const tip=el('.sc-tip').textContent,reverseTip='Reverse side · Drag the fabric'
  function fallback(){
   el('.sc-fallback').innerHTML=voices.map((v,i)=>'<i style="background-image:url('+path+(back?'back':'front')+'.webp);background-position:'+((i%3)*50)+'% '+(Math.floor(i/3)*50)+'%"></i>').join('')
   fabric.classList.toggle('reverse-side',back)
  }
  fallback()
  const pin=el('.sc-pin')
  const titles=list('[data-voice]')
  let pointed=-1
  function spotlight(i){
   if(pointed===i)return
   pointed=i
   titles.forEach(b=>b.classList.toggle('sc-pointed',+b.dataset.voice===i))
  }
  cloth=createCloth(fabric,path,i=>select(i),(i,x,y)=>{
   spotlight(i)
   pin.hidden=i<0
   if(i<0)return
   pin.style.left=x+'px';pin.style.top=y+'px'
   pin.textContent=two(i+1)+'  '+voices[i].title
  },()=>Math.floor(sound.currentTime/voices[current].duration*439),()=>peaks[voices[current].id])
  for(const b of titles){
   b.onpointerenter=()=>cloth.focus(+b.dataset.voice)
   b.onpointerleave=()=>cloth.focus(-1)
   b.onfocus=()=>{if(b.matches(':focus-visible'))cloth.focus(+b.dataset.voice)}
   b.onblur=()=>cloth.focus(-1)
  }
  flip.onclick=()=>{
   back=!back
   flip.innerHTML='<span aria-hidden="true">↻</span> '+(back?'Front':'Flip')
   flip.setAttribute('aria-pressed',back)
   cloth.flip(back);fallback()
   if(flat)showPrint(page)
   else el('.sc-tip').textContent=back?reverseTip:tip
  }
  const jump=top=>dialog.scrollTo({top,behavior:document.body.classList.contains('paused')?'instant':'smooth'})
  el('.sc-end button').onclick=()=>jump(0)
  el('.sc-line a').onclick=e=>{e.preventDefault();jump(el('.sc-opening').offsetHeight)}
  root.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.stopPropagation()
   if(e.target===seek)return
   e.preventDefault()
   const dir=e.key==='ArrowLeft'?-1:1
   if(flat&&!back)showPrint(page+dir)
   else{
    const i=1+(current-1+dir+7)%7
    select(i,!sound.paused)
    if(e.target.dataset.voice)el('[data-voice="'+i+'"]').focus({preventScroll:true})
   }
  }
  // Let the model come to rest while the visitor reads a print.
  const rest=el('.sc-rest')
  function setRest(paused){
   rest.textContent=paused?'Motion on':'Motion off'
   rest.setAttribute('aria-label',paused?'Resume fabric motion':'Pause fabric motion')
   cloth.rest(paused)
  }
  setRest(document.body.classList.contains('paused'))
  function syncSupport(){
   if(!fabric.classList.contains('static-only'))return
   rest.hidden=true
   el('.sc-tip').textContent=back?'Reverse side':'Tap a panel to listen'
   read.textContent='Overview ↙'
  }
  const state=new MutationObserver(syncSupport)
  state.observe(fabric,{attributes:true,attributeFilter:['class','hidden']})
  syncSupport()
  rest.onclick=()=>setRest(rest.textContent==='Motion off')
  select(current,false)
  return ()=>{
   request++;signal.abort();sizing.disconnect();state.disconnect();cloth.dispose()
   sound.onplay=sound.onpause=sound.ontimeupdate=sound.onerror=sound.onended=null
   sound.pause();sound.removeAttribute('src');sound.load()
  }
 }
 return {markup,mount}
})()
