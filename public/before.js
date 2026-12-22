// Before One Becomes One. The PDF starts with one recto, then facing pages.
const beforeOne=(()=>{
 const dir='work/before/'
 const parts=['Simulating','Recording','Staging','Expansion','Exhibition']
 const spreads=[
  [6,'Abstract','Before the Self Becomes Legible, the opening abstract.'],
  [18,'Simulating','The words “Simulated Lives” reflect into the white margin opposite a red page.'],
  [43,'Almost Scarf','The interview between I and Myself in English and Chinese.'],
  [55,'Self-Portrait Series','Two drawings of a blue profile on facing red pages.'],
  [85,'Recording','The yellow chapter title “What Is (Recorded)* Becomes Evidence of a Self” on grey.'],
  [86,'Pocket Archive','A hand holds a folded blue zine against red stripes. Yellow captions sit at its edges.'],
  [87,'Pocket Archive','The zine unfolds into a G on a dark background.'],
  [88,'Pocket Archive','The zine tucked into the back pocket of a pair of jeans.'],
  [89,'Pocket Archive','A cyan wash over the open folds of the zine.'],
  [92,'Lost & (NOT Found)','Four drawings from the object archive sit at the corners of a spread.'],
  [101,'Surface Protocols','Cherries clipped to a lock of hair face a portrait taken above the city.'],
  [115,'Appreciation of Water','Pink circles overlap on a map of Boston’s waterways.'],
  [133,'Staging','A Self Appears Through Acts of Display, set in white on charcoal.'],
  [135,'Designer Lecture Series','Three layouts for Kelli Anderson’s paper workshop.'],
  [136,'Designer Lecture Series','Typographic experiments for creative coding, risograph and lettering workshops.'],
  [137,'Designer Lecture Series','The posters installed together on the wall.'],
  [147,'Expansion','The chapter title External Voices as Parallel Selves on grey.'],
  [151,'Zipeng Zhu','A conversation about using an English name and reclaiming the name Zipeng.'],
  [162,'Sophia Ainslie','A conversation about the personal choices behind an observational drawing.'],
  [174,'Yinghan Zhang','An interview about the memory of stones, with photographs of the rubbing process.'],
  [182,'Acknowledgement','The closing acknowledgements on pages 362 and 363.']
 ]
 function image(name,alt,w,h,sm,sizes='92vw',first=false){
  const set=sm?'srcset="'+dir+name+'-sm.webp '+sm+'w, '+dir+name+'.webp '+w+'w" sizes="'+sizes+'"':''
  return '<img '+set+' src="'+dir+name+'.webp" width="'+w+'" height="'+h+'" alt="'+alt+'" '+(first?'fetchpriority="high"':'loading="lazy" decoding="async"')+'>'
 }
 function spread(page,sizes){
  return image('p'+page,spreads.find(s=>s[0]===page)[2],2448,1584,1088,sizes)
 }
 const pair=(left,right)=>'<div class="one-pair code"><span>'+left+'</span><span>'+right+'</span></div>'
 function chapter(i,pages,headline,text){
  return '<div class="one-chapter">'+pair('Instance 0'+i+' &nbsp; / &nbsp; '+parts[i-1],pages)+
   '<div class="one-columns"><h3>'+headline+'</h3><p>'+text+'</p></div></div>'
 }
 const interviews=[
  ['Zipeng Zhu',300,'zhu','Zipeng Zhu wearing white glasses against a red background.',920,920,'Later I went back to using Zipeng, and that shift changed how I saw myself and my work. It reminded me that I didn’t need to smooth myself out for other people.'],
  ['Sophia Ainslie',322,'ainslie','Sophia Ainslie working on a site-specific painting at Northeastern University.',980,980,'Even when we try to be precise or objective, the act of looking is already filtered, through attention, memory, and experience.'],
  ['Yinghan Zhang',346,'zhang','Heart of Stone, a stone rubbing with silver leaf by Yinghan Zhang.',840,1238,'When I was a child, my father had a room filled with scholar’s stones. It felt almost like a secret space in the house.']
 ]
 const caption=([n,title])=>title+' · pp. '+(2*n-2)+'–'+(2*n-1)
 function markup(){
  return `<article class="before-one" aria-label="Before One Becomes One">
   <div class="one-opening">
   <div class="one-cover">
    ${image('cover','The bound thesis on a sunlit chair. A pair of eyes looks out between the four words of the title.',2080,1560,1000,'(max-width:760px) 92vw, 52vw',true)}
    <div class="one-title">
     ${pair('Zeyu Yin','Boston University')}
     <div class="one-poem"><span>I ${image('p15','',1224,792,0,'',true)}</span><em>Almost</em><span>Lived</span></div>
     ${pair('Graphic Design MFA','2026')}
    </div>
   </div>
   <div class="one-contents" role="group" aria-label="Jump to chapter">
    ${[...parts,'Selected pages'].map((name,i)=>`<button data-jump="${i}"><span class="code">${i<4?'0'+(i+1):'↓'}</span> ${name}</button>`).join('')}
   </div>
   </div>
   <div class="one-prologue">
    <div class="code">Opening sequence &nbsp; / &nbsp; p. 11</div>
    <p>I started with a <em>doppelgänger.</em><br>Someone with my face who had stayed in the city I left.</p>
    <p>Then I imagined the one who studied economics. The one who sang. How many people could I fit into the word <em>I?</em></p>
   </div>
   <div class="one-bark" aria-hidden="true">${[15,16,17].map(i=>image('p'+i,'',1224,792)).join('')}</div>
   <section class="one-sim">
    ${chapter(1,'pp. 34–167','What if I’d<br><em>stayed?</em>','For <i>Almost Scarf</i>, I interviewed a version of myself who never left Shijiazhuang. I wrote both parts. On the page I called the two speakers “I” and “Myself.”')}
    <div class="one-listen">
     <img src="work/scarf/302.webp" loading="lazy" width="2100" height="1575" alt="The printed spiral of Almost Scarf wraps around a face.">
     <div class="one-sound">
      ${pair('Almost Scarf','p. 84')}
      <div><div class="code">I</div><p>So — can you introduce yourself? Just your name, where you’re from.</p></div>
      <div><div class="code">Myself</div><p>Um… okay. Hi. I’m Zeyu. I’m from Shijiazhuang. Born and raised. <em>I stayed here.</em></p></div>
      <div class="one-player">
       <audio preload="none" src="work/scarf/stayed.m4a"></audio>
       <button type="button" aria-label="Play Stayed"><span aria-hidden="true">▶</span> Play</button>
       <div class="one-wave"><div aria-hidden="true"></div><input type="range" min="0" max="156.547" value="0" step="0.1" aria-label="Position in Stayed"></div>
       <span class="code">0:00 / 2:36</span>
      </div>
     </div>
    </div>
    <div class="one-script">${spread(43,'(max-width:760px) 92vw, 64vw')}${pair('I / Myself &nbsp; · &nbsp; Printed transcript','pp. 84–85')}</div>
   </section>
   <div class="one-faces">
    <div class="one-columns"><h3>Ten ways to<br>draw <em>one face.</em></h3><p>I kept the profile, the curl, the single eye. With each drawing I changed the mark. By the tenth, I could barely see the outline I’d started with.</p></div>
    <div class="one-grid" role="img" aria-label="Ten self-portraits repeat a single profile, from a sharply outlined blue face to a barely visible silhouette.">
     ${Array.from({length:10},(_,i)=>image('self-'+(i+1),'',632,632)).join('')}
    </div>
    ${pair('Self-Portrait Series &nbsp; · &nbsp; Digital drawings','pp. 102–113')}
   </div>
   <section class="one-record">
    ${chapter(2,'pp. 168–263','What did I<br><em>carry?</em>','I emptied my pockets and drew what I found. Those small things could put me back in a particular place, on a particular day. I folded the drawings into a G-shaped zine that could go back in my pocket.')}
    ${spread(86)}
    <div class="one-caption">${pair('Pocket Archive','pp. 170–177')}<p>In this chapter the title, year, medium and size stay in the same places around the edges. The objects move through the middle.</p></div>
    <div class="one-folds">${[87,88,89].map(n=>spread(n,'(max-width:760px) 92vw, 32vw')).join('')}</div>
   </section>
   <div class="one-pixels">${image('p132','Tree bark breaks apart into a grid of colored pixels.',1224,792)}</div>
   <section class="one-stage">
    ${chapter(3,'pp. 264–291','Whose name<br>is on <em>the poster?</em>','Kelli Anderson’s. I set her name three times for the same workshop. In one version I pulled the letters apart until they filled the sheet. In another I bent them around a circle. You can find me in the distance between those decisions.')}
    <div class="one-posters">${spread(135)}${pair('Designer Lecture Series &nbsp; · &nbsp; Paper Workshop','pp. 268–269')}</div>
    <div class="one-wall"><p>“It tells us who is speaking, to whom, and under what conditions.”<span class="code">On typography &nbsp; / &nbsp; p. 22</span></p>${spread(137,'(max-width:760px) 92vw, 56vw')}</div>
   </section>
   <section class="one-voices">
    ${chapter(4,'pp. 292–355','Three other<br><em>voices.</em>','I’d spent the first chapter asking myself questions. This time I asked three people about their work. They told me about a name, the act of looking, and a room full of stones.')}
    ${interviews.map(([name,n,photo,alt,w,h,quote])=>`<div class="one-voice">
      <div>${pair(name,'pp. '+n+'–'+(n+1))}<blockquote>“${quote}”</blockquote></div>
      ${image(photo,alt,w,h)}
    </div>`).join('')}
   </section>
   <div class="one-binding">
    ${pair('Book design','Four chapter openings')}
    <p>The chapter openers change from red pixels to yellow type, then white on black. By the interviews the page is quiet enough for someone else to speak. I wanted to see how much could change and still hold together as <em>one book.</em></p>
    <div>${[18,85,133,147].map(n=>spread(n,'(max-width:760px) 46vw, 24vw')).join('')}</div>
   </div>
   <section class="one-exhibit">
    <div class="one-chapter">${pair('Thesis exhibition','Boston University · 2026')}
     <div class="one-columns"><h3>Do I <em>agree?</em></h3><p>At the exhibition I hung a contract. The first clause asked me to compress all my identities into a single coherent story. The last one told me what would happen to the rest.</p></div>
    </div>
    ${image('installation','User Agreement: Self hangs from a modular frame in front of tall gallery windows.',2400,1600,1100)}
    ${pair('User Agreement: Self','Textile · 40 × 100 in')}
    <div class="one-clause">
     ${image('terms','The agreement requires each person to compress multiple identities into a single coherent narrative.',1200,1572,650,'(max-width:760px) 65vw, 34vw')}
     <div><span class="code">Final clause &nbsp; / &nbsp; p. 140</span><blockquote>“Any abandoned identities will not be stored, archived, or returned.”</blockquote></div>
    </div>
    <div class="one-answer">
     ${image('consent','A hand points to the crossed-out checkbox. Red handwriting inserts “have no choice but to” between “I” and “agree.”',1600,902,800,'(max-width:760px) 92vw, 66vw')}
     <p>I <em>have no choice but to</em> agree.</p>
    </div>
   </section>
   <section class="one-reader" aria-label="Selected spreads">
    <div class="one-tools"><h3>Selected pages</h3>
     <div class="one-controls"><button aria-label="Previous spread">←</button><span class="code"></span><button aria-label="Next spread">→</button></div>
    </div>
    <div class="one-sheet">
     
     <canvas role="img" aria-label="${spreads[0][2]}"></canvas>
     <button aria-label="Turn left page"></button><button aria-label="Turn right page"></button>
    </div>
    <div class="one-select"><span aria-live="polite" class="code"></span><select aria-label="Go to spread">${spreads.map((s,i)=>`<option value="${i}">${caption(s)}</option>`).join('')}</select></div>
    <details hidden><summary>Read excerpt</summary><div></div></details>
   </section>
   <div class="one-credits">
    <div><p>Before One Becomes One</p>Written, designed and edited by Zeyu Yin<br>Boston University, MFA Graphic Design, 2026</div>
    <div><p>First edition</p>8.5 × 11 in &nbsp; · &nbsp; Printed by Mixam<br>Faculty advisors Kristen Coogan and Christopher Sleboda</div>
    <button data-jump="top">Back to top ↑</button>
   </div>
  </article>`
 }
 function mount(dialog){
  const root=dialog.querySelector('.before-one')
  const el=s=>root.querySelector(s)
  const abort=new AbortController(), {signal}=abort
  const sections=root.querySelectorAll('section')
  const bar=dialog.querySelector('.bar')
  const contents=el('.one-contents')
  const up=document.createElement('button')
  up.textContent='Contents ↑'
  up.className='one-up code'
  up.hidden=true
  bar.insertBefore(up,bar.lastElementChild)
  up.onclick=()=>jump(contents)
  const links=new IntersectionObserver(()=>{
   up.hidden=contents.getBoundingClientRect().bottom>bar.offsetHeight
  },{root:dialog,rootMargin:'-'+bar.offsetHeight+'px 0px 0px'})
  links.observe(el('.one-opening'))
  function jump(target){
   const top=target?target.getBoundingClientRect().top+dialog.scrollTop-bar.offsetHeight:0
   dialog.scrollTo({top,behavior:document.body.classList.contains('paused')||Math.abs(top-dialog.scrollTop)>dialog.clientHeight*2?'instant':'smooth'})
   const next=target||dialog.querySelector('#title')
   next.tabIndex=-1
   next.focus({preventScroll:true})
  }
  root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jump(sections[b.dataset.jump]))
  const audio=el('audio'),play=el('.one-player button'),seek=el('input'),player=el('.one-player')
  const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
  function update(){
   const duration=audio.duration||156.547
   seek.max=duration
   seek.value=audio.currentTime
   seek.setAttribute('aria-valuetext',time(audio.currentTime))
   el('.one-player .code').textContent=time(audio.currentTime)+' / '+time(duration)
   player.style.setProperty('--progress',100*audio.currentTime/duration+'%')
  }
  function status(){
   const label=audio.paused?'Play':'Pause'
   play.setAttribute('aria-label',label+' Stayed')
   play.innerHTML='<span aria-hidden="true">'+(audio.paused?'▶':'Ⅱ')+'</span> '+label
  }
  fetch('work/scarf/waveforms.json',{signal}).then(r=>r.json()).then(({stayed})=>{
   el('.one-wave div').innerHTML=stayed.filter((_,i)=>i%6===0).map(h=>'<i style="height:'+h+'%"></i>').join('')
  }).catch(()=>{})
  function start(){
   audio.play().catch(e=>{
    if(signal.aborted||e.name==='AbortError')return
    el('.one-player .code').textContent='Audio unavailable'
   })
  }
  play.onclick=()=>audio.paused?start():audio.pause()
  audio.ontimeupdate=audio.onloadedmetadata=update
  audio.onplay=audio.onpause=status
  seek.oninput=()=>{audio.currentTime=Number(seek.value);update()}
  seek.onkeydown=e=>e.stopPropagation()
  const controls=el('.one-controls'),sheet=el('.one-sheet'),menu=el('select')
  const excerpt=el('.one-reader details')
  let index=0,readings={}
  function showText(){
   const text=readings[spreads[index][0]]
   excerpt.open=false
   excerpt.hidden=!text
   excerpt.querySelector('div').replaceChildren(...(text||[]).map(t=>{
    const paragraph=document.createElement('p')
    paragraph.textContent=t
    return paragraph
   }))
  }
  fetch(dir+'readings.json',{signal}).then(r=>r.json()).then(data=>{
   readings=data
   showText()
  }).catch(()=>{})
  function display(n){
   index=n
   const item=spreads[n]
   menu.selectedIndex=n
   showText()
   el('.one-select span').textContent=caption(item)
   el('.one-controls span').textContent=String(n+1).padStart(2,'0')+' / '+spreads.length
  }
  display(0)
  const book=boundBook(sheet,spreads.map(([n,,alt])=>({path:dir+'p'+n,alt})),display,signal)
  controls.firstElementChild.onclick=()=>book.step(-1)
  controls.lastElementChild.onclick=()=>book.step(1)
  menu.onchange=()=>book.select(menu.selectedIndex)
  el('.one-reader').onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key))return
   e.stopPropagation()
   if(e.target!==menu){
    e.preventDefault()
    book.step(e.key==='ArrowRight'?1:-1)
   }
  }
  sheet.querySelectorAll('button').forEach((button,i)=>{
   button.onclick=()=>book.step(i?1:-1)
  })
  let touch
  sheet.ontouchstart=e=>touch=e.touches.length===1?e.touches[0]:null
  sheet.ontouchcancel=()=>touch=null
  sheet.ontouchend=e=>{
   if(!touch||e.touches.length)return
   const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
   if(Math.abs(dx)>Math.max(45,1.6*Math.abs(dy))){
    e.preventDefault()
    book.step(dx<0?1:-1)
   }
   touch=null
  }
  // Let the repeated profiles separate as they come into view.
  const grid=el('.one-grid')
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
    grid.classList.add('one-visible')
    observer.disconnect()
   }
  },{root:dialog,rootMargin:'0px 0px -12% 0px'})
  observer.observe(grid)
  return ()=>{abort.abort();audio.pause();observer.disconnect();links.disconnect()}
 }
 return {markup,mount}
})()
