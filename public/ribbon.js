// A continuous printed strip. u runs along the selvage, v across the cloth.
async function printLoop(canvas) {
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false})
 if(!gl)return
 const vert=`
 precision highp float;
 attribute vec2 uv;
 uniform float tick;
 uniform vec2 tilt;
 varying vec3 normal,position;
 varying vec2 coord;
 mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 vec3 center(float t){
   return vec3(2.12*sin(t),.84*sin(2.*t)+.24*sin(t+.45),.97*cos(t)+.2*sin(3.*t+tick));
 }
 vec3 fabric(float t,float v){
   vec3 tangent=normalize(center(t+.002)-center(t-.002));
   vec3 up=normalize(cross(vec3(0.,0.,1.),tangent));
   vec3 front=cross(tangent,up);
   float twist=t+.38+.64*sin(3.*t+tick)+.46*sin(tick*.74)+.15*cos(7.*t-tick);
   vec3 wide=up*cos(twist)+front*sin(twist);
   vec3 face=cross(tangent,wide);
   float ripple=.028*sin(t*10.+v*2.+tick)*v*v+.016*cos(4.*t+v*6.+tick)+.012*sin(v*12.+t*4.);
   vec3 p=center(t)+.53*v*wide+(ripple+.045*v*v)*face;
   p.yz=turn(.06+.12*sin(tick)+tilt.y*.51)*p.yz;
   p.xz=turn(.08*cos(tick*.6)+tilt.x*.48)*p.xz;
   p.xy=turn(.105+.052*sin(tick*.47)+tilt.x*.07)*p.xy;
   return p;
 }
 void main(){
   float t=uv.x*6.2831853;
   vec3 p=fabric(t,uv.y);
   vec3 dx=fabric(t+.001,uv.y)-p,dy=fabric(t,uv.y+.002)-p;
   normal=normalize(cross(dx,dy));
   position=p;
   coord=uv;
   float w=1.-p.z*.053;
   gl_Position=vec4(p.x/2.99,p.y/1.99,-p.z*.16,w);
 }`
 const frag=`
 precision highp float;
 varying vec3 normal,position;
 varying vec2 coord;
 uniform sampler2D ink;
 uniform float offset;
 float gaussian(float a,float b){return exp(-a*a*b);}
 void main(){
   vec3 N=normalize(normal);
   if(N.z<0.)N=-N;
   vec3 eye=normalize(vec3(0.,0.,12.)-position);
   vec3 R=reflect(-eye,N);
   float u=coord.x,v=coord.y;
   float angle=R.y+.34*R.x+.12*sin(position.x*3.);
   float colorPhase=2.7*angle+6.2831853*u+1.5*v+1.1*sin(12.566*u+1.5*v)+offset;
   vec3 tint=.53+.47*cos(colorPhase+vec3(0.,2.12,4.22));
   float sheen=.22+.78*pow(abs(N.z),.55);
   float stripe=gaussian(angle+.36,18.)*.42+gaussian(angle-.61,42.)*.72+gaussian(angle+.76,400.)*.46;
   float shadow=smoothstep(.0,1.,length(position.xy)*.69+position.z*.48+.26);
   float dark=gaussian(angle+.01,39.)*.58+gaussian(angle-.91,108.)*.36;
   vec3 base=mix(vec3(.91,.92,.97),tint,.65)*sheen;
   base=base*(1.-dark)+stripe*vec3(.78,.86,.94);
   vec2 p=vec2(u*3.+offset*.056, .5-.5*v);
   if(!gl_FrontFacing)p.x=-p.x;
   float k=texture2D(ink,p).r;
   base=mix(base,vec3(.028,.025,.055)+.13*stripe,k*.96);
   base+=.13*gaussian(angle-.29,340.)+.07*gaussian(angle+.45,650.);
   base*=.52+.53*shadow;
   float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54);
   base+=.065*(grain-.5);
   gl_FragColor=vec4(base,1.);
 }`
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const nx=320,ny=32,vertices=[],indices=[]
 for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
   vertices.push(i/nx,2*j/ny-1)
   let k=i*(ny+1)+j
   if(i<nx&&j<ny)indices.push(k,k+ny+1,k+1,k+1,k+ny+1,k+ny+2)
 }
 function upload(target,data){gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW)}
 upload(gl.ARRAY_BUFFER,new Float32Array(vertices));upload(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices))
 const a=gl.getAttribLocation(program,'uv')
 gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 const tex=document.createElement('canvas')
 tex.width=2048;tex.height=512
 const c=tex.getContext('2d')
 await document.fonts.load('700 300px Inter')
 c.fillStyle='#000';c.fillRect(0,0,2048,512)
 c.fillStyle='#fff';c.font='700 364px Inter';c.letterSpacing='-24px'
 c.fillText('zeyuartchive',35,369,1840)
 c.fillRect(0,17,2048,4);c.fillRect(0,491,2048,4)
 for(let i=0;i<2048;i+=16){c.fillRect(i,31,2,5);c.fillRect(i,476,2,5)}
 c.translate(1950,250)
 for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillRect(-6,15,12,57)}
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex)
 gl.generateMipmap(gl.TEXTURE_2D)
 gl.enable(gl.DEPTH_TEST)
 const uni=s=>gl.getUniformLocation(program,s),tick=uni('tick'),tilt=uni('tilt'),offset=uni('offset')
 let tx=0,ty=0,x=0,y=0,phase=0,visible=true,raf=0,last=0
 function resize(){
   canvas.width=Math.min(1750,Math.floor(canvas.clientWidth*Math.min(2,devicePixelRatio)))
   canvas.height=Math.round(canvas.width/1.5)
   gl.viewport(0,0,canvas.width,canvas.height)
 }
 function draw(t){
   raf=0
   if(!visible||document.hidden)return
   const run=!document.body.classList.contains('paused')&&!document.querySelector('dialog').open
   if(run){raf=requestAnimationFrame(draw);if(t-last<32)return;phase+=Math.min(t-last,64)*.00056}
   last=t;x+=(tx-x)*.07;y+=(ty-y)*.07
   gl.uniform1f(tick,phase);gl.uniform2f(tilt,x,y);gl.uniform1f(offset,phase)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
   canvas.classList.add('ready')
 }
 function wake(){if(!raf)raf=requestAnimationFrame(draw)}
 canvas.parentElement.addEventListener('pointermove',e=>{
   const box=canvas.getBoundingClientRect()
   tx=Math.max(-1,Math.min(1,2*(e.clientX-box.left)/box.width-1))
   ty=Math.max(-1,Math.min(1,2*(e.clientY-box.top)/box.height-1))
 })
 canvas.parentElement.onpointerleave=()=>{tx=ty=0}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(canvas)
 new ResizeObserver(()=>{resize();wake()}).observe(canvas)
 document.addEventListener('visibilitychange',wake)
 document.addEventListener('motion',wake)
 canvas.addEventListener('webglcontextlost',()=>canvas.classList.remove('ready'))
 resize();wake()
}
printLoop(document.querySelector('canvas')).catch(console.warn)
