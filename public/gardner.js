const gardnerLens=(()=>{
 const path='work/gardner/'
 const demo='https://gardner-lens-demo.futureseed10.chatgpt.site/'
 // Filename, desktop size, mobile size and description from the project kit.
 const plates=[
  ["01-in-the-dutch-room.webp", 1672, 941, 1122, 1402, "A phone shows Rembrandt’s seascape beside its empty gilded frame in the Dutch Room."],
  ["02-the-empty-frame.webp", 2400, 1500, 1080, 1624, "A numbered wall diagram beside the Dutch Room. A visitor had to match the unlabeled frame above the chairs to a number in the guide."],
  ["03-design-evolution.webp", 2400, 1550, 1080, 1760, "A re-created cardboard viewfinder, a redrawn early green mockup, and the final Raphael Room interface show how the controls moved to the edges."],
  ["04-identity.webp", 2400, 1478, 1080, 1544, "Three nested arches echo the courtyard windows. Instrument Serif and DM Sans sit above swatches of ivory, dark green, blue, ochre and red."],
  ["05-finding-a-room.webp", 2400, 1550, 1080, 1901, "The homepage, photographic room guide and second-floor map offer different ways to find a gallery."],
  ["06-in-the-raphael-room.webp", 1672, 941, 1080, 1350, "A visitor reaches for a blue marker on Raphael’s portrait of Tommaso Inghirami."],
  ["07-marker-system.webp", 2400, 1308, 1080, 1588, "A blue circle marks a painting, an ochre square identifies a chair, and a red diamond marks an empty frame."],
  ["08-reveal-and-compare.webp", 2400, 1606, 1080, 1854, "Tap the diamond to reveal Rembrandt’s seascape, then switch back to the empty frame without leaving the room."],
  ["09-the-concert.webp", 2400, 1574, 1080, 1566, "Vermeer’s The Concert and its object sheet, with options to listen to the description, save the work or return to the room."],
  ["10-the-missing-13.webp", 2400, 1544, 1080, 1908, "Three works have in-frame reconstructions. The other ten can be positioned manually, with an example showing a Rembrandt etching and a scale slider."],
  ["11-responsive-demo.webp", 2400, 1530, 1080, 1467, "A laptop displays the courtyard homepage. A phone shows Vermeer’s The Concert in its frame."],
 ]
 function picture(number,context='page'){
  const [file,w,h,mw,mh,alt]=plates[number-1]
  const shelf=context==='shelf',page=context==='page'
  const name=shelf?'thumb.webp':file
  const loading=page&&number===1?'loading="eager" fetchpriority="high"':shelf?'fetchpriority="low"':'loading="lazy"'
  return `<picture class="${page?'gl-plate':'gl-cover'}">
   <source media="(max-width:760px)" width="${shelf?288:mw}" height="${shelf?360:mh}" srcset="${path}Mobile/${name}">
   <img src="${path}Desktop/${name}" alt="${page?alt:''}" width="${shelf?584:w}" height="${shelf?329:h}" ${loading} decoding="async">
  </picture>`
 }
 const cta=`<div class="gl-demo">
    <a href="${demo}" target="_blank" rel="noopener" aria-label="Try the demo">Try the demo <span aria-hidden="true">↗</span></a>
    <span>No app download or camera access needed.</span>
   </div>`
 function chapter(n,label,heading,copy,layout='wide'){
  return `<section class="gl-chapter gl-${layout}${[3,7,10].includes(n)?' gl-focus':''}">
   <div class="gl-caption">
    <div><div class="code">${label}</div><h3>${heading}</h3></div>
    <p>${copy}</p>
   </div>
   ${n ? picture(n) : ''}
  </section>`
 }
 function comparison(){
  return `<section class="gl-compare">
    <div class="gl-caption">
     <div class="code">Interactive comparison</div>
     <h3>One frame, two views.</h3>
     <p id="gl-instructions">Drag the divider or use the arrow keys to see Rembrandt’s seascape return to the Dutch Room.</p>
     <div class="gl-choices">
      <button type="button" data-split="100">Empty frame</button>
      <button type="button" data-split="0">With painting</button>
     </div>
    </div>
    <div class="gl-view">
     <img src="${path}Compare/empty.webp" width="936" height="2029" alt="The empty frame on the Dutch Room wall." loading="lazy" decoding="async">
     <img src="${path}Compare/painting.webp" width="936" height="2029" alt="Rembrandt’s Christ in the Storm on the Sea of Galilee in the same frame." loading="lazy" decoding="async">
     <div class="gl-line" aria-hidden="true"></div>
     <span class="gl-handle" aria-hidden="true">↔</span>
     <input data-sun-drag type="range" min="0" max="100" value="42" aria-label="Share of the empty frame visible" aria-describedby="gl-instructions">
    </div>
   </section>`
 }
 function markup(title,type){
  return `<div class="intro gl-intro">
    <div><h2 id="title">${title}</h2>
     <div class="gl-role">Visual design and interface mockups by Zeyu Yin.<br>Early prototyping was collaborative.</div>
    </div>
    <div class="copy">
     <div class="work-meta">${type}</div>
     <p>I designed a guide that lets visitors see a missing painting in its frame at the Isabella Stewart Gardner Museum in Boston.</p>
     <div class="gl-launch">
      ${cta}
      <img src="${path}demo-qr.png" width="123" height="123" alt="Scan to open the Gardner Lens demo on your phone.">
     </div>
    </div>
   </div>
   <article class="story gardner">
    ${picture(1)}
    ${chapter(2,'The visitor journey','An empty frame, a missing label.',
     'On a museum visit, we traced a moment of uncertainty. Was the painting on loan, away for conservation, or stolen? Even after finding the room code, a visitor still had to match the unlabeled frame to a number on a wall diagram.','side')}
    ${comparison()}
    ${chapter(3,'Design iteration','Keeping the gallery in view.',
     'We put dots and a menu inside a cardboard viewfinder. In my first digital mockup, the bright green tray competed with the Raphael Room’s red damask. I moved the controls to the edges and kept the full label out of sight until a visitor selected a work.')}
    ${chapter(4,'Visual identity','An arch from the courtyard.',
     'I based the mark on the pointed arches of the courtyard windows. The titles echo their narrow, upright proportions. For directions and controls, I chose a quieter sans serif.','reverse')}
    ${chapter(5,'Wayfinding','Start with a room you recognize.',
     'A visitor might remember a red wall or a garden before they remember a room name. I used photographs as entry points to six spaces across two floors. Visitors can also search for a work or choose a room on the floor plan.','side')}
    ${picture(6)}
    ${chapter(7,'Marker system','Three shapes for three clues.',
     'I paired each color with a shape so visitors can tell artworks, furnishings and stolen works apart without relying on color alone. A pale rim keeps the markers visible against patterned silk, gilding and dark wood.')}
    ${chapter(8,'Interaction design','Leave the frame in place.',
     'Selecting the diamond freezes the view. Visitors can switch between “See artwork” and “See empty” and open the label without lining up the shot again.','side')}
    ${chapter(9,'Object details','A chance to look up.',
     'The first card shows the title and artist. The full label lets visitors enlarge the work, save it or listen. The close button stays in reach as they scroll and returns them to the same view.','reverse')}
    ${chapter(10,'The 13 stolen works','How much can we put back?',
     'For two Rembrandts and a Vermeer, I set a fixed position in the Dutch Room view. For the other ten works stolen in 1990, I let visitors try an approximate placement. I limited the gestures to moving and proportional scaling so each work keeps its shape.')}
    ${chapter(11,'Responsive prototype','A visit from anywhere.',
     'The browser demo uses room photographs on desktop and mobile. Visitors can also try matching a photo on their device. Live camera matching is experimental.','side')}
    ${chapter(null,'What I would test next','When does the phone come down?',
     'In the museum, I’d watch for two moments. Can someone find the right frame without help? After opening its story, do they look back at the wall?')}
    <div class="gl-end"><h3>Explore the Dutch Room.</h3>${cta}</div>
    <div class="gl-credits">
     <p>Independent design study by Zeyu Yin. Collection images, room photographs and wall diagram courtesy of the Isabella Stewart Gardner Museum, Boston. The museum is unaffiliated with this project.</p>
     <p>Visitor scenes are AI-assisted visualizations. The paper viewfinder and early interface were re-created from the project archive. Final screens come from the working demo. The draggable comparison illustrates the demo’s two views.</p>
    </div>
   </article>`
 }
 function mount(dialog){
  const area=dialog.querySelector('.gl-compare')
  const slider=area.querySelector('input')
  const options=area.querySelectorAll('[data-split]')
  function render(){
   slider.parentElement.style.setProperty('--split',slider.value+'%')
   slider.setAttribute('aria-valuetext',slider.value+'% empty frame, '+(100-slider.valueAsNumber)+'% with painting')
   for(const button of options)button.setAttribute('aria-pressed',button.dataset.split===slider.value)
  }
  // Keep the range's native keyboard controls local to this project.
  slider.addEventListener('keydown',e=>e.stopPropagation())
  slider.addEventListener('input',render)
  for(const button of options)button.onclick=()=>{
   slider.value=button.dataset.split
   render()
  }
  render()

  // Fit the whole Dutch Room composition between the fixed reader controls.
  const intro=dialog.querySelector('.gl-intro')
  const hero=dialog.querySelector('.gardner > picture')
  const header=dialog.querySelector('.bar'),footer=dialog.querySelector('.pager')
  function fit(){
   const available=dialog.clientHeight-header.offsetHeight-footer.offsetHeight-intro.offsetHeight-12
   hero.style.setProperty('--opening',Math.max(available,dialog.clientHeight*.42)+'px')
  }
  const observer=new ResizeObserver(fit)
  for(const el of [intro,header,footer,dialog])observer.observe(el)
  fit()
  return ()=>observer.disconnect()
 }
 return {markup,mount,cover:large=>picture(1,large?'catalog':'shelf')}
})()
