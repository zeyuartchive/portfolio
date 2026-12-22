// Dimensionless cloth coordinates use the 11-inch width as one unit.
// Integrate the tangent along the centerline, so bending shortens the
// projection instead of stretching the print. Use the same mesh for picking.
function createCloth(host,path,choose,hint,bin,envelope){
 const canvas=host.querySelector('canvas'),gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false})||canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})
 const {sin,cos,PI,min,max,hypot}=Math
 const clamp=(x,l,h)=>max(l,min(h,x))
 let still=document.body.classList.contains('paused')
 const reduced=()=>still
 let disposed=false,sleeping=false,visible=true,ready=false,front=true
 let current=2,playing=false,hover=-1,press=null,phase=0,frame=0,last=0
 const spring=()=>({p:0,v:0,target:0})
 const flip=spring(),lift=spring(),pull=spring(),curl=spring(),sound=spring()
 let grab=.5
 function advance(s,dt,stiffness,damping){
  s.v+=(s.target-s.p)*stiffness*dt
  s.v*=Math.exp(-damping*dt)
  s.p+=s.v*dt
  if(reduced()||Math.abs(s.p-s.target)+Math.abs(s.v)<.0002){s.p=s.target;s.v=0}
 }
 const nx=198,ny=22,stride=9,count=(nx+1)*(ny+1)
 const verts=new Float32Array(count*stride),indices=new Uint16Array(nx*ny*6)
 let k=0
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const a=i*(ny+1)+j,b=a+ny+1
  indices.set([a,b,a+1,a+1,b,b+1],k);k+=6
 }
 const vertex=`
 attribute vec3 pos;
 attribute vec3 data;
 attribute vec3 normal;
 varying vec3 p;
 varying vec2 uv;
 varying float glow;
 void main(){
  p=normal;uv=data.xy;glow=data.z;
  gl_Position=vec4(pos.x,pos.y,-pos.z*.18,1.);
 }`
 const fragment=`

 precision highp float;
 uniform sampler2D face;
 uniform sampler2D reverse;
 uniform float selected,over,energy;

 varying vec3 p;
 varying vec2 uv;
 varying float glow;
 float hash(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
 void main(){
  vec3 N=normalize(p);
  if(N.z<0.)N=-N;
  float id=min(8.,floor(uv.x));
  float u=uv.x-id;
  bool f=gl_FrontFacing;
  vec2 coord=f?vec2(uv.y,u):vec2(u,uv.y);
  vec2 slot=vec2(mod(id,3.),floor(id/3.));
  vec2 st=(slot+clamp(coord,.003,.997))/3.;
  vec3 ink=f?texture2D(face,st).rgb:texture2D(reverse,st).rgb;
  float edge=min(min(u,1.-u)*.773,min(uv.y,1.-uv.y));
  float light=clamp(dot(N,normalize(vec3(-.34,.58,.81))),0.,1.);
  float sheen=pow(max(dot(N,normalize(vec3(-.24,.32,.917))),0.),12.);
  float shade=.44+.56*light+.07*sheen+.04*glow;
  float hem=1.-smoothstep(.001,.009,edge);
  float ridge=1.-smoothstep(.0,.008,abs(edge-.012));
  float stitch=step(.45,fract((uv.x*.773+uv.y)*68.))*ridge;
  vec2 threads=vec2(uv.x*.773,uv.y)*206.;
  float weave=(sin(threads.x*6.283)+sin(threads.y*6.283))*.012;
  float grain=(hash(floor(threads*2.))-.5)*.062;
  vec3 cloth=ink*(shade+weave+grain-.21*hem+.045*ridge)+vec3(.014+.03*sheen+.045*stitch);
  float focus=1.-step(.1,abs(over-id));
  float tagged=1.-step(.1,abs(selected-id));
  cloth*=1.+focus*.115+tagged*energy*.055;
  cloth=mix(cloth,vec3(1.,.05,.91),max(focus,tagged*energy)*(.64*hem+.16*stitch));
  gl_FragColor=vec4(cloth,1.);
 }`
 let program,buffer,uniforms={},textures=[]
 const modern=!!gl?.texStorage2D
 function setup(){
  if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<3072)return
  program=gl.createProgram()
  for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const s=gl.createShader(type)
   let source=code
   if(modern){
    const isVertex=type===gl.VERTEX_SHADER
    source='#version 300 es\n'+code.replaceAll('attribute ','in ').replaceAll('varying ',isVertex?'out ':'in ').replaceAll('texture2D(','texture(')
    if(!isVertex)source=source.replace('void main()', 'out vec4 color; void main()').replace('gl_FragColor','color')
   }
   gl.shaderSource(s,source);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(program,s);gl.deleteShader(s)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  for(const key of ['face','reverse','selected','over','energy'])uniforms[key]=gl.getUniformLocation(program,key)
  buffer=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,verts.byteLength,gl.DYNAMIC_DRAW)
  for(const [n,j] of [['pos',0],['data',3],['normal',6]]){
   const a=gl.getAttribLocation(program,n)
   gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,stride*4,j*4)
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
  gl.enable(gl.DEPTH_TEST)
  return Promise.all(['front','back'].map(async(n,i)=>{
   const im=new Image()
   im.src=path+n+'.webp'
   await im.decode()
   if(disposed)return
   gl.activeTexture(gl.TEXTURE0+i)
   const tex=gl.createTexture()
   textures.push(tex);gl.bindTexture(gl.TEXTURE_2D,tex)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)
   for(const v of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,v,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   if(modern){
    gl.generateMipmap(gl.TEXTURE_2D)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
    const filter=gl.getExtension('EXT_texture_filter_anisotropic')
    if(filter)gl.texParameterf(gl.TEXTURE_2D,filter.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(filter.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
   }
   gl.uniform1i(i?uniforms.reverse:uniforms.face,i)
  })).then(()=>{ready=true;wake()})
 }
 let W=1,H=1,scale=1
 function geometry(){
  const tall=W/H<1.45,rotation=tall?-1.02:.04
  const cs=cos(rotation),ss=sin(rotation),t=phase
  const length=76.5/11
  const turn=flip.p,frontness=1-turn
  const breathing=.09*sin(t*1.1)
  const amplitude=(tall?.71:.59)*frontness+.16*turn
  let cx=0,cy=0,cz=0,xmin=100,xmax=-100,ymin=100,ymax=-100
  for(let i=0;i<=nx;i++){
   const u=i/nx,a=u*PI*2,d=u-grab,d2=d*d
   const fall=Math.exp(-d2*38),weight=Math.exp(-Math.pow((u*9-current-.5)*.86,2))
   const tilt=amplitude*cos(a*1.31+.53+t*.73)+.14*sin(a*2.1-.43*t)
   const sweep=(tall?.59:.54)*sin(a*1.69-1.1+t*.49)*(.45+.55*frontness)+.17*sin(a*3+t)
   const dx=cos(tilt)*cos(sweep),dy=sin(tilt),dz=cos(tilt)*sin(sweep)
   if(i){cx+=dx*length/nx;cy+=dy*length/nx;cz+=dz*length/nx}
   const angle=turn*PI+(frontness*(.56*sin(a*1.64+t*.62+.84)+.23*sin(a*3.11-.7*t)+breathing)
    +.13*cos(a*2.12+t*.34)+1.28*sin(turn*PI)*(u-.5)*2+curl.p*fall+sound.p*.12*weight)
   const st=sin(angle),ct=cos(angle)
   // Orthogonal frame parallel to the centerline.
   const bx=-sin(tilt)*cos(sweep),by=cos(tilt),bz=-sin(tilt)*sin(sweep)
   const wx=bx*ct-sin(sweep)*st,wy=by*ct,wz=bz*ct+cos(sweep)*st
   const fx=-bx*st-sin(sweep)*ct,fy=-by*st,fz=-bz*st+cos(sweep)*ct
   for(let j=0;j<=ny;j++){
    const v=j/ny-.5
    const pleat=.023*sin(11*v+2.4*a+t)+.005*sin(27*v+1.41*a-t)+.022*cos(32*u+v*2+t)*v+.009*sin(8*a+v*3+t*.8)
    const rumple=pleat+.1*v*v+sound.p*weight*.065*sin(14*v+a*3)
    const cross=v*(1+.012*cos(a*4+v*3+t))
    const X=cx+cross*wx+rumple*fx,Y=cy+cross*wy+rumple*fy
    const x=X*cs-Y*ss,y=X*ss+Y*cs,z=cz+cross*wz+rumple*fz
    xmin=min(xmin,x);xmax=max(xmax,x);ymin=min(ymin,y);ymax=max(ymax,y)
    const o=(i*(ny+1)+j)*stride
    verts[o]=x+pull.p*fall;verts[o+1]=y+lift.p*fall;verts[o+2]=z+.16*fall*curl.p
    verts[o+3]=u*9;verts[o+4]=v+.5;verts[o+5]=weight*sound.p
   }
  }
  // Central differences keep the light continuous across mesh edges.
  for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
   const o=(i*(ny+1)+j)*stride, step=(ny+1)*stride
   const l=i?o-step:o,r=i<nx?o+step:o,b=j?o-stride:o,t=j<ny?o+stride:o
   const dx=verts[r]-verts[l],dy=verts[r+1]-verts[l+1],dz=verts[r+2]-verts[l+2]
   const vx=verts[t]-verts[b],vy=verts[t+1]-verts[b+1],vz=verts[t+2]-verts[b+2]
   verts[o+6]=dy*vz-dz*vy;verts[o+7]=dz*vx-dx*vz;verts[o+8]=dx*vy-dy*vx
  }
  const frameWidth=max(xmax-xmin,tall?2.15:5.3)
  const frameHeight=max(ymax-ymin,tall?4.4:1.5)
  const target=min(W*.94/frameWidth,H*.905/frameHeight)
  scale=scale===1||reduced()?target:scale*.87+target*.13
  const midX=(xmin+xmax)*.5,midY=(ymin+ymax)*.5
  for(let j=0;j<verts.length;j+=stride){
   const perspective=1+verts[j+2]*.033
   verts[j]=(verts[j]-midX)*2*scale/W*perspective
   verts[j+1]=(verts[j+1]-midY)*2*scale/H*perspective
  }
 }
 function draw(now){
  frame=0
  if(!ready||disposed||sleeping||!visible||document.hidden)return
  const dt=min(.046,(now-last)*.001)
  if(dt<.029&&!reduced()){wake();return}
  last=now
  if(!reduced())phase+=dt*(playing?.64:.43)
  sound.target=playing&&!reduced()?(envelope()?.[bin()]||0)/100:0
  advance(sound,dt,175,18);advance(flip,dt,62,11)
  for(const spring of [lift,pull,curl])advance(spring,dt,press?240:117,press?17:7.8)
  geometry()
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform1f(uniforms.over,hover)
  gl.uniform1f(uniforms.selected,current)
  gl.uniform1f(uniforms.energy,playing?.5+sound.p*.5:0)
  gl.bufferSubData(gl.ARRAY_BUFFER,0,verts)
  gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
  host.classList.add('has-cloth')
  if(!reduced())wake()
 }
 function wake(){if(!frame&&!disposed&&ready)frame=requestAnimationFrame(draw)}
 function resize(){
  if(!canvas.clientWidth||!canvas.clientHeight)return
  W=canvas.clientWidth;H=canvas.clientHeight
  const dpr=min(2,devicePixelRatio,2400/W)
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
  gl?.viewport(0,0,canvas.width,canvas.height)
  scale=1;wake()
 }
 function pick(x,y){
  x=2*x/W-1;y=1-2*y/H
  let layer=-Infinity,hit=-1
  for(let i=0;i<indices.length;i+=3){
   const a=indices[i]*stride,b=indices[i+1]*stride,c=indices[i+2]*stride
   const ax=verts[a],ay=verts[a+1]
   const bx=verts[b]-ax,by=verts[b+1]-ay,cx=verts[c]-ax,cy=verts[c+1]-ay
   const det=bx*cy-by*cx
   if(Math.abs(det)<1e-10)continue
   const u=((x-ax)*cy-(y-ay)*cx)/det,v=((y-ay)*bx-(x-ax)*by)/det
   if(u<0||v<0||u+v>1)continue
   const z=(1-u-v)*verts[a+2]+u*verts[b+2]+v*verts[c+2]
   if(z>layer){hit=(1-u-v)*verts[a+3]+u*verts[b+3]+v*verts[c+3];layer=z}
  }
  return hit
 }
 const point=e=>{const b=canvas.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
 function label(x,y){
  const index=min(8,Math.floor(pick(x,y)))
  canvas.toggleAttribute('data-over-cloth',index>=0)
  hover=front?index:-1;hint(hover,clamp(x,73,W-73),max(37,y-20))
  wake()
 }
 canvas.onpointerdown=e=>{
  if(press||e.button!==0)return
  const [x,y]=point(e),u=pick(x,y)
  if(u<0)return
  press={id:e.pointerId,x,y,index:min(8,Math.floor(u)),drag:false}
  grab=u/9;canvas.setPointerCapture(e.pointerId)
  host.classList.add('grabbing');label(x,y)
 }
 canvas.onpointermove=e=>{
  const [x,y]=point(e)
  if(!press){if(e.pointerType!=='touch')label(x,y);return}
  if(press.id!==e.pointerId)return
  const dx=x-press.x,dy=y-press.y
  if(hypot(dx,dy)>5)press.drag=true
  if(!press.drag)return
  lift.target=clamp(-dy/scale,-.97,.97);pull.target=clamp(dx/scale,-1.05,1.05)
  curl.target=clamp((dy+dx*.41)/scale,-1.7,1.7)
  hover=-1;hint(-1);wake()
 }
 function release(e){
  if(!press||e.pointerId!==press.id)return
  const {drag,index}=press
  press=null;lift.target=pull.target=curl.target=0
  host.classList.remove('grabbing');hover=-1;hint(-1)
  if(!drag&&front&&e.type==='pointerup'){
   curl.v=4;lift.v=1.45;choose(index)
  }
  wake()
 }
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release
 canvas.onpointerleave=()=>{canvas.removeAttribute('data-over-cloth');hover=-1;hint(-1);wake()}
 host.querySelector('.sc-fallback').onclick=e=>{
  const i=Array.from(e.currentTarget.children).indexOf(e.target)
  if(front&&i!==-1)choose(i)
 }
 const observer=new ResizeObserver(resize)
 observer.observe(canvas)
 const seen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()})
 seen.observe(canvas)
 document.addEventListener('visibilitychange',wake)
 function usePrint(){
  if(disposed)return
  ready=false
  host.classList.remove('has-cloth')
  host.classList.add('static-only')
 }
 canvas.onwebglcontextlost=usePrint
 resize()
 try{const task=setup();if(task)task.catch(usePrint);else usePrint()}catch(err){usePrint()}
 return {
  flip(back){front=!back;flip.target=back?1:0;hover=-1;hint(-1);wake()},
  rest(paused){still=paused;wake()},
  focus(i){hover=front?i:-1;wake()},
  update(i,on){current=i;playing=on;wake()},
  suspend(state){sleeping=state;if(!state)resize()},
  dispose(){
   disposed=true;cancelAnimationFrame(frame);observer.disconnect();seen.disconnect()
   document.removeEventListener('visibilitychange',wake)
   if(gl){textures.forEach(t=>gl.deleteTexture(t));if(program)gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext()}
  }
 }
}
