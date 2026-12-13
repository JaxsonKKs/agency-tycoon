/* Isometric office rooms for the Home tower. OFFICE.room(kind,workers,staff) returns an <svg> string */
const OFFICE=(()=>{
const f=v=>v.toFixed(1);
const S=8.6,OX=58,OY=30;
const P=(x,y,z)=>[OX+(x-y)*.866*S,OY+(x+y)*.5*S-z*S];
const pts=a=>a.map(p=>f(p[0])+','+f(p[1])).join(' ');
const poly=(a,fill,e='')=>`<polygon points="${pts(a)}" fill="${fill}" ${e}/>`;
function sh(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
  const m=c=>Math.max(0,Math.min(255,Math.round(k>1?c+(255-c)*(k-1):c*k)));return '#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1)}
function box(x,y,z,w,d,h,c,o={}){const e=o.e||'';
  const t=[P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)],
  l=[P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)],
  r=[P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)];
  return poly(l,o.l||c,e)+poly(r,o.r||sh(c,.62),e)+poly(t,o.t||sh(c,1.25),e)}
/* quad on back wall X (y=0 plane) between x0..x1, z0..z1 */
const wallX=(x0,x1,z0,z1,fill,e='')=>poly([P(x0,0,z0),P(x1,0,z0),P(x1,0,z1),P(x0,0,z1)],fill,e);
/* quad on back wall Y (x=0 plane) between y0..y1 */
const wallY=(y0,y1,z0,z1,fill,e='')=>poly([P(0,y0,z0),P(0,y1,z0),P(0,y1,z1),P(0,y0,z1)],fill,e);
const W=9.4,D=4.6,H=3.1;
const RED='#e5243b',DR='#8e1424',SKIN=['#f2cba8','#d8a27a','#9a6440','#f5d6bd','#b97f57'];
const HAIR=['#2b1d16','#4a2f1d','#111','#7a4a24','#c9a36a'];
function shell(kind){
  let s='';
  s+=poly([P(0,0,0),P(W,0,0),P(W,D,0),P(0,D,0)],'#241a1d');                     /* floor */
  for(let i=1;i<6;i++)s+=`<line x1="${f(P(i*W/6,0,0)[0])}" y1="${f(P(i*W/6,0,0)[1])}" x2="${f(P(i*W/6,D,0)[0])}" y2="${f(P(i*W/6,D,0)[1])}" stroke="#2e2226" stroke-width=".6"/>`;
  s+=wallX(0,W,0,H,'#1c1518');s+=wallY(0,D,0,H,'#151013');                      /* walls */
  /* window strip with city lights on the long wall */
  s+=wallX(.4,W-.4,1.35,2.75,'#0c0a12');
  for(let i=0;i<14;i++){const x=.6+i*.63,hh=.35+((i*37)%7)/10;s+=wallX(x,x+.38,1.35,1.35+hh,'#1b1726')}
  for(let i=0;i<22;i++){const x=.6+((i*53)%86)/10,z=1.45+((i*29)%11)/10;s+=wallX(x,x+.1,z,z+.08,i%5?'#ffcf7a':'#ff4d5e',`class="lt" style="animation-delay:-${(i*.37).toFixed(2)}s"`)}
  for(let i=0;i<6;i++){const x=.4+i*(W-.8)/5;s+=wallX(x,x+.07,1.35,2.75,'#2a2027')}
  /* department prop on the short wall */
  if(kind==='c')s+=wallY(.6,3.9,1.6,2.6,'#2a0d12')+wallY(.85,3.65,1.85,2.35,RED,'class="neon"');
  if(kind==='b'){s+=wallY(.5,4.1,1.2,2.8,'#0e1116');for(let i=0;i<6;i++){const y=.75+((i*7)%5)*.35;s+=wallY(y,y+.9+((i*3)%4)*.4,2.5-i*.2,2.58-i*.2,i%3?'#5ad18a':RED,`class="code" style="animation-delay:-${i*.3}s"`)}}
  if(kind==='l'){s+=wallY(.9,3.6,1.1,2.8,'#16161c');s+=poly([P(0,2.25,2.6),P(0,2.65,1.75),P(0,1.85,1.75)],'#fff')+poly([P(0,1.95,1.75),P(0,2.55,1.75),P(0,2.45,1.4),P(0,2.05,1.4)],RED,'class="flame"')}
  if(kind==='s'){s+=wallY(.5,4.1,1.1,2.8,'#101014');[.45,.7,.55,.95,1.25].forEach((h,i)=>{const y=.85+i*.62;s+=wallY(y,y+.4,1.3,1.3+h,i===4?RED:'#5a5a66',`class="barg" style="animation-delay:-${i*.25}s"`)})}
  if(kind==='a'){s+=wallY(.4,4.2,1.05,2.85,'#fff');s+=wallY(.55,4.05,1.2,2.7,RED);s+=wallY(1.4,3.2,1.7,2.2,'#fff','class="neon"')}
  return s}
function worker(x,i,kind,on){
  const sk=SKIN[i%SKIN.length],hr=HAIR[(i*3)%HAIR.length],dl=`style="animation-delay:-${(i*.53).toFixed(2)}s"`;
  let s='';
  /* chair back */
  s+=box(x+.3,1.0,0,.8,.18,1.15,'#2b2b33');
  /* torso */
  s+=box(x+.38,1.2,.45,.62,.42,.78,i%2?'#f2f2f2':RED,{t:i%2?'#fff':'#ff5466'});
  const h=P(x+.69,1.41,1.55),r=3.1;
  s+=`<g class="hd" ${dl}><circle cx="${f(h[0])}" cy="${f(h[1])}" r="${r}" fill="${sk}"/><path d="M${f(h[0]-r)} ${f(h[1]-.4)}a${r} ${r} 0 0 1 ${f(2*r)} 0q-${f(r)} -1.6 -${f(2*r)} 0z" fill="${hr}"/>`;
  if(kind==='c')s+=`<path d="M${f(h[0]-r-.6)} ${f(h[1]+.6)}a${r+.6} ${r+.6} 0 0 1 ${f(2*r+1.2)} 0" fill="none" stroke="#111" stroke-width=".9"/><circle cx="${f(h[0]-r-.5)}" cy="${f(h[1]+1)}" r="1" fill="#111"/>`;
  s+='</g>';
  return s}
function desk(x,i,kind){
  let s=box(x,2.1,.55,1.38,.95,.12,'#e9e4de',{t:'#f4f1ec',r:'#bdb6ad'});
  s+=box(x+.08,2.95,0,.12,.08,.55,'#9e978e')+box(x+1.18,2.95,0,.12,.08,.55,'#9e978e');
  /* monitor on the right half, screen faces the worker so we see the back + glow */
  const scr=kind==='b'?'#5ad18a':kind==='s'?'#ffd59a':kind==='a'?RED:'#9ec5ff';
  s+=box(x+.86,2.25,.67,.42,.1,.5,'#26262e')+poly([P(x+.86,2.25,.72),P(x+1.28,2.25,.72),P(x+1.28,2.25,1.12),P(x+.86,2.25,1.12)],scr,`class="scr" style="animation-delay:-${(i*.41).toFixed(2)}s" opacity=".55"`);
  if(kind==='c'){const p=P(x+.35,2.45,.69);s+=`<rect x="${f(p[0]-2.2)}" y="${f(p[1]-1.1)}" width="4.4" height="2" rx=".6" fill="#111"/><g class="ring" style="animation-delay:-${(i*.7).toFixed(2)}s"><path d="M${f(p[0]+3)} ${f(p[1]-4)}q2 2 0 4M${f(p[0]+5)} ${f(p[1]-5.5)}q3 3.5 0 7" fill="none" stroke="${RED}" stroke-width=".8" stroke-linecap="round"/></g>`}
  if(kind==='l'){const p=P(x+.4,2.5,.69);s+=`<g class="plane" style="animation-delay:-${(i*.9).toFixed(2)}s"><path d="M${f(p[0])} ${f(p[1])}l5 -2.2l-1.3 3.2z" fill="#fff"/></g>`}
  if(kind==='s'){const p=P(x+.3,2.5,.69);s+=`<circle cx="${f(p[0])}" cy="${f(p[1]-1.2)}" r="1.3" fill="none" stroke="#fff" stroke-width=".6"/><path d="M${f(p[0]+.9)} ${f(p[1]-.3)}l1.2 1.2" stroke="#fff" stroke-width=".7"/>`}
  if(kind==='a'){const p=P(x+.35,2.5,.69);s+=`<path d="M${f(p[0]-1.5)} ${f(p[1]-1.8)}l2.6 -1.2v3.6l-2.6 -1.2z" fill="${RED}"/><g class="ring" style="animation-delay:-${(i*.6).toFixed(2)}s"><path d="M${f(p[0]+1.8)} ${f(p[1]-3.2)}q1.4 1.4 0 2.8" fill="none" stroke="#fff" stroke-width=".7"/></g>`}
  return s}
function room(kind,n){
  let s=shell(kind);const N=Math.max(1,Math.min(5,n));
  for(let i=0;i<N;i++){const x=.55+i*1.72;s+=worker(x,i,kind)+desk(x,i,kind)}
  /* plant in the corner */
  s+=box(W-.75,D-.95,0,.5,.5,.45,'#3b2a22')+`<circle cx="${f(P(W-.5,D-.7,.95)[0])}" cy="${f(P(W-.5,D-.7,.95)[1])}" r="3.2" fill="#2f7d4f"/>`;
  return `<svg viewBox="8 0 146 92" class="room" preserveAspectRatio="xMidYMid meet">${s}</svg>`}
function amen(kind){
  /* thin floor strip: a lit room seen straight on */
  const ic={break:'<path d="M6 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M17 11h2a2 2 0 0 1 0 4h-2"/><path d="M9 3c0 2 2 2 2 4M13 3c0 2 2 2 2 4"/>',
    train:'<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
    server:'<rect x="4" y="3" width="16" height="6" rx="1"/><rect x="4" y="11" width="16" height="6" rx="1"/><path d="M8 6h.01M8 14h.01M7 21h10"/>',
    meet:'<rect x="3" y="9" width="18" height="6" rx="2"/><circle cx="6" cy="5.5" r="1.8"/><circle cx="12" cy="5.5" r="1.8"/><circle cx="18" cy="5.5" r="1.8"/><path d="M6 15v5M18 15v5"/>',
    lounge:'<path d="M4 18h16M6 18v-5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5"/><path d="M3 13v3h18v-3"/><path d="M12 3v5M9 5l3-2 3 2"/>',
    pent:'<path d="M3 9l4.5 4L12 6l4.5 7L21 9l-2 10H5z"/>'}[kind]||'';
  return `<svg viewBox="0 0 24 24" class="ico">${ic}</svg>`}
return {room,amen};
})();
