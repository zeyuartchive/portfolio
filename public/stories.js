// This edition is loaded only by fragments.html. A previous fragment can
// point to a larger project without breaking links to the original artwork.
const stories = {
 linger: {
  title:'Linger', folder:'linger', type:'Branding · Art Direction · 2026',
  copy:'Linger is a seasonal fruit gift for the moment after dinner when no one is quite ready to leave. For this independent project, I turned the net around a piece of fruit into lace for the table.',
  closing:{
   message:'Someone takes the last cherry. Someone else starts another story. That extra time together is the gift.',
   tagline:'Linger. Fruit for the table.'
  },
  notes:{
   '06':['Brand Identity','The fruit net leaves a faint diamond pattern on the skin of a peach. I used that grid to draw each fruit, curving the lines around its contours and tightening them in the shadows.'],
   'box':['Packaging','Each box holds a scalloped paper doily. Slipped beneath a serving dish, it brings the illustration from the lid to the table.'],
   '08':['Art Direction','A pair of cherries looped over an ear sets the tone for the portraits. A lace glove stands in for the net, and the pale blue of the box becomes the sky.']
  },
  artwork:{
   '04':['paper',[
    ['invitation','A pierced gatefold invitation revealing the Sweet Cherry drawing.',1122,1402],
    ['papers','Three scalloped table papers in burgundy, blue and green.',1122,1402]
   ]],
   '06':['peach',[
    ['peach','A fine net has pressed shallow diamond-shaped grooves into the fuzzy skin of a white peach.',1086,1448],
    ['wordmark','The Linger wordmark pressed into shell pink paper.',1536,1024]
   ]],
   '08':['portrait',[
    ['glove','A hand lowers two cherries into a lace glove.',1536,1024],
    ['earring','A pair of cherries worn as an earring against a blue sky.',1122,1402]
   ]],
   '10':['carried',[
    ['carrier','A blue Linger bag carried against a silver coat.',1086,1448],
    ['lap','The White Peach gift box held against a navy dress.',1086,1448]
   ]]
  },
  sequence:[
   ["01", 1080, 1200, "Sweet Cherry gift box, a scalloped table paper and a White Peach invitation in afternoon light."],
   ["film"],
   ["02", 1120, 670, "A pair of cherries caught in a white net, beside the drawing woven from the same pattern."],
   ["06"],
   ["editions", 1280, 680, "I. Sweet Cherry, Morello on Glace. II. White Peach, Iris on Shell. III. Comice Pear, Yew on Pollen."],
   ["07", 1080, 1200, "The three seasonal editions in Comice Pear, Sweet Cherry and White Peach."],
   ["box", 1280, 640, "The Sweet Cherry box in pale blue and burgundy beside two cherries and a silver fork."],
   ["pear", 1280, 1544, "Comice Pear, the autumn edition. A pear tied with a silver ribbon and its pale yellow-green box in sunlight."],
   ["04"],
   ["lift"],
   ["05", 809, 1404, "The printed paper moves from the box to a place beneath the cherry dish."],
   ["08"],
   ["10"],
   ["harvests", 2100, 1350, "Nine posts for Sweet Cherry, White Peach and Comice Pear. Each row shows the fruit, its drawing and its gift box.", 1680],
   ["pleats"],
   ["11", 1160, 801, "The Linger wordmark above a shop window with three pleated fruit panels."],
   ["closing"],
   ["12", 1080, 931, "An embroidered Linger signature and a knotted cherry stem on blue linen."]
  ],
  credit:'Independent project by Zeyu Yin, 2026. AI-assisted design with AI-generated imagery and mockups.'
 },
 glossier: {
  title:'Glossier Brand Refresh Campaign', folder:'glossier',
  type:'Branding · Art Direction · Packaging · 2026',
  copy:[
   'Revisiting the digital intimacy of 2016, this independent brand refresh explores how Glossier can reconnect with its original community through nostalgia, friendship, and everyday beauty rituals.',
   'A subtle evolution of the iconic G monogram, a refreshed color palette, and a campaign centered around recreating photographs ten years apart bring Glossier’s early identity into 2026.'
  ].join('</p><p>'),
  // ID, desktop height, mobile height, description and optional widths.
  sequence:[
   ['01',1080,1640,'2026 is a Gloss-ier 2016. Soft Flash and Afterimage on a rumpled white duvet with wired earphones and an opened carton.'],
   ['03',1024,2150,'Two wall ads. A pink “2026 is a Gloss-ier 2016.” mural on a brick walk-up, then a red “You look good. Always.” panel beside a mirror selfie.',2355,1122],
   ['04',800,1340,'Gloss on the lips, the line “Flash on. Gloss on.” and Afterimage against pink bubble wrap.'],
   ['05',1016,1570,'Soft Flash on a pink bubble pouch alongside the refreshed G and Glossier wordmark.'],
   ['06',813,585,'The original and rounded G monograms side by side, aligned to show the softer lower curve.'],
   ['duo'],
   ['cartons',1776,2840,'Soft Flash and Afterimage share a carton dieline. The inside-facing panels read “You look good.” and “Always.”',2816,1560],
   ['sleeve',1776,2624,'The two-window sleeve, folded paper insert and two die-cut date seals, with cut, crease and glue areas.',2816,1560],
   ['07',1230,1864,'Instagram grid, The Retake Duo launch Story and two friends recreating a mirror selfie ten years later.'],
   ['09',1400,1779,'Photo and illustration of Glossier stickers on an orange phone, pink bottle and earbud case, paired with the “One for you. One for me.” sticker sheets.',3360],
   ['10',1380,1235,'“Same mirror, ten years later.” Two friends recreate their 2016 mirror selfie in 2026 for #BringBack2016.']
  ]
 },
 'surface-protocols': {
  title:'Surface Protocols', type:'Photography · Art direction · 2025', folder:'surface',
  copy:'When I photograph my friend Yingxuan, I recognize my own gestures in the way she holds her hands or looks back over her shoulder. We’ve spent enough time together that I’ve lost track of who borrowed what from whom.',
  sequence:[
   ['lead', ['cherries','Two red cherries clipped into Yingxuan’s hair above a laptop',2000,1500]],
   ['surface-stills',
    ['berries','Strawberries, lychees and a bottle of perfume on a dressing table',1800,1350,'44vw'],
    ['skincare','A row of skincare bottles with red, silver and yellow caps',1800,1350,'36vw']],
   ['offset', ['city','Yingxuan stretches her arms out against a city skyline',1500,1125], ['silhouette','Profile in a dark cap between two buildings',1500,1125]],
   ['reverse', ['hands','A black scarf loops around both wrists',1500,1125], ['machine','Yingxuan in a black cap at a machine',1500,1125]],
   ['surface-prints',
    ['print','A hand holds a print of the wrist photograph up to the light',1500,978],
    ['keepsakes','A small photograph beside a red pencil and a wooden comb',1800,1350,'38vw']],
   ['pair',
    ['trainers','Silver running shoes lying toe to heel on the floor',1800,1350,'46vw'],
    ['heels','White heels tipped on their sides beside a single pearl earring',1800,1350,'46vw']],
   ['lead', ['hallway','A figure carrying a blue bag casts a sharp hand shadow on the hallway wall',2400,1800,'min(76vw, 1300px)']],
   ['pair',
    ['glasses','Two hands holding drinks filled with ice beside bottles on the counter',1800,1350,'46vw'],
    ['cake','A fork poised over a strawberry cream cake on a patterned plate',1800,1350,'46vw']],
   ['lead', ['chair','Yingxuan looks back from a yellow chair at night',2000,1435]]
  ]
 },
 'multiple-formats': {
  title:'Multiple Formats', type:'Typography · Poster series · 2025', folder:'formats',
  from:['letter','creative','kelli','ruby'],
  copy:'How many ways can you announce the same lecture? For the Multiple Formats Art Book Symposium and related events at Boston University, I tried three arrangements of the same information for each speaker. Letters spill down a page, circle a speaker’s name or scatter into a field of small type.',
  sequence:[
   ['lead', ['wall','A wall of Multiple Formats lecture and workshop posters',1200,900]],
   'Kelli Anderson · Paper Workshop',
   ['trio', ['kelli-1','Multicolored lettering on black'], ['kelli-2','Blue type over concentric black and white rings'], ['kelli-3','Paper Workshop in blue and orange over photographs']],
   'Ruby Justice Thélot · Keynote Lecture',
   ['trio', ['ruby-1','Large black shapes on textured paper'], ['ruby-2','Small lines of type scattered over a green field'], ['ruby-3','A typographic composition in black on white']],
   'Creative Coding, Risograph & Letter Carving · Workshops',
   ['trio', ['coding','Experimental lettering for Halin Lee’s Creative Coding Workshop'], ['riso','Oversized Riso lettering in overlapping blue and cream blocks'], ['carving','Letter Carving Workshop in angular multicolored type']]
  ]
 },
 resistance: {
  title:'Resistance', type:'Campaign · Screen printing · 2026', folder:'resistance', from:['resistance'],
  copy:'“Trade in 3 identities. Get one CLEAR brand.” Four posters borrow the urgency of a clearance sale to sell the idea of a single, consistent self. When I screen printed the first poster, I added a red handprint. Each of the six prints carries a trace of the person making the offer.',
  sequence:[
   ['lead', ['edition','Screen prints of the Stability poster laid on the floor',1200,807]],
   'Four offers · Digital posters',
   ['four', ['stability','Buy one get one free. Stability.',1200,1800], ['trade','Trade in 3 identities. Get one CLEAR brand.',1200,1800], ['clearance','Clearance. Buy one self, delete the rest.',1200,1800], ['hurry','Offer ends when you start thinking too much.',1200,1800]],
   ['small', ['sell.jpg','The four ads shown side by side on a concrete wall',1250,1250]],
   'Stability · Screen print, 18 × 24 in · Edition of 6',
   ['pair', ['hand','Red handprint across the blue ink',1200,900], ['detail','Close-up of printed lettering and the texture of the ink',1200,902]]
  ]
 },
 'lost-and-not-found': {
  title:'Lost & (NOT Found)', type:'Editorial · Exhibition · 2025', folder:'lost',
  copy:'A fork, a watch, a coffee cup. I made a pocket book of the objects that pass between two people in the film Late Autumn (2010). Each entry pairs a drawing with something the characters left unsaid. The accompanying lost notice has no name or return address.',
  sequence:[
   ['lead', ['exhibit','Yellow booklet and lost notice on display together',1650,1650]],
   'Lost & (NOT Found) · Selected spreads',
   ['pair', ['text3','Entry 01, a numbered page of dialogue',1512,1153], ['bus','Entry 03, a bus in the fog',1650,1248]],
   ['lead', ['fork','Entry 09, two figures separated by the gutter of the book',1650,1252]],
   ['pair', ['carousel','Entry 11, Merry-Go-Round',1650,1252], ['shoes','Entry 16, Dubbing',1650,1252], ['watch','Entry 18, Watch it, Watch out.',1650,1251], ['cup','Entry 20, Hello, Hello again.',1650,1249]],
   'Exhibition view · Booklet and poster',
   ['pair', ['installation','Booklets and posters displayed on the gallery wall',1650,2157], ['notice','The illustrated lost notice pinned to the wall',1650,2157]]
  ]
 },
 'objects-that-laugh': {
  title:'Objects That Laugh', type:'Artist monograph · 5.5 × 8.5 in · 2025', folder:'laugh',
  copy:'I edited and designed this monograph on Erika Verzutti’s sculptures. Four silhouettes switch colors at the turn of a page. In the plates, a bronze column meets its double in papier-mâché, polystyrene and crayon.',
  sequence:[
   ['monograph', ['cover','Objects That Laugh, with a row of painted sculptures beneath the title',1388,1850],
    ['title','Four white silhouettes on a brown field opposite the title page',1080,792],
    ['contents','The silhouettes reappear in brown beside the table of contents',1080,792]],
   'Scholarly Essays · pp. 20–21',
   ['reading', ['essay','Two columns of text wrap around photographs of bronze bananas and a ring-shaped sculpture',1080,792]],
   'Awkward Beauties · pp. 30–31, 42–43',
   ['pair', ['columns','Two slender columns of stacked forms, one bronze and one gray',1080,792], ['installation','Eight painted sculptures arranged in a room with blue and white tiles',1080,792]],
   'Material Jokes · pp. 54–55',
   ['reading', ['tarsila','A close-up and a full view of Tarsila opposite its catalog entry',1080,792]]
  ]
 },
 'becoming-50-times': {
  title:'Becoming, 50 Times', type:'Poster series · 18 × 24 in · 2024', folder:'becoming',
  from:['becoming-50-times'],
  clip:{src:'work/becoming/posters.mp4',poster:'work/becoming/posters.jpg',width:470,height:680},
  copy:'I took apart a Japanese poster from the 1980s and put it back together fifty times. At first I kept the words intact and moved them around the figure. After a critique, I let the letters bend and overlap until I could barely read them.',
  sequence:[
   ['poster-reel', [204,'Blue figure carrying a curved headline on one shoulder'], ['posters.mp4','Fifteen variations in twelve seconds, from legible type to abstract shapes',470,680], [269,'A curling line of type over pink and blue forms']],
   ['source-poster', [178,'Original Tokyo Copywriters Club advertisement',500,724]],
   'Selected iterations · Moving the type',
   ['typeset', [173,'Four characters spaced into the corners'], [175,'Pink lettering set vertically on blue'], [177,'Mint characters stepping across a black ground'], [155,'An enlarged pink headline with a small mint character'], [189,'Translucent lettering spanning a blue field'],
    [153,'Rows of shrinking figures beside a vertical headline'], [210,'A curved cluster of letters on mint green'], [206,'Pink and mint characters crossing one another'], [163,'Letters splitting into layers of color'], [161,'A small line of pink type surrounded by blue']],
   'Repeating the figure',
   ['four', [187,'Small figure beneath a diagonal block of text'], [159,'Black silhouette cropped at the right edge'], [185,'Mirrored figures sharing a torso'], [222,'Black figure offset against a white silhouette'],
    [220,'A single figure outlined in black on pink'], [214,'Three outlines entering from the edges'], [218,'Two pink figures facing opposite directions'], [204,'Blue figure with type across one shoulder'],
    [216,'Overlapping blue and burgundy figures'], [224,'Profiles traced in mint on cobalt'], [228,'Silhouettes in reversed colors'], [202,'Blurred pink silhouette behind a sharp black headline'],
    [208,'A figure repeated at the top and bottom edges'], [226,'Black figure over a grid of repeated headlines'], [157,'A grid of fading silhouettes'], [212,'Rows of figures receding behind text']],
   'Cutting, layering, bending',
   ['four', [246,'Vertical strips of type on black'], [248,'Pink text strips over a blurred contour'], [256,'A tilted block of pink type'], [254,'Horizontal strips of blue and pink type'],
    [244,'Floating bands of type at different angles'], [242,'A banner bending across the face'], [250,'Mint figure on blue above overlapping strips'], [238,'Thin blue contour against a pink field'],
    [258,'Pink and blue figures dissolving at the edges'], [236,'Scattered type following the figure’s outline'], [240,'Blue characters arranged in a triangle'], [252,'Rings of blue and mint characters']],
   '“Legibility has left the group chat.”',
   ['trio', [269,'The last few readable characters curve across pink'], [265,'A silhouette interrupted by giant pink letterforms'], [267,'Pink and mint glyphs intertwining on tan']]
  ]
 },
 kira: {
  title:'KIRA', type:'Typography · Motion · 2024', folder:'kira',
  clip:{src:'work/kira/preview.mp4',poster:'work/kira/still.jpg',width:704,height:396},
  copy:'A sheet of paper passes from hand to hand until Kira Chen signs her name. For the poster, I took that name apart, layering letterforms that resist reading over photographs of Kira playing bass.',
  sequence:[
   ['film', ['biography.mp4','Kira puts on headphones and types. A sheet of paper reaches her and she signs her name.',1920,1080]],
   'Her(Your) Biography · Poster, 24 × 36 in',
   ['portrait-pair', ['biography','The complete biography poster for Kira Chen',1649,2300], ['ink','Photographs, graphic marks and Kira’s name on the printed poster',1650,1238]],
   ['pair', ['strings','Kira’s hand plucking the strings of a bass',1650,930], ['bass','Kira with her bass beside a laptop',1650,943]],
   'Kira Chen · Letterform studies',
   ['lead', ['name','Kira Chen spelled out in geometric letterforms',1814,1065]],
   ['small', ['glyphs','Four rows of experimental white glyphs on red',1251,1424]]
  ]
 }
}
const readingOrder=['linger','glossier','almost-scarf','surface-protocols','multiple-formats','before','resistance','gardner','lost-and-not-found','water','ai-u','becoming-50-times','objects-that-laugh','error']

function storyMedia(story,[file,alt,width=1200,height=1600,sizes]){
 if(typeof file==='number'){
  const smallPrint=[153,155,157,159,161,163,206,208,210,212,228].includes(file)
  if(file!==178){
   width=smallPrint?320:582
   height=smallPrint?462:842
  }
  file=String(file)
 }
 const folder='work/'+story.folder+'/'
 const size='width="'+width+'" height="'+height+'"'
 if(file.endsWith('.mp4')){
  return `<video ${size} controls muted loop playsinline preload="metadata" aria-label="${alt}" poster="${story.clip.poster}" src="${folder+file}"></video>`
 }
 const src=file.includes('.')?file:folder+file+'.webp'
 const sources=sizes?` srcset="${folder+file}-sm.webp 960w, ${src} ${width}w" sizes="(max-width:760px) 94vw, ${sizes}"`:''
 return `<div class="story-image"><img ${size} loading="lazy" decoding="async" alt="${alt}"${sources} src="${src}"></div>`
}
// Align the same 15 × 19 unit construction to the two independently drawn panels.
function glossierDuo(){
 return `<div class="brand-note"><h3>The Retake Duo</h3><p>One gloss for you, one for the friend in your 2016 photo. Two date seals hold the pink sleeve in place. Peel them off, slide out the cartons and write a name on each one.</p></div>
  <div class="duo-detail">
   <img width="1536" height="1024" src="work/glossier/duo.webp" loading="lazy" decoding="async" alt="The Retake Duo photographed from the front and back, alongside the two limited-edition lip glosses.">
   <img width="2112" height="1536" src="work/glossier/design.webp" loading="lazy" decoding="async" alt="Front and back artwork for the two cartons, wraparound sleeve, date seals and lip gloss tubes.">
  </div>`
}

function glossierGuide(picture){
 const colors=[['Pouch','#F1A6B7'],['Cherry','#D42B47'],['Butter','#F9D996'],['Milk','#FFF6F3'],['Ink','#301C24']]
 const grid=Array.from({length:18},(_,i)=>`M${i+1} 0v23`).join('')+
            Array.from({length:22},(_,i)=>`M0 ${i+1}h19`).join('')
 const handles=[[1466,114,61,0],[1387,354,0,34],[1538,413,46,0],[1507,558,33,0]]
 const nodes=[[1265,321],[1584,153],[1583,164],[1596,234],[1610,239],[1498,289],
              [1493,301],[1494,382],[1615,423],[1483,474],[1550,484],[1409,484],...handles]
 return `<div class="g-guide">
   <div class="g-drawing">
    ${picture}
    <svg viewBox="0 0 1920 813" class="g-wide" aria-hidden="true">
     <g id="g-construction">
      <g transform="translate(1218 67.26) scale(23.36842)" fill="none">
       <path d="${grid}" class="g-grid" stroke="#f1bdc5" stroke-width=".052"/>
       <rect width="19" height="23" stroke="currentColor" stroke-width=".062" stroke-dasharray=".21 .2"/>
      </g>
      <g stroke="currentColor" stroke-width="1.6">
       ${handles.map(([x,y,dx,dy])=>`<path d="M${x-dx} ${y-dy}L${x+dx} ${y+dy}"/>
        <circle cx="${x-dx}" cy="${y-dy}" r="2.3"/><circle cx="${x+dx}" cy="${y+dy}" r="2.3"/>`).join('')}
       ${nodes.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.4" fill="#fff6f3"/>`).join('')}
      </g>
     </g>
     <path d="M1218 48h444M1218 40v16M1265 40v16M1615 40v16M1662 40v16M1194 114v444M1186 114h16M1186 558h16" fill="none" stroke="currentColor" stroke-width="1.5"/>
     <g text-anchor="middle" font-size="24" letter-spacing="0">
      <text x="1241" y="34">2u</text><text x="1440" y="34">15u</text><text x="1639" y="34">2u</text>
      <text transform="translate(1180 336) rotate(-90)">19u</text>
     </g>
    </svg>
    <svg viewBox="0 0 960 585" class="g-small" aria-hidden="true">
     <use href="#g-construction" transform="translate(720 238.5) scale(.6644) translate(-1440 -336)"/>
    </svg>
   </div>
   <dl class="g-specs">
    <div><dt>Monogram</dt><dd>15 × 19 units</dd></div>
    <div><dt>Clear space</dt><dd>2 units per side</dd></div>
    <div><dt>Minimum width</dt><dd>24 px / 6 mm</dd></div>
   </dl>
   <div class="g-palette" role="group" aria-label="Campaign colors">
    ${colors.map(([name,hex])=>`<div style="background:${hex}"><span>${name}</span><span>${hex}</span></div>`).join('')}
   </div>
  </div>`
}

// Pick one cut before requesting any media. Keep it stable if the phone rotates
// during playback or enters the native fullscreen player.
function lingerFilm(){
 const portrait=matchMedia('(max-width:760px) and (orientation:portrait)').matches
 const src='work/linger/film/velvet-'+(portrait?'9x16':'16x9')
 return `<div class="linger-film${portrait?' tall':''}" role="group" aria-label="Linger brand film">
  <video playsinline muted preload="none" poster="${src}.webp" src="${src}.mp4"
   aria-label="Linger, 15 seconds. Cherries turn into a woven illustration. A gift box opens to reveal paper lace. Electronic music fades with a whispered Linger."></video>
  <div class="film-tools">
   <button type="button" class="film-play" aria-label="Play film">
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
     <path class="start" d="M3 2L15 9 3 16Z"/>
     <path class="stop" d="M3 2h4v14H3zm8 0h4v14h-4z"/>
     <path class="again" d="M2.5 8A6.5 6.5 0 1 1 4 13M2.5 2.5V8h5.4" stroke="currentColor" stroke-width="1.6" fill="none"/>
    </svg>
   </button>
   <input type="range" min="0" max="15" step=".1" value="0" aria-label="Film position in seconds">
   <button type="button" class="film-sound">Play with sound</button>
   <button type="button" class="film-screen" aria-label="Enter fullscreen" hidden>
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
     <path d="M1.5 6V2H6M12 2h4.5v4M16.5 12v4H12M6 16H1.5v-4"/>
    </svg>
   </button>
  </div>
 </div>`
}
function bindLingerFilm(root){
 const player=root.querySelector('.linger-film'), video=player.querySelector('video')
 const play=player.querySelector('.film-play'), sound=player.querySelector('.film-sound')
 const seek=player.querySelector('input'), expand=player.querySelector('.film-screen')
 let visible=false,manual=false,heard=false
 const motionAllowed=()=>!document.body.classList.contains('paused')&&!navigator.connection?.saveData
 function reflect(){
  player.dataset.state=video.ended?'ended':video.paused?'paused':'playing'
  play.setAttribute('aria-label',video.ended?'Replay film':video.paused?'Play film':'Pause film')
  sound.textContent=video.muted?(heard?'Unmute':'Play with sound'):'Mute'
 }
 function progress(){
  seek.value=video.currentTime
  seek.style.setProperty('--played',100*video.currentTime/15+'%')
 }
 function start(){
  video.play().catch(reflect)
 }
 function toggle(){
  manual=true
  if(video.paused)start()
  else video.pause()
 }
 video.muted=true
 video.onplay=video.onpause=video.onended=video.onvolumechange=reflect
 video.ontimeupdate=progress
 video.onclick=play.onclick=toggle
 sound.onclick=()=>{
  if(!video.muted){video.muted=true;return}
  // The first sound request always starts with the opening beat.
  if(!heard)video.currentTime=0
  manual=true
  heard=true
  video.muted=false
  start()
 }
 seek.oninput=()=>{
  if(!video.readyState)video.preload='auto'
  video.currentTime=Number(seek.value)
  progress()
 }
 player.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')e.stopPropagation()
 }
 const fullscreen=()=>expand.setAttribute('aria-label',document.fullscreenElement===player?'Exit fullscreen':'Enter fullscreen')
 expand.hidden=!(document.fullscreenEnabled&&player.requestFullscreen||video.webkitEnterFullscreen)
 expand.onclick=()=>{
  if(document.fullscreenElement===player)document.exitFullscreen()
  else if(document.fullscreenEnabled&&player.requestFullscreen)player.requestFullscreen().catch(()=>{})
  else video.webkitEnterFullscreen()
 }
 function sync(){
  if(document.hidden||(!visible&&document.fullscreenElement!==player&&!video.webkitDisplayingFullscreen)){
   video.pause()
  }else if(!manual&&!video.ended){
   if(motionAllowed())start()
   else video.pause()
  }
 }
 const observer=new IntersectionObserver(entries=>{
  const ratio=entries[entries.length-1].intersectionRatio
  visible=ratio>=.6||visible&&ratio>=.25
  sync()
 },{root,rootMargin:'-62px 0px',threshold:[0,.25,.6]})
 reflect()
 observer.observe(video)
 document.addEventListener('visibilitychange',sync)
 document.addEventListener('motion',sync)
 document.addEventListener('fullscreenchange',fullscreen)
 return ()=>{
  observer.disconnect()
  document.removeEventListener('visibilitychange',sync)
  document.removeEventListener('motion',sync)
  document.removeEventListener('fullscreenchange',fullscreen)
  video.pause()
  video.removeAttribute('src')
  video.load()
 }
}

// A single unboxing scene mirrors the three stages of the Linger shop.
function lingerLift(){
 return `<div class="linger-lift">
   <picture>
    <source media="(max-width:760px)" width="760" height="860" srcset="work/linger/mobile/unboxing.webp">
    <img width="1400" height="820" loading="lazy" decoding="async" src="work/linger/desktop/unboxing.webp" alt="The Sweet Cherry lid lifts to reveal a paper doily. The box slips away as a silver plate settles onto the lace.">
   </picture>
   <button type="button" class="lift-toggle" aria-label="Play unboxing" hidden>
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
     <circle cx="16" cy="16" r="15" stroke="currentColor" fill="none"/>
     <path class="lift-play" d="M13 10.5L22 16L13 21.5Z" fill="currentColor"/>
     <path class="lift-stop" d="M13 10.5V21.5M19 10.5V21.5" stroke="currentColor" stroke-width="2"/>
    </svg>
   </button>
  </div>`
}
function bindLingerLift(root){
 const scene=root.querySelector('.linger-lift')
 const source=scene.querySelector('source'), img=scene.querySelector('img')
 const toggle=scene.querySelector('.lift-toggle')
 let visible=false,enabled=!document.body.classList.contains('paused'),playing=false
 function update(){
  const play=visible && enabled && !document.hidden
  if(play!==playing){
   const ext=play?'gif':'webp'
   source.srcset='work/linger/mobile/unboxing.'+ext
   img.src='work/linger/desktop/unboxing.'+ext
   playing=play
  }
  toggle.hidden=false
  toggle.dataset.playing=String(enabled)
  toggle.setAttribute('aria-label',enabled?'Stop unboxing':'Play unboxing')
 }
 const observer=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  update()
 },{root,rootMargin:'-62px 0px -62px 0px'})
 function preferences(){
  enabled=!document.body.classList.contains('paused')
  update()
 }
 toggle.onclick=()=>{enabled=!enabled;update()}
 observer.observe(scene)
 document.addEventListener('visibilitychange',update)
 document.addEventListener('motion',preferences)
 return ()=>{
  observer.disconnect()
  document.removeEventListener('visibilitychange',update)
  document.removeEventListener('motion',preferences)
 }
}

// Separate photographs let the page itself show through the gutters.
function lingerPair(style,images){
 return `<div class="linger-pair linger-${style}">${images.map(([name,alt,w,h])=>
  `<img width="${w}" height="${h}" src="work/linger/art/${name}.webp" alt="${alt}" loading="lazy" decoding="async">`
 ).join('')}</div>`
}
// Each tile in the contact sheet opens the corresponding 4:5 master in place.
const lingerPosts=[
 'Sweet Cherry in its net, early summer.',
 'Two cherries share a stem. The Sweet Cherry line drawing.',
 'The Sweet Cherry box and a detail of its scalloped paper.',
 'White Peach in its net, late summer.',
 'A blush behind the net. The White Peach line drawing.',
 'The White Peach box held against navy fabric.',
 'Comice Pear in its net, autumn.',
 'A curve held in place. The Comice Pear line drawing.',
 'The Comice Pear gift box in autumn light.'
]
function lingerFeed(picture){
 return `<div class="linger-digital">
  <img class="peach-shop" width="1215" height="2160" loading="lazy" decoding="async"
   src="work/linger/art/white-peach-shop.webp" alt="Linger’s mobile gift shop, showing the White Peach edition and its illustrated box.">
  <div class="linger-feed" role="group" aria-label="Seasonal social posts">
  <div class="post-frame">
   ${picture}
   <div class="post-tiles">${lingerPosts.map((alt,i)=>
     `<button type="button" data-index="${i}" aria-label="Enlarge post ${i+1}. ${alt}"></button>`).join('')}
   </div>
   <button class="post-detail" type="button" aria-label="Return to the nine posts" hidden></button>
  </div>
  <div class="post-controls" hidden>
   <button type="button" aria-label="Previous post">←</button>
   <button type="button" aria-label="Show all posts">All posts</button>
   <button type="button" aria-label="Next post">→</button>
  </div>
  </div>
 </div>`
}
function bindLingerFeed(root){
 const feed=root.querySelector('.linger-feed'), frame=feed.querySelector('.post-frame')
 const grid=frame.querySelector('.post-tiles'), detail=frame.querySelector('.post-detail')
 const controls=feed.querySelector('.post-controls'), [back,all,forward]=controls.children
 const photo=frame.querySelector('picture'), image=photo.querySelector('img')
 let active=-1, ticket=0, touch, previousY, centeredY, originalWidth
 function show(i){
  const opening=active<0, stamp=++ticket
  active=(i+lingerPosts.length)%lingerPosts.length
  const master=new Image(1080,1350)
  master.alt=lingerPosts[active]
  master.src='work/linger/posts/'+(active+1)+'.webp'
  // Use the matching tile while its high-resolution source loads.
  photo.style.transformOrigin=(active%3)*50+'% '+Math.floor(active/3)*50+'%'
  photo.style.transform='scale(3)'
  image.alt=master.alt
  grid.hidden=true
  controls.hidden=detail.hidden=false
  detail.replaceChildren()
  detail.setAttribute('aria-label',master.alt+' Show all posts.')
  master.decode().then(()=>{
   if(stamp===ticket)detail.replaceChildren(master)
  }).catch(()=>{})
  if(opening){
   previousY=root.scrollTop
   originalWidth=root.clientWidth
   detail.focus({preventScroll:true})
   const r=frame.getBoundingClientRect()
   if(r.top<68||r.bottom>root.clientHeight-112){
    root.scrollBy({top:r.top+(r.height-root.clientHeight)/2+22,behavior:'instant'})
   }
   centeredY=root.scrollTop
  }
 }
 const label=image.alt
 function close(){
  const clicked=grid.children[active]
  active=-1
  ticket++
  image.alt=label
  controls.hidden=detail.hidden=true
  detail.replaceChildren()
  photo.style.removeProperty('transform')
  grid.hidden=false
  if(originalWidth===root.clientWidth&&Math.abs(root.scrollTop-centeredY)<2)root.scrollTop=previousY
  clicked?.focus({preventScroll:true})
 }
 grid.onclick=e=>{const t=e.target.closest('button');if(t)show(Number(t.dataset.index))}
 back.onclick=()=>show(active-1)
 forward.onclick=()=>show(active+1)
 all.onclick=detail.onclick=close
 feed.onkeydown=e=>{
  if(active<0||!['Escape','ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  e.stopPropagation()
  if(e.key==='Escape')close()
  else show(active+(e.key==='ArrowLeft'?-1:1))
 }
 detail.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null}
 detail.ontouchend=e=>{
  if(!touch||e.touches.length)return
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
  touch=null
  if(Math.abs(dx)>Math.max(42,Math.abs(dy)*1.4)){
   if(e.cancelable)e.preventDefault()
   show(active+(dx<0?1:-1))
  }
 }
}

function lingerWindow(photo){
 // Keep the sign as the original paths at every resolution. Only the metal behind it changes.
 return `<div class="linger-window">
  <img class="fascia" src="work/linger/window/fascia.webp" width="1536" height="1024" loading="lazy" decoding="async" alt="">
  ${photo}
  <img class="shop-sign" src="work/linger/window/linger.svg" width="843" height="306" loading="lazy" alt="">
 </div>`
}
function lingerPleats(){
 const fruits=['Sweet Cherry','White Peach','Comice Pear']
 return `<div class="linger-pleats" role="group" aria-label="A walk past the window">
   <div class="pleat-stage" data-sun-drag>
    ${fruits.map((name,i)=>`<div class="pleat-panel">
     <img width="864" height="1512" loading="lazy" decoding="async" draggable="false"
      src="work/linger/window/Line${i+1}.webp" alt="${name} on folded paper, with an illustration on one side and a photograph on the other.">
     <canvas aria-hidden="true" width="864" height="1512"></canvas>
    </div>`).join('')}
   </div>
   <div class="pleat-control">
    <button type="button" value="-45">Drawing</button>
    <input type="range" min="-45" max="45" step=".25" value="-45"
     aria-label="Slide between the three fruit drawings and photographs">
    <button type="button" value="45">Photograph</button>
   </div>
  </div>`
}
function bindLingerPleats(root){
 const section=root.querySelector('.linger-pleats'), stage=section.querySelector('.pleat-stage')
 const slider=section.querySelector('input')
 const panels=Array.from(stage.children,el=>{
  const drawing=el.querySelector('img'), photo=new Image()
  return {drawing,photo,ctx:el.querySelector('canvas').getContext('2d')}
 })
 const folds=18, height=1512, width=864, pitch=width/folds
 let ready=false, pending=false, played=false, touched=false, disposed=false, visible=false
 let animation=0, start=0, previous=-1
 // A right-angle paper fold projects two different face widths as the viewer moves.
 function draw(angle){
  slider.value=angle
  const ratio=(1+Math.tan(angle*Math.PI/180))/2
  const line=Math.round(pitch*(1-ratio)), skin=pitch-line
  if(line===previous)return
  slider.setAttribute('aria-valuetext',line===0?'Photograph':skin===0?'Drawing':Math.round(ratio*100)+'% photograph')
  if(!ready)return
  previous=line
  for(const {drawing,photo,ctx} of panels){
   if(!line||!skin){ctx.drawImage(line?drawing:photo,0,0);continue}
   for(let i=0;i<folds;i++){
    const x=i*pitch
    ctx.drawImage(drawing,x,0,pitch,height,x,0,line,height)
    ctx.drawImage(photo,x,0,pitch,height,x+line,0,skin,height)
    ctx.fillStyle='rgba(28,20,29,'+(.17*Math.sin(ratio*Math.PI))+')'
    ctx.fillRect(x+line,0,skin,height)
    ctx.fillStyle='#19030d29'
    ctx.fillRect(x,0,1,height)
    ctx.fillStyle='#ffffff49'
    ctx.fillRect(x+line,0,1,height)
   }
  }
 }
 function stop(){cancelAnimationFrame(animation);animation=0}
 function move(angle){
  touched=true
  stop()
  draw(Math.max(-45,Math.min(45,angle)))
 }
 function point(e){
  const rect=stage.getBoundingClientRect()
  move((e.clientX-rect.left)/rect.width*101-50.5)
 }
 // A vertical swipe should scroll the page without moving the artwork.
 let touchStart=null
 stage.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  stage.setPointerCapture(e.pointerId)
  touchStart=e.pointerType==='touch'?e:null
  if(!touchStart)point(e)
 }
 stage.onpointermove=e=>{
  if(!stage.hasPointerCapture(e.pointerId))return
  if(touchStart){
   const dx=Math.abs(e.clientX-touchStart.clientX),dy=Math.abs(e.clientY-touchStart.clientY)
   if(dx<5||dx<dy)return
   touchStart=null
  }
  point(e)
 }
 stage.onpointerup=e=>{if(touchStart&&stage.hasPointerCapture(e.pointerId))point(e);touchStart=null}
 stage.onpointercancel=()=>{touchStart=null}
 slider.oninput=()=>move(slider.valueAsNumber)
 slider.onpointerdown=()=>move(slider.valueAsNumber)
 section.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key))e.stopPropagation()
  if(e.target===slider&&e.key.startsWith('Arrow')){
   e.preventDefault()
   move(slider.valueAsNumber+(['ArrowRight','ArrowUp'].includes(e.key)?3:-3))
  }
 }
 for(const button of section.querySelectorAll('button'))button.onclick=()=>move(Number(button.value))
 function preview(time){
  const progress=Math.max(0,Math.min(1,(time-start)/4200))
  draw(-45*Math.cos(progress*2*Math.PI))
  if(progress<1)animation=requestAnimationFrame(preview)
  else animation=0
 }
 function sync(){
  if(disposed||touched||!ready)return
  if(!visible||document.hidden||document.body.classList.contains('paused')){
   if(animation){stop();draw(-45)}
   return
  }
  if(played)return
  played=true
  start=performance.now()+450
  animation=requestAnimationFrame(preview)
 }
 const preload=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting||pending)return
  pending=true
  preload.disconnect()
  const loads=panels.map(async({drawing,photo,ctx},i)=>{
   if(!ctx)throw new Error('Canvas unavailable')
   drawing.loading='eager'
   photo.src='work/linger/window/Skin'+(i+1)+'.webp'
   await Promise.all([drawing.decode(),photo.decode()])
  })
  Promise.all(loads).then(()=>{
   if(disposed)return
   ready=true
   draw(slider.valueAsNumber)
   sync()
  }).catch(()=>{section.classList.add('still')})
 },{root,rootMargin:'800px 0px'})
 const exposure=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting&&entry.intersectionRatio>=.23
  sync()
 },{root,threshold:[0,.23]})
 preload.observe(stage)
 exposure.observe(stage)
 document.addEventListener('motion',sync)
 document.addEventListener('visibilitychange',sync)
 return ()=>{
  disposed=true
  stop()
  exposure.disconnect()
  preload.disconnect()
  document.removeEventListener('motion',sync)
  document.removeEventListener('visibilitychange',sync)
 }
}

function brandPages(story){
 const panels=story.sequence.map(([id,desktopHeight,mobileHeight,alt,desktopWidth=1920,mobileWidth=960],i)=>{
  if(story===stories.glossier && id==='duo')return glossierDuo()
  if(id==='film')return lingerFilm()
  if(id==='lift')return lingerLift()
  if(id==='pleats')return lingerPleats()
  if(id==='closing')return `<div class="brand-note linger-closing">
   <div><p>${story.closing.message}</p><p>${story.closing.tagline}</p></div>
  </div>`
  const pair=story.artwork?.[id]
  const file=id+'.webp'
  const load=i===0?'fetchpriority="high" loading="eager"':'loading="lazy" decoding="async"'
  const picture=pair?lingerPair(...pair):`<picture>
   <source media="(max-width:760px)" width="${id==='harvests'?1080:mobileWidth}" height="${mobileHeight}" srcset="work/${story.folder}/mobile/${file}">
   <img width="${desktopWidth}" height="${desktopHeight}" ${load} alt="${alt}" src="work/${story.folder}/desktop/${file}">
  </picture>`
  if(story===stories.glossier && id==='06')return glossierGuide(picture)
  if(id==='harvests')return lingerFeed(picture)
  if(story===stories.linger&&id==='11')return lingerWindow(picture)
  if(id==='pear')return picture.replace('<picture>','<picture class="linger-pear">')
  const note=story.notes?.[id]
  if(!note)return picture
  return `<div class="brand-note"><h3>${note[0]}</h3><p>${note[1]}</p></div>`+picture
 })
 const credit=story.credit?`<p class="brand-credit">${story.credit}</p>`:''
 return `<div class="story ${story.folder}">${panels.join('')}${credit}</div>`
}
function storyPages(story){
 if(story===stories.glossier||story===stories.linger)return brandPages(story)
 return '<div class="story">'+story.sequence.map(row=>{
  if(typeof row==='string')return '<h3>'+row+'</h3>'
  const [layout,...art]=row
  const credit=layout==='source-poster'
   ? '<figcaption>Reference<br>Tokyo Copywriters Club, 1980s<br><br>Illustration by Seitaro Kuroda<br>Design by Takashi Nomura</figcaption>':''
  return '<figure class="'+layout+'">'+art.map(a=>storyMedia(story,a)).join('')+credit+'</figure>'
 }).join('')+'</div>'
}

// The intro can wrap differently with each viewport or font size.
const openingMedia='.film, .poster-reel, .monograph'
const openingLayout=new ResizeObserver(()=>{
 const opening=dialog.querySelector(openingMedia)
 if(!opening)return
 const height=dialog.clientHeight-dialog.querySelector('.bar').offsetHeight-
  dialog.querySelector('.intro').offsetHeight-dialog.querySelector('.pager').offsetHeight
 opening.style.setProperty('--opening-height',Math.max(dialog.clientHeight*.38,height-24)+'px')
})

// Only the single posters in each series belong on the home strip.
// The existing thumbnail is the first poster and the reduced-motion still.
function cyclePosters(strip,id,layout,interval){
 const card=strip.querySelector('a[href="#p/'+id+'"]')
 const cover=card?.querySelector('img')
 if(!cover)return
 const {folder,sequence}=stories[id]
 const posters=sequence.filter(row=>row[0]===layout).flatMap(row=>row.slice(1))
 const urls=[cover.getAttribute('src'),...posters.slice(1).map(([name])=>'work/'+folder+'/strip/'+name+'.webp')]
 let index=0,visible=false,timer
 const next=new Image()
 next.fetchPriority='low'
 function sync(){
  clearTimeout(timer)
  if(!visible||document.hidden||dialog.open||document.body.classList.contains('paused'))return
  const upcoming=(index+1)%urls.length
  next.src=urls[upcoming]
  timer=setTimeout(()=>{
   if(next.complete&&next.naturalWidth){
    const previous=cover.cloneNode()
    previous.className='poster-fade'
    cover.after(previous)
    cover.src=urls[upcoming]
    previous.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'}).onfinish=()=>previous.remove()
    index=upcoming
   }
   sync()
  },interval)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(card)
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
 document.addEventListener('motion',sync)
 document.addEventListener('visibilitychange',sync)
}

// Move the overflow into view without cloning links or making keyboard users
// tab through duplicates. Touch and wheel input always take priority.
function rollEditions(strip){
 cyclePosters(strip,'multiple-formats','trio',1600)
 cyclePosters(strip,'resistance','four',2100)
 let inView=false,frame=0,last=0,offset=0,direction=1,hold=0,hover=false
 function fitTitles(){
  for(const title of strip.querySelectorAll('a:is(:hover,:focus-visible) span')){
   const bounds=strip.getBoundingClientRect()
   const left=title.parentElement.getBoundingClientRect().left
   const rightLimit=bounds.right-title.getBoundingClientRect().width
   const target=Math.max(bounds.left,Math.min(left,rightLimit))
   title.style.setProperty('--title-left',(target-left)+'px')
  }
 }
 strip.addEventListener('pointerover',fitTitles)
 strip.addEventListener('focusin',fitTitles)
 strip.addEventListener('scroll',fitTitles)
 window.addEventListener('resize',fitTitles)
 document.fonts.ready.then(fitTitles)
 function tick(now){
  frame=requestAnimationFrame(tick)
  const dt=Math.min(60,now-last)
  last=now
  if(hover||now<hold||strip.matches(':focus-within')){offset=strip.scrollLeft;return}
  const end=strip.scrollWidth-strip.clientWidth
  if(end<=0)return
  offset+=direction*dt*Math.max(.032,strip.clientWidth/21000)
  if(offset>=end||offset<=0){
   direction=offset>=end?-1:1
   offset=Math.max(0,Math.min(offset,end))
   hold=now+950
  }
  strip.scrollLeft=offset
 }
 function sync(){
  cancelAnimationFrame(frame)
  if(!inView||document.hidden||dialog.open||document.body.classList.contains('paused'))return
  last=performance.now();offset=strip.scrollLeft
  hold=last+1100
  frame=requestAnimationFrame(tick)
 }
 function rest(){hold=performance.now()+2300}
 strip.addEventListener('pointerenter',e=>{hover=e.pointerType==='mouse'})
 strip.addEventListener('pointerleave',()=>{hover=false;rest()})
 for(const name of ['touchstart','touchmove','touchend','wheel'])strip.addEventListener(name,rest,{passive:true})
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe(strip)
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
 document.addEventListener('motion',sync)
 document.addEventListener('visibilitychange',sync)
}
