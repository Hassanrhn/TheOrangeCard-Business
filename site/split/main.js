(()=>{
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* Keep form editing available while restricting copy actions on page content. */
{
  const restrictPageCopy = event => {
    const target = event.target;
    if (target instanceof HTMLElement && (target.matches('input,textarea') || target.isContentEditable)) return;
    event.preventDefault();
  };

  document.addEventListener('dblclick', restrictPageCopy);
  document.addEventListener('copy', restrictPageCopy);
  document.addEventListener('contextmenu', event => event.preventDefault());
  document.addEventListener('keydown', event => {
    const inspectModifier = (event.ctrlKey && event.shiftKey) || (event.metaKey && event.altKey);
    const inspectKey = ['KeyC', 'KeyI', 'KeyJ', 'KeyK'].includes(event.code);
    if (event.key === 'F12' || (inspectModifier && inspectKey)) event.preventDefault();
  }, { capture: true });
}

const clamp01=v=>v<0?0:v>1?1:v;
const ease=v=>v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2;
const easeOut=v=>1-Math.pow(1-v,3);
const mix=(a,b,t)=>a+(b-a)*t;
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const phoneMQ=matchMedia('(max-width: 809.98px)');let PHONE=phoneMQ.matches;phoneMQ.addEventListener('change',e=>PHONE=e.matches);
class Spring{constructor(k,c,m){this.k=k;this.c=c;this.m=m;this.x=null;this.v=0}
  step(t,dt){if(this.x===null){this.x=t;return t}
    if(Math.abs(this.x-t)<1e-4&&Math.abs(this.v)<1e-3){this.x=t;this.v=0;return t}
    const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;
    for(let i=0;i<n;i++){const a=(-this.k*(this.x-t)-this.c*this.v)/this.m;this.v+=a*h;this.x+=this.v*h}
    return this.x}}

/* ---------- cards (finishes from the dashboard: Orange, Ink, White) ---------- */
const RADIUS=18.6,AXIS_OFFSET=25,BASE=-90,PITCH=34,LEAN_Y=-22,LAYERS=8,STEP=1.75;
const CARDS=[
 {f:'gray',type:'Debit',net:'visa',name:'Sophia Williams',edge:'#a3a897'},
 {f:'ink',type:'Virtual',net:'mc',name:'Alex Morgan',edge:'#1d3309'},
 {f:'white',type:'Debit',net:'mc',name:'Maren Dorwart',edge:'#BDBDBD'},
 {f:'orange',type:'Virtual',net:'visa',name:'Allison Vetrovs',edge:'#C25400'},
 {f:'lime',type:'Virtual',net:'visa',name:'Sean Galt',edge:'#a6cc12'}];
const WM='<svg viewBox="0 0 441 63" aria-hidden="true"><use href="#tocLogo"/></svg>';
function faceHTML(c){return `<div class="face f-${c.f}"><span class="c-wm">${WM}</span><span class="c-type">${c.type}</span><span class="c-chip"><svg viewBox="0 0 50 39" aria-hidden="true"><use href="#chip"/></svg></span><span class="c-name">${c.name}</span>${c.net==='visa'?'<span class="c-visa">VISA</span>':'<span class="c-mc"><i></i><i></i></span>'}</div>`}
const shadeCache={};
function shade(hex,f){const key=hex+f;if(shadeCache[key])return shadeCache[key];
  const n=parseInt(hex.slice(1),16),c=x=>Math.max(0,Math.min(255,Math.round(x*f)));
  return shadeCache[key]=`rgb(${c(n>>16)},${c(n>>8&255)},${c(n&255)})`}
/* edge = stacked solid slices (lighter near the face); shadow only on light backgrounds where it can be seen */
function makeCard(c,shadow){
  const cb=document.createElement('div');cb.className='cb';let h='';
  for(let k=0;k<LAYERS;k++)h+=`<div class="ly" style="background:${shade(c.edge,(k<1?1.4:1.05)-k*.09)};transform:translateZ(${(-(k+1)*STEP).toFixed(2)}px)"></div>`;
  if(shadow)h+='<div class="ly" style="transform:translateZ(-15px);box-shadow:0 34px 60px rgba(0,0,0,.28)"></div>';
  h+=`<div class="front">${faceHTML(c)}<div class="ring"></div></div>`;
  cb.innerHTML=h;return cb}

/* ---------- starfield ---------- */
const PTR={x:-1e4,y:-1e4,on:false};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;PTR.x=e.clientX;PTR.y=e.clientY;PTR.on=true},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{PTR.on=false});
class Starfield{constructor(cv,pal){this.cv=cv;this.ctx=cv.getContext('2d',{alpha:true});const N=pal?(PHONE?320:560):(PHONE?180:300);this.pal=pal||null;
    this.st=Array.from({length:N},()=>({x:(Math.random()*2-1)*1.2,y:(Math.random()*2-1)*1.2,z:Math.random(),c:pal?(Math.random()<.1?'#FFD84D':'#FFFFFF'):'#FF7A12',ph:Math.random()*6.2832,tw:.6+Math.random()*1.4}));
    this.t=0;this.mx=0;this.my=0;this.inf=0;this.px=0;this.py=0;
    this.resize();new ResizeObserver(()=>this.resize()).observe(cv)}
  resize(){this.dpr=1;this.w=this.cv.clientWidth;this.h=this.cv.clientHeight;this.cv.width=Math.max(1,this.w*this.dpr|0);this.cv.height=Math.max(1,this.h*this.dpr|0)}
  draw(dt){const{ctx,w,h}=this;ctx.setTransform(this.dpr,0,0,this.dpr,0,0);ctx.clearRect(0,0,w,h);this.t+=dt;
    /* pointer in canvas space, smoothed so the field glides instead of jumping */
    const rc=this.cv.getBoundingClientRect(),lx=PTR.x-rc.left,ly=PTR.y-rc.top,inside=PTR.on&&!REDUCED&&lx>=0&&ly>=0&&lx<=w&&ly<=h;
    const k=1-Math.exp(-dt*7);if(inside){if(this.inf<.01){this.mx=lx;this.my=ly}this.mx+=(lx-this.mx)*k;this.my+=(ly-this.my)*k}
    this.inf+=((inside?1:0)-this.inf)*(1-Math.exp(-dt*(inside?4:2)));
    /* gentle parallax: the vanishing point drifts away from the cursor */
    const tx=inside?(this.mx-w/2)*-.05:0,ty=inside?(this.my-h*.42)*-.05:0;this.px+=(tx-this.px)*k;this.py+=(ty-this.py)*k;
    const cx=w/2+this.px,cy=h*.42+this.py,sc=Math.max(w,h)*.09,R=Math.min(w,h)*.2,R2=R*R,I=this.inf,mx=this.mx,my=this.my,T=this.t;
    for(const s of this.st){s.z-=dt*.11;if(s.z<=.02){s.x=(Math.random()*2-1)*1.2;s.y=(Math.random()*2-1)*1.2;s.z=1}
      let sx=cx+s.x/s.z*sc,sy=cy+s.y/s.z*sc;
      if(sx<-10||sx>w+10||sy<-10||sy>h+10){s.z=1;continue}
      const n=1-s.z;let r=.3+n*n*1.6,a=Math.min(.75,.15+n*.9)*(.72+.28*Math.sin(T*s.tw*2+s.ph));
      if(I>.01){const dx=sx-mx,dy=sy-my,d2=dx*dx+dy*dy;
        if(d2<R2&&d2>.01){const d=Math.sqrt(d2),f=1-d/R,p=f*f*42*I*(.5+n);sx+=dx/d*p;sy+=dy/d*p;a=Math.min(1,a+f*.45*I);r*=1+f*.6*I}}
      ctx.globalAlpha=a;ctx.fillStyle=s.c;
      if(r<.9)ctx.fillRect(sx-r,sy-r,r*2,r*2);else{ctx.beginPath();ctx.arc(sx,sy,r,0,6.2832);ctx.fill()}}
    ctx.globalAlpha=1}}

/* ---------- text reveals ---------- */
$$('.rv').forEach(el=>{
  const mode=el.dataset.split,st=+(el.dataset.stagger||.08);
  el.style.setProperty('--b',el.dataset.blur||'8px');el.style.setProperty('--y',el.dataset.y||'30px');
  el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
  let i=0;const out=[];
  el.innerHTML.split(/<br\s*\/?>/i).forEach((line,li)=>{if(li)out.push('<br>');
    line.trim().split(/\s+/).forEach((w,wi)=>{if(wi)out.push(' ');
      if(mode==='chars')out.push('<span class="nw" aria-hidden="true">'+[...w].map(ch=>`<span class="u" style="transition-delay:${(i++*st).toFixed(2)}s">${ch}</span>`).join('')+'</span>');
      else out.push(`<span class="u" aria-hidden="true" style="transition-delay:${(i++*st).toFixed(2)}s">${w}</span>`)})});
  el.innerHTML=out.join('')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>=.12)e.target.classList.add('in');else if(!e.isIntersecting)e.target.classList.remove('in')}),{threshold:[0,.12]});
$$('.fx,.rv.io').forEach(e=>io.observe(e));
/* ---------- preloader: stairs · duration 1500ms · text fades at 99% · stairs lift up, revealing from the left ---------- */
{
  const pl=$('#pl'),start=()=>window.__storyIn&&window.__storyIn(),DURATION=1500,FADE_AT=99,STAIRS=10;
  scrollTo(0,0);const t0=performance.now();let faded=false;
  const tick=now=>{const progress=Math.min(100,(now-t0)/DURATION*100);
    if(!faded&&progress>=FADE_AT){faded=true;pl.classList.add('fade')}
    if(progress<100){requestAnimationFrame(tick);return}
    pl.setAttribute('aria-label','Content loaded');
    setTimeout(()=>{pl.classList.add('out');setTimeout(()=>document.documentElement.classList.remove('loading'),250);setTimeout(start,420);
      setTimeout(()=>pl.remove(),800+STAIRS*55+80)},300)};
  requestAnimationFrame(tick);
}

/* ---------- stat boxes: orange frame drawn around the whole box ---------- */
$$('.stat').forEach(st=>st.insertAdjacentHTML('beforeend','<span class="fr" aria-hidden="true"><i class="t"></i><i class="r"></i><i class="b"></i><i class="l"></i></span>'));

/* ---------- odometers ---------- */
$$('.odo').forEach(o=>{
  const d0=+o.dataset.delay;let di=0;o.setAttribute('aria-label',o.dataset.text);
  o.innerHTML=[...o.dataset.text].map(ch=>/[0-9]/.test(ch)?`<span class="reel" aria-hidden="true"><span class="strip" data-d="${ch}" data-delay="${(d0+.25+.09*di++).toFixed(2)}">${Array.from({length:20},(_,k)=>`<span>${k%10}</span>`).join('')}</span></span>`:`<span class="sym" aria-hidden="true">${ch}</span>`).join('');
  new IntersectionObserver(es=>es.forEach(e=>$$('.strip',o).forEach(s=>{
    if(e.isIntersecting){s.style.transition=REDUCED?'none':`transform 1.9s cubic-bezier(.22,1,.36,1) ${s.dataset.delay}s`;s.style.transform=`translateY(${-(10+ +s.dataset.d)}em)`}
    else{s.style.transition='none';s.style.transform='translateY(0)'}})),{threshold:.6}).observe(o)});

/* ---------- FAQ: smooth accordion ---------- */
{
  const items=$$('.faq-item');const EZ='cubic-bezier(.65,0,.25,1)';
  items.forEach(d=>{const p=$('p',d),b=document.createElement('div');b.className='faq-body';p.before(b);b.appendChild(p);d.removeAttribute('name');if(d.open)d.classList.add('is-open')});
  const close=d=>{const b=$('.faq-body',d),h=b.offsetHeight;d.classList.remove('is-open');
    if(REDUCED){d.open=false;return}
    const a=b.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:520,easing:EZ});a.onfinish=()=>{d.open=false};d._a=a};
  const open=d=>{d.open=true;d.classList.add('is-open');if(REDUCED)return;const b=$('.faq-body',d),h=b.offsetHeight;
    b.animate([{height:'0px'},{height:h+'px'}],{duration:620,easing:EZ});
    $('p',d).animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:620,delay:80,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})};
  items.forEach(d=>$('summary',d).addEventListener('click',e=>{e.preventDefault();if(d._a){d._a.cancel();d._a=null}
    if(d.classList.contains('is-open'))close(d);else{items.forEach(o=>{if(o!==d&&o.classList.contains('is-open'))close(o)});open(d)}}));
}

/* ---------- pricing: monthly / yearly ---------- */
{
  const sws=$$('.yr');let yearly=false;
  sws.forEach(sw=>sw.addEventListener('click',()=>{yearly=!yearly;sws.forEach(x=>x.setAttribute('aria-checked',yearly));
    $$('.plan-price .amt[data-m]').forEach(a=>{a.classList.add('sw8');setTimeout(()=>{a.textContent=Number(yearly?a.dataset.y:a.dataset.m).toLocaleString('en-US');a.classList.remove('sw8')},220)});
    $$('.plan-price .per').forEach(p=>p.textContent=yearly?p.dataset.y:p.dataset.m)}));
}

/* ---------- interaction sound: a short, soft "boop" on clicks and taps ---------- */
{
  let ac=null,last=0;
  const boop=()=>{const now=performance.now();if(now-last<45)return;last=now;
    try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
      const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
      o.type='sine';o.frequency.setValueAtTime(620,t);o.frequency.exponentialRampToValueAtTime(250,t+.11);
      f.type='lowpass';f.frequency.value=2400;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.16);
      o.connect(f);f.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.18)}catch(_){}};
  document.addEventListener('pointerdown',e=>{if(e.button!==0)return;if(e.target.closest('input,textarea,select'))return;boop()},{passive:true});
}

/* ---------- click-to-copy email with a "Copied" tooltip ---------- */
$$('[data-copy]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const v=a.dataset.copy,tip=$('.tip',a);
  const done=()=>{tip.textContent='Copied';a.classList.add('ok');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('ok'),1600)};
  const fallback=()=>{const t=document.createElement('textarea');t.value=v;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove();done()};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(v).then(done,fallback);else fallback()}));

/* ---------- spend categories ---------- */
{const L=['Team travel','Software','Advertising','Suppliers','Client meals','Fuel','Hardware','Events','Office supplies','Cloud hosting','Freelancers','Training'];
 const ICONS={'Team travel':'<path d="M2.5 13.5l7-2.2V5.2a1.5 1.5 0 013 0v6.1l7 2.2v1.8l-7-1.6v3.6l2 1.4v1.4L12 19.4l-2.5.7v-1.4l2-1.4v-3.6l-7 1.6z"/>', 'Software':'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18M9.5 13l-2 2 2 2M14.5 13l2 2-2 2"/>', 'Advertising':'<path d="M4 10v4a1 1 0 001 1h2l5 4V5L7 9H5a1 1 0 00-1 1zM16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11"/>', 'Suppliers':'<path d="M3 7.5h11v9H3zM14 10.5h3.6l2.9 3V16.5H14"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>', 'Client meals':'<path d="M7 3v7a2 2 0 002 2v9M5 3v5a2 2 0 002 2M11 3v5a2 2 0 01-2 2M17 21V3c-2.2 0-3.5 2.6-3.5 6.5S15 14 17 14"/>', 'Fuel':'<path d="M4 20V5a1.5 1.5 0 011.5-1.5h7A1.5 1.5 0 0114 5v15M3 20h12M6.5 7.5h5v3.5h-5zM14 9h2l2.5 2.5V17a1.5 1.5 0 003 0V9.5L18 6"/>', 'Hardware':'<rect x="4" y="5" width="16" height="11" rx="1.8"/><path d="M2 19h20"/>', 'Events':'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 14l2 2 4-4"/>', 'Office supplies':'<path d="M16.5 7.5l-7.8 7.8a2 2 0 002.8 2.8l8.2-8.2a3.5 3.5 0 00-5-5L6.2 13.4a5 5 0 007.1 7.1l6.2-6.2"/>', 'Cloud hosting':'<path d="M7 18.5h10.5a4 4 0 00.6-8A6 6 0 006.5 9.3 4.6 4.6 0 007 18.5z"/>', 'Freelancers':'<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/>', 'Training':'<path d="M2.5 9L12 4.5 21.5 9 12 13.5zM6.5 11v4.5c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3V11M21.5 9v5"/>'};
 const ul=$('#paycloud');ul.innerHTML=L.map((n,i)=>`<li style="--d:${(i*.045).toFixed(3)}s"><span class="chipx"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>${n}</span></li>`).join('');
 const chips=$$('.chipx',ul);let cur=-1;
 const light=i=>{chips.forEach((c,k)=>c.classList.toggle('lit',k===i));cur=i};
 chips.forEach((c,i)=>{const li=c.parentElement;
   li.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;light(i)});
   li.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;if(cur===i)light(-1)});
   li.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')light(i)})});
 /* no automatic highlight: a tag only lights up while it is hovered (or tapped on touch screens) */
 new IntersectionObserver(es=>es.forEach(e=>{ul.classList.toggle('in',e.isIntersecting);if(!e.isIntersecting)light(-1)}),{threshold:.3}).observe(ul)}

/* ================= scenes ================= */
const scenes=[];let VH=innerHeight;addEventListener('resize',()=>{VH=innerHeight},{passive:true});
const pin=(r,stage)=>clamp01(-r.top/Math.max(1,r.height-stage.clientHeight));
const show=(s,v)=>{if(s.stage&&s._v!==v){s._v=v;s.stage.style.visibility=v?'':'hidden'}};
const tf=(el,v)=>{if(el._t!==v){el._t=v;el.style.transform=v}};
const op=(el,v)=>{v=Math.round(v*1000)/1000;if(el._o!==v){el._o=v;el.style.opacity=v}};

/* ---- HERO STORY: intro → pitch → phone → card peels off → stack → swap → flip → row → notes ---- */
{
  const dashEl=$('.st-dash'),dashDark=$('.st-dash .db-dark'),ghostEls=$$('.st-ghosts i'),phIn=$('.st-phone .ph-in'),haloG=$('.st-halo .hg'),haloR=$('.st-halo .hr');
  $$('.st-phone .ph-row').forEach(r=>$('.st-dash .db-rows').appendChild(r.cloneNode(true)));
  const story=$('#story'),stage=$('.st-stage',story),deck=$('.st-deck',story),notes=$('.st-notes',story),phone=$('.st-phone',story),slotEl=$('.ph-slot',story);
  const intro=$('.st-intro',story),cta=$('.st-cta',story),press=$('.st-press',story);
  const track=$('.press-track',press),copy=$('img',track).cloneNode();
  copy.alt='';copy.setAttribute('aria-hidden','true');track.append(copy);
  const stars=new Starfield($('#heroStars'),'wy');
  const sm=t=>t*t*(3-2*t),seg=(u,a,b)=>clamp01((u-a)/(b-a)),eo3=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,lerp=mix;
  const MAXU=10.5,DM=1.7;/* DM: scroll added for the dashboard → phone morph */

  /* ---------- card artwork, painted once (Mesh-style surfaces in our palette) ---------- */
  const TW=880,TH=Math.round(880/1.72);
  const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20261124);
  function paint(kind){const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d');
    if(kind==='waves'){
      x.fillStyle='#070707';x.fillRect(0,0,TW,TH);
      const pal=[[90,26,0],[194,74,0],[255,111,0],[255,170,30],[255,222,140]];
      for(let n=0;n<110000;n++){const px=rnd()*TW,py=rnd()*TH;
        const v=Math.sin(px*.017+py*.036+2.4*Math.sin(py*.007+px*.0045));const crest=sm(clamp01((v-.35)/.65));
        const m=sm(clamp01((px+ (TH-py)*.55-TW*.3)/(TW*.55)));const a=crest*m*(.35+.65*rnd());if(a<.05)continue;
        const t=clamp01(px/TW*.6+(1-py/TH)*.5+ (rnd()-.5)*.25)*(pal.length-1),k=Math.min(pal.length-2,t|0),f=t-k,A=pal[k],B=pal[k+1];
        x.fillStyle=`rgba(${A[0]+(B[0]-A[0])*f|0},${A[1]+(B[1]-A[1])*f|0},${A[2]+(B[2]-A[2])*f|0},${a.toFixed(3)})`;const r=rnd()<.08?2:1.25;x.fillRect(px,py,r,r)}
      const g=x.createRadialGradient(TW*.98,TH*.02,0,TW*.98,TH*.02,TW*.38);g.addColorStop(0,'rgba(255,90,40,.28)');g.addColorStop(1,'rgba(255,90,40,0)');x.fillStyle=g;x.fillRect(0,0,TW,TH);
    }else if(kind==='orange'){
      const g=x.createLinearGradient(0,0,TW,TH);g.addColorStop(0,'#FFB03A');g.addColorStop(.38,'#FF8B1E');g.addColorStop(.7,'#FF6F00');g.addColorStop(1,'#E35A00');x.fillStyle=g;x.fillRect(0,0,TW,TH);
      [[0,.5,.45,'255,170,150',.38],[1,0,.5,'255,236,140',.42],[.55,1.1,.6,'255,120,40',.25]].forEach(([cx,cy,r,col,a])=>{const rg=x.createRadialGradient(cx*TW,cy*TH,0,cx*TW,cy*TH,r*TW);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(1,`rgba(${col},0)`);x.fillStyle=rg;x.fillRect(0,0,TW,TH)});
      for(let n=0;n<26000;n++){x.fillStyle=`rgba(255,255,255,${(rnd()*.06).toFixed(3)})`;x.fillRect(rnd()*TW,rnd()*TH,1,1)}
    }else if(kind==='halftone'){
      const g=x.createLinearGradient(0,0,TW,TH);g.addColorStop(0,'#4f7a1c');g.addColorStop(.5,'#355a12');g.addColorStop(1,'#24400b');x.fillStyle=g;x.fillRect(0,0,TW,TH);
      const S=12;for(let gy=S/2;gy<TH;gy+=S)for(let gx=S/2+((gy/S|0)%2)*S/2;gx<TW;gx+=S){
        const d1=Math.hypot(gx-TW*.66,gy-TH*.12)/(TW*.42),d2=Math.hypot(gx-TW*.88,gy-TH*.55)/(TW*.3);
        const I=clamp01(.14+Math.max(0,1-d1)*1.05+Math.max(0,1-d2)*.5);const r=.8+I*4.2;
        const col=I>.75?`rgba(255,255,240,${(.55+I*.4).toFixed(2)})`:I>.45?`rgba(225,255,61,${(.35+I*.5).toFixed(2)})`:`rgba(170,215,90,${(.18+I*.5).toFixed(2)})`;
        x.fillStyle=col;x.beginPath();x.arc(gx,gy,r,0,6.2832);x.fill()}
    }else{ /* lime waves */
      const g=x.createLinearGradient(0,0,TW,TH);g.addColorStop(0,'#f2ff8a');g.addColorStop(.45,'#e1ff3d');g.addColorStop(1,'#c9f51c');x.fillStyle=g;x.fillRect(0,0,TW,TH);
      x.filter='blur(5px)';x.lineCap='round';
      for(let k=-6;k<34;k++){x.beginPath();for(let px=-20;px<=TW+20;px+=10){const py=k*22+ Math.sin(px*.011+k*.45)*26+Math.sin(px*.004)*30+px*.18;px===-20?x.moveTo(px,py):x.lineTo(px,py)}
        x.strokeStyle=k%2?'rgba(255,255,255,.34)':'rgba(120,150,0,.16)';x.lineWidth=k%2?9:7;x.stroke()}
      x.filter='none';
      const rg=x.createRadialGradient(TW*.15,TH*.1,0,TW*.15,TH*.1,TW*.6);rg.addColorStop(0,'rgba(255,255,255,.35)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,TW,TH);
    }
    return c.toDataURL('image/jpeg',.9)}

  const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12s3.5-6 9-6c1.6 0 3 .5 4.2 1.2M21 12s-3.5 6-9 6c-1.6 0-3-.5-4.2-1.2"/><path d="M9.9 9.9a3 3 0 004.2 4.2M4 20L20 4"/></svg>';
  const WMK='<svg viewBox="0 0 441 63" aria-hidden="true"><use href="#tocLogo"/></svg>';
  const SC=[ /* row order, left → right */
    {t:'waves',big:'326 512',dec:'.00 AED',net:'<b>VISA</b><span>AED · Debit</span>',label:'AED account'},
    {t:'orange',big:'12 345',dec:'.00 USD',net:'<b>VISA</b><span>USD · Virtual</span>',label:'USD account'},
    {t:'halftone',big:'100 000',dec:'.00 EUR',net:'<b style="font-style:normal;font-weight:600">Mastercard</b><span>EUR · Prepaid</span>',label:'EUR account'},
    {t:'lime',big:'271 523',dec:'.13 USDT',net:'<span class="usdt" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#26A17B"/><path d="M6.5 6.8h11v2.4h-4.3v1.6c2.7.2 4.6.8 4.6 1.5s-1.9 1.3-4.6 1.5v4.8h-2.4v-4.8c-2.7-.2-4.6-.8-4.6-1.5s1.9-1.3 4.6-1.5V9.2H6.5z" fill="#fff"/><path d="M10.8 12.3v.9c-1.9-.1-3.2-.4-3.2-.7s1.3-.6 3.2-.7zm2.4 0v-.5c1.9.1 3.2.4 3.2.7s-1.3.6-3.2.7z" fill="#26A17B"/></svg></span><span>USDT · TRC-20</span>',label:'USDT wallet'}];
  const BACK=[
    {name:'SOPHIA WILLIAMS',team:'Finance',num:'4000 1234 5678 9010',exp:'09/29',cvv:'482',net:'<b class="bk-visa">VISA</b>'},
    {name:'ALEX MORGAN',team:'Sales',num:'4000 2468 1357 0864',exp:'03/30',cvv:'915',net:'<b class="bk-visa">VISA</b>'},
    {name:'MAREN DORWART',team:'Operations',num:'5400 3210 9876 5432',exp:'11/29',cvv:'307',net:'<span class="bk-mc"><i></i><i></i></span>'},
    {name:'SEAN GALT',team:'Treasury',wallet:'TQ8f2Lk9mWx4Rb7Hc1Np3Vd6Zs5Jt0Ye',net:'<span class="bk-usdt">USDT · TRC-20</span>'}];
  const L=8;
  const cards=SC.map((c,i)=>{const el=document.createElement('div');el.className='mslot';let h='';
    for(let k=0;k<L;k++)h+=`<div class="mly" style="background:${shade('#e2e2e2',1.12-k*.045)};transform:translateZ(calc(var(--dz) * -${k+1}))"></div>`;
    h+=`<div class="mface front t-${c.t}" style="transform:translateZ(.5px)"><span class="mc-logo">${WMK}</span><span class="mc-chip"><svg viewBox="0 0 50 39" aria-hidden="true"><use href="#chip"/></svg></span><span class="mc-net">${c.net}</span><span class="mc-bal"><span class="big">${c.big}</span><span class="dec">${c.dec}</span></span></div>`;
    const B=BACK[i];
    h+=`<div class="mface back t-${c.t}" style="transform:translateZ(calc(var(--dz) * -${L+1})) rotateX(180deg)"><span class="bk-strip"></span>`+
      (B.wallet?`<span class="bk-sig"><em>${B.name}</em></span><span class="bk-qr"></span>
        <span class="bk-num"><small>Wallet address · TRC-20</small>${B.wallet.slice(0,10)}…${B.wallet.slice(-8)}</span>
        <span class="bk-row"><span><small>Holder</small>${B.name}</span><span><small>Team</small>${B.team}</span><span><small>Network</small>TRON</span></span>`
      :`<span class="bk-sig"><em>${B.name}</em><b>${B.cvv}</b></span><span class="bk-holo"></span>
        <span class="bk-num"><small>Card number</small>${B.num}</span>
        <span class="bk-row"><span><small>Cardholder</small>${B.name}</span><span><small>Team</small>${B.team}</span><span><small>Valid thru</small>${B.exp}</span></span>`)+
      `<span class="bk-fine">Issued by our partner bank under licence. If found, please return to TheOrangeCard.<br>support@orangecard.com</span><span class="bk-net">${B.net}</span></div>`;
    el.innerHTML=h;deck.appendChild(el);return{el,face:$('.mface.front',el),back:$('.mface.back',el),i}});
  /* paint the artwork after first paint so the page appears straight away */
  const paintAll=()=>cards.forEach(c=>{const u=`url(${paint(SC[c.i].t)})`;c.face.style.backgroundImage=u;c.back.style.backgroundImage=u});
  (window.requestIdleCallback||setTimeout)(paintAll,{timeout:400});

  /* ---------- copy ---------- */
  const linesA=$$('.pa .ln',story),linesB=$$('.pb .ln',story),capL=$$('.st-cap.l .ln',story),capR=$$('.st-cap.r .ln',story),capM=$$('.st-title-m .ln',story);
  const BL=REDUCED?0:12;
  const line=(el,i,o)=>{const op=i*(1-o);op&&op<1||true;
    const y=28*(1-i)-28*o,b=BL*(1-i)+BL*o;
    const t=`translate3d(0,${y.toFixed(1)}px,0)`;if(el._t!==t){el._t=t;el.style.transform=t}
    const f=b<.2?'none':`blur(${b.toFixed(1)}px)`;if(el._f!==f){el._f=f;el.style.filter=f}
    const v=Math.round(op*1000)/1000;if(el._o!==v){el._o=v;el.style.opacity=v}};
  const group=(els,u,a,dur,stag,oa,odur,ostag)=>els.forEach((el,k)=>line(el,eo3(seg(u,a+k*stag,a+k*stag+dur)),sm(seg(u,oa+k*(ostag||0),oa+k*(ostag||0)+odur))));

  /* ---------- geometry ---------- */
  let W=0,H=0,CW=0,CH=0,P=1600,geo=null;
  const pose=(el,p,o)=>{tf(el,`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) perspective(${(p.P||P).toFixed(0)}px) translateZ(${p.z.toFixed(1)}px) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${(p.rz||0).toFixed(2)}deg) scale(${p.s.toFixed(4)})`);
    op(el,o);const zi=String(1000+Math.round(p.z*10)+(p.top||0));if(el._z!==zi){el._z=zi;el.style.zIndex=zi}};
  const stackPose=k=>{const SZ=CW*.1,hk=CH*P/(P+SZ*k),y0=-H*.03,bottom0=y0+CH/2;return{x:0,y:bottom0+k*CH*.048-hk/2,z:-SZ*k,rx:0,ry:0,s:1}};
  let rowK=1,rowDX=0;
  const rowPose=i=>{if(PHONE)return{x:(i%2-.5)*W*.47,y:((i/2|0)-.5)*H*.31+H*.06,z:0,rx:0,ry:-34,s:W*.43/CW,P:CW*1.5};const s0=Math.min(W*.3/CW,H*.66/CH)*rowK;return{x:(i-1.5)*W*.235*rowK+rowDX,y:-H*.01,z:0,rx:0,ry:-63,s:s0,P:CW*s0*1.45}};
  const measureRow=()=>{const sr=stage.getBoundingClientRect();return cards.map(c=>{const st=c.el.style,saved=[st.transform,st.opacity,st.zIndex,c.el._t,c.el._o,c.el._z];pose(c.el,rowPose(c.i),1);const r=c.el.getBoundingClientRect();st.transform=saved[0];st.opacity=saved[1];st.zIndex=saved[2];c.el._t=saved[3];c.el._o=saved[4];c.el._z=saved[5];return{l:r.left-sr.left,r:r.right-sr.left,t:r.top-sr.top,b:r.bottom-sr.top}})};
  const fitRow=()=>{rowK=1;rowDX=0;if(PHONE)return;let m=measureRow(),L0=Math.min(...m.map(r=>r.l)),R0=Math.max(...m.map(r=>r.r));const maxW=W*.86;if(R0-L0>maxW){rowK=maxW/(R0-L0);m=measureRow();L0=Math.min(...m.map(r=>r.l));R0=Math.max(...m.map(r=>r.r))}rowDX=W/2-(L0+R0)/2};
  const lerpPose=(a,b,e)=>({x:lerp(a.x,b.x,e),y:lerp(a.y,b.y,e),z:lerp(a.z,b.z,e),rx:lerp(a.rx,b.rx,e),ry:lerp(a.ry,b.ry,e),rz:lerp(a.rz||0,b.rz||0,e),s:lerp(a.s,b.s,e),P:lerp(a.P||P,b.P||P,e)});
  const NS='http://www.w3.org/2000/svg';
  function buildNotes(){notes.innerHTML='';notes.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const sr=stage.getBoundingClientRect(),R=cards.map(c=>{const st=c.el.style,saved=[st.transform,st.opacity,st.zIndex,c.el._t,c.el._o,c.el._z];pose(c.el,rowPose(c.i),1);const r=c.el.getBoundingClientRect();st.transform=saved[0];st.opacity=saved[1];st.zIndex=saved[2];c.el._t=saved[3];c.el._o=saved[4];c.el._z=saved[5];return{l:r.left-sr.left,t:r.top-sr.top,w:r.width,h:r.height,b:r.bottom-sr.top}});
    const items=[];const path=d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);notes.appendChild(p);const len=p.getTotalLength();p.style.strokeDasharray=len;p.style.strokeDashoffset=len;items.push({p,len});return items[items.length-1]};
    const text=(x,y,s,cls)=>{const t=document.createElementNS(NS,'text');t.setAttribute('x',x);t.setAttribute('y',y);t.setAttribute('text-anchor','middle');if(cls)t.setAttribute('class',cls);t.textContent=s;t.style.opacity=0;notes.appendChild(t);return t};
    const labels=[],arrows=[];
    R.forEach((r,i)=>{const cx=r.l+r.w*.5,ly=r.t-(PHONE?H*.05:H*.12),lx=cx;labels.push(text(lx,ly,SC[i].label));
      const dir=i%2?1:-1,sx=lx,sy=ly+(PHONE?8:14),ex=cx+dir*r.w*.03,ey=r.t-(PHONE?6:12),dy=ey-sy,bend=dir*(PHONE?8:Math.min(26,r.w*.12));
      const c2x=ex-dir*2,c2y=ey-dy*.42;
      const a=path(`M${sx},${sy} C${sx+bend},${sy+dy*.38} ${c2x},${c2y} ${ex},${ey}`);
      const ang=Math.atan2(ey-c2y,ex-c2x),hl=PHONE?6:9;
      const h=path(`M${ex+Math.cos(ang+Math.PI-.55)*hl},${ey+Math.sin(ang+Math.PI-.55)*hl} L${ex},${ey} L${ex+Math.cos(ang+Math.PI+.55)*hl},${ey+Math.sin(ang+Math.PI+.55)*hl}`);
      arrows.push([a,h])});
    let bracket=[],cap=null;
    if(!PHONE){const xs=R.map(r=>r.l+r.w*.42),Ly=Math.max(...R.map(r=>r.b))+H*.045,rr=12;
      bracket.push(path(`M${xs[0]},${R[0].b+10} V${Ly-rr} Q${xs[0]},${Ly} ${xs[0]+rr},${Ly} H${xs[3]-rr} Q${xs[3]},${Ly} ${xs[3]},${Ly-rr} V${R[3].b+10}`));
      bracket.push(path(`M${xs[1]},${R[1].b+10} V${Ly}`));bracket.push(path(`M${xs[2]},${R[2].b+10} V${Ly}`));
      const cx=(xs[0]+xs[3])/2;bracket.push(path(`M${cx},${Ly} V${Ly+H*.03}`));cap=text(cx,Ly+H*.03+24,'Four currencies - one business account','cap')}
    geo={labels,arrows,bracket,cap,sig:''}}
  let rsig='';function resize(){if(document.documentElement.classList.contains('cx-lock'))return;const sig=stage.clientWidth+'x'+stage.clientHeight;if(sig===rsig&&W)return;rsig=sig;W=stage.clientWidth;H=stage.clientHeight;CW=cards[0].el.offsetWidth;CH=CW/1.72;P=PHONE?1100:1600;deck.style.setProperty('--dz',(CW*.022/L).toFixed(2)+'px');fitRow();buildNotes();last=-1}
  let last=-1;
  new ResizeObserver(()=>resize()).observe(stage);
  addEventListener('load',()=>resize());

  /* ---------- the scroll scene ---------- */
  let us=null;
  scenes.push({el:story,update(dt,t,r,vis){
    const u=pin(r,stage)*MAXU;us=us===null?u:us+(u-us)*(1-Math.exp(-dt*6));
    if(!vis)return;const U=us;
    stars.draw(REDUCED?0:dt);
    if(!W)resize();
    /* intro: words came in on load; the whole block blurs up and away */
    {const o=sm(seg(U,.12,.7));const tr=`translateY(calc(-50% - ${(28*o).toFixed(1)}px))`;if(intro._t!==tr){intro._t=tr;intro.style.transform=tr}
      op(intro,1-o);{const pr=press;const tp=`translate3d(0,${(18*o).toFixed(1)}px,0)`;if(pr._t!==tp){pr._t=tp;pr.style.transform=tp}op(pr,1-o);const pf=o<.02?'none':`blur(${(BL*o).toFixed(1)}px)`;if(pr._f!==pf){pr._f=pf;pr.style.filter=pf}pr.inert=o>.5}const f=o<.02?'none':`blur(${(BL*o).toFixed(1)}px)`;if(intro._f!==f){intro._f=f;intro.style.filter=f}cta.style.pointerEvents=o>.5?'none':'auto'}
    group(linesA,U,.8,.45,.16,1.6,.42,.08);
    group(linesB,U,2.1,.42,.16,2.75,.4,.08);
    const V=U-DM;/* everything after the dashboard morph runs DM screens later */
    /* The phone waits in place; the dashboard shrinks and morphs into its screen, then the phone appears around it. */
    const pop=sm(seg(U,4.56,4.68)),pout=sm(seg(V,4.4,4.8));
    {const y=-14*pout,tr=`translate(-50%,-50%) translate3d(0,${y.toFixed(1)}px,0)`;if(phone._t!==tr){phone._t=tr;phone.style.transform=tr}
      op(phone,pop*(1-pout));const b=BL*pout,f=b<.2?'none':`blur(${b.toFixed(1)}px)`;if(phone._f!==f){phone._f=f;phone.style.filter=f}}
    /* ---------- dashboard → phone morph ---------- */
    {const din=sm(seg(U,2.95,3.4)),m=eio(seg(U,3.6,4.6)),dout=sm(seg(U,4.62,4.74));
      if(din<=0||dout>=1){op(dashEl,0);ghostEls.forEach(g=>op(g,0));op(haloG,0);op(haloR,0)}
      else{
        const Wd=Math.min(1180,W*(PHONE?.94:.86),H*(PHONE?.62:.78)*1.6),s0=Wd/1180,h0=737*s0;
        const a=phIn.getBoundingClientRect(),sr=stage.getBoundingClientRect(),tw=a.width,th=a.height,tcx=a.left+tw/2-sr.left-W/2,tcy=a.top+th/2-sr.top-H/2;
        const box=k=>{const w=lerp(Wd,tw,k),h=lerp(h0,th,k);return{w,h,cx:lerp(0,tcx,k),cy:lerp(0,tcy,k),r:lerp(22*s0,tw*.13,k)}};
        const b=box(m),s=b.h/737,ix=Math.max(0,(1180-b.w/s)/2),R=b.r/s,lift=(1-din)*60,sc=s*(.96+.04*din);
        tf(dashEl,`translate3d(${b.cx.toFixed(1)}px,${(b.cy+lift).toFixed(1)}px,0) scale(${sc.toFixed(5)})`);
        const cp=`inset(0 ${ix.toFixed(1)}px round ${R.toFixed(1)}px)`;if(dashEl._cp!==cp){dashEl._cp=cp;dashEl.style.clipPath=cp}
        op(dashEl,din*(1-dout));
        const f=REDUCED||din>.98?'none':`blur(${(12*(1-din)).toFixed(1)}px)`;if(dashEl._f!==f){dashEl._f=f;dashEl.style.filter=f}
        /* the dashboard's card is the same orange card as the phone's */
        if(!dashEl._card){const fc=cards.find(c=>c.i===1).face.cloneNode(true);fc.style.transform='none';$('.db-cardslot',dashEl).appendChild(fc);dashEl._card=fc}
        {const src=cards.find(c=>c.i===1).face.style.backgroundImage;if(src&&dashEl._card.style.backgroundImage!==src)dashEl._card.style.backgroundImage=src}
        /* halo: a glow behind and a light that runs around the edge while it shrinks */
        {const hv=REDUCED?0:Math.sin(Math.PI*clamp01(m*1.05))*(1-dout)*din,gw=b.w*1.35,gh=b.h*1.35,rw=b.w+8,rh=b.h+8;
          const gs=haloG.style;if(haloG._w!==gw.toFixed(0)){haloG._w=gw.toFixed(0);gs.width=gw.toFixed(1)+'px';gs.height=gh.toFixed(1)+'px'}
          tf(haloG,`translate3d(${(W/2+b.cx-gw/2).toFixed(1)}px,${(H/2+b.cy+lift-gh/2).toFixed(1)}px,0)`);op(haloG,hv*.9);
          const rs=haloR.style;rs.width=rw.toFixed(1)+'px';rs.height=rh.toFixed(1)+'px';rs.borderRadius=(b.r+4).toFixed(1)+'px';rs.setProperty('--a',(m*540).toFixed(1)+'deg');
          tf(haloR,`translate3d(${(W/2+b.cx-rw/2).toFixed(1)}px,${(H/2+b.cy+lift-rh/2).toFixed(1)}px,0)`);op(haloR,hv)}
        /* the phone's own screen (cloned, with the orange card in its slot) grows out of the dashboard */
        if(!dashEl._ph){const wr=document.createElement('div');wr.className='ph dm-ph';const pin=phIn.cloneNode(true);wr.appendChild(pin);$$('.ph-tab,.ph-home',phone).forEach(n=>wr.appendChild(n.cloneNode(true)));
          const face=cards.find(c=>c.i===1).face.cloneNode(true);face.style.transform='none';$('.ph-slot',pin).appendChild(face);dashDark.appendChild(wr);dashEl._ph=wr;dashEl._face=face}
        {const fc=dashEl._face,src=cards.find(c=>c.i===1).face.style.backgroundImage;if(src&&fc.style.backgroundImage!==src)fc.style.backgroundImage=src;
          const wr=dashEl._ph,pw=phone.offsetWidth,ph=phone.offsetHeight;if(wr._w!==pw){wr._w=pw;wr.style.width=pw+'px';wr.style.height=ph+'px';wr.style.margin=`${-ph/2}px 0 0 ${-pw/2}px`}
          tf(wr,`scale(${(1/s).toFixed(5)})`)}
        op(dashDark,sm(seg(m,.45,.88)));
        ghostEls.forEach((g,k)=>{const gk=clamp01(m-(k+1)*.09),gb=box(eio(gk));
          const st=g.style;st.width=gb.w.toFixed(1)+'px';st.height=gb.h.toFixed(1)+'px';st.borderRadius=gb.r.toFixed(1)+'px';
          tf(g,`translate3d(${(W/2+gb.cx-gb.w/2).toFixed(1)}px,${(H/2+gb.cy-gb.h/2).toFixed(1)}px,0)`);
          op(g,REDUCED?0:Math.sin(Math.PI*m)*(.55-k*.14)*(1-dout))})}}
    if(PHONE){group(capM,U,4.2,.45,.2,4+DM,.25,0)}else{group(capL,U,4.2,.42,.12,4.35+DM,.38,.05);group(capR,U,4.32,.42,.12,4.38+DM,.38,.05)}
    /* deck */
    const peel=eio(seg(V,4.25,4.95)),show=sm(seg(V,4.6,4.95)),swap=seg(V,5.1,5.75),flip=eio(seg(V,5.9,6.45));
    let slot=null;if(peel<1){const a=slotEl.getBoundingClientRect(),s=stage.getBoundingClientRect();slot={x:a.left+a.width/2-s.left-W/2,y:a.top+a.height/2-s.top-H/2,z:0,rx:0,ry:0,s:a.width/CW}}
    const LEAD=1,order0=[1,0,2,3],order1=[0,2,3,1];/* the orange card leads (it is the card on the phone); the black card swaps in */
    cards.forEach(c=>{const i=c.i;let p,o=1;
      const k0=order0.indexOf(i),k1=order1.indexOf(i);
      /* stack before / after the swap */
      const sA=stackPose(k0),sB=stackPose(k1);let sp;
      const e=eio(swap);
      if(i===LEAD){sp=lerpPose(sA,sB,e);sp.y-=Math.sin(Math.PI*e)*H*.42;sp.z-=Math.sin(Math.PI*e)*CW*.12;sp.rx=Math.sin(Math.PI*e)*8;sp.top=e<.5?50:0}
      else if(i===0){sp=lerpPose(sA,sB,e);sp.y+=Math.sin(Math.PI*e)*H*.22;sp.z+=Math.sin(Math.PI*e)*CW*.06;sp.rx=-Math.sin(Math.PI*e)*6;sp.top=e>.5?60:0}
      else sp=lerpPose(sA,sB,e);
      if(i===0&&flip>0&&flip<1)sp.rx+=360*flip;
      /* spread into the row, left card first */
      const sprd=eio(seg(V,6.55+i*.07,7.05+i*.07));
      p=sprd>0?lerpPose(sp,rowPose(i),sprd):sp;
      if(sprd>0&&sprd<1){p.z+=Math.sin(Math.PI*sprd)*CW*.08;p.rz=Math.sin(Math.PI*sprd)*-4}
      if(i===LEAD&&peel<1&&slot){const lp=lerpPose(slot,sp,peel);lp.z+=Math.sin(Math.PI*peel)*CW*.18;lp.rx=-Math.sin(Math.PI*peel)*12;p=lp;o=peel>0?1:pop*(1-pout*0)}
      else if(i!==LEAD){o=show;if(show<1){p={...p,y:p.y+30*(1-show)}}}
      if(i===LEAD&&U<4.45)o=0;
      pose(c.el,p,o)});
    /* notes drawn around the row */
    if(geo){const nl=seg(V,7.25,7.7),nb=seg(V,7.45,7.95),nc=sm(seg(V,7.8,8.05));
      geo.labels.forEach((t,i)=>{const v=sm(seg(nl,i*.12,i*.12+.45)).toFixed(3);if(t._o!==v){t._o=v;t.style.opacity=v}});
      geo.arrows.forEach(([a,h],i)=>{const k=seg(nl,i*.1+.12,i*.1+.55),k2=seg(nl,i*.1+.52,i*.1+.64);a.p.style.strokeDashoffset=(a.len*(1-k)).toFixed(1);h.p.style.strokeDashoffset=(h.len*(1-k2)).toFixed(1)});
      geo.bracket.forEach((b,i)=>{const k=i===0?eio(nb):seg(nb,.55,.85);b.p.style.strokeDashoffset=(b.len*(1-k)).toFixed(1)});
      if(geo.cap){const v=nc.toFixed(3);if(geo.cap._o!==v){geo.cap._o=v;geo.cap.style.opacity=v}}}
  }});
  /* intro words come in once the preloader lifts */
  window.__storyIn=()=>{if(REDUCED){$$('.st-intro .w').forEach(w=>{w.style.cssText='opacity:1;filter:none;transform:none'});cta.style.opacity=1;return}
    $$('.st-intro .w').forEach((w,k)=>w.animate([{opacity:0,filter:'blur(12px)',transform:'translateY(28px)'},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:1600,delay:k*380,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}));
    cta.animate([{opacity:0,filter:'blur(8px)',transform:'translateY(18px)'},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:1300,delay:900,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'})};
}


/* ---- 02 dial ---- */
{
  const root=$('#dial'),stage=$('.stage',root),wrap=$('.dialwrap',root),rot=$('.dialrot',root),dcard=$('.dcard',root),rz=$('.rz',dcard);
  let th='';for(let k=0;k<36;k++){const s=k%3===0?5:3;th+=`<div class="tick" style="width:${s}px;height:${s}px;margin-left:${-s/2}px;background:${k%9===0?'#FF6F00':'rgba(34,34,34,.28)'};transform:rotate(${k*10}deg) translateY(calc(-1*var(--dr) + 22px))"></div>`}
  [0,-110].forEach(a=>th+=`<div class="dmk" style="transform:rotate(${a}deg) translateY(calc(-1*var(--dr))) rotate(45deg)"></div>`);
  rot.innerHTML=th;
  const cb=makeCard(CARDS[3],true);rz.appendChild(cb);
  const P=[{ry:-18,rx:14,rz:-4,s:1},{ry:48,rx:18,rz:6,s:.96},{ry:-8,rx:62,rz:-14,s:.92}];
  const stats=$$('.dstat',root).map(d=>({ln:$('.ln',d),inn:$('.in',d)}));
  const sp=new Spring(150,32,.5);
  scenes.push({el:root,stage,update(dt,t,r){
    const v=sp.step(pin(r,stage),dt),U=clamp01((v-.08)/.84)*2,COL=PHONE?0:32.6;
    const i=Math.min(1,Math.floor(U)),f=ease(clamp01(U-i)),a=P[i],b=P[i+1];
    const x=`calc(-50% + ${((U-1)*COL).toFixed(2)}cqw)`;
    tf(wrap,`translateX(${x}) translateY(-50%)`);tf(rot,`rotate(${(U*40-25).toFixed(2)}deg)`);
    const hov=REDUCED?0:Math.sin(t*.8)*7;
    tf(dcard,`translateX(${x}) translateY(calc(-50% + ${hov.toFixed(1)}px)) scale(${mix(a.s,b.s,f).toFixed(3)})`);
    tf(rz,`rotateZ(${mix(a.rz,b.rz,f).toFixed(2)}deg)`);
    tf(cb,`rotateX(${mix(a.rx,b.rx,f).toFixed(2)}deg) rotateY(${mix(a.ry,b.ry,f).toFixed(2)}deg)`);
    const sh=PHONE?2.4:1.8;
    stats.forEach((s,k)=>{op(s.inn,clamp01(1-Math.abs(U-k)*sh));tf(s.inn,`translateY(${((U-k)*-18).toFixed(1)}px)`);tf(s.ln,`scaleX(${clamp01(1-Math.abs(U-k)*1.6).toFixed(3)})`)})}});
}

/* ---- 03 scroll text ---- */
{
  const el=$('#scrollText'),chars=[...el.textContent];el.setAttribute('aria-label',el.textContent);
  el.innerHTML=chars.map(c=>`<span aria-hidden="true">${c}</span>`).join('');
  const spans=[...el.children],n=chars.length,last=new Float32Array(n).fill(-1),sp=new Spring(120,30,.4);
  scenes.push({el,update(dt,t,r){
    const v=sp.step(clamp01((.85*VH-r.top)/(.4*VH+r.height)),dt);
    for(let i=0;i<n;i++){const o=Math.round((.22+.78*clamp01(v*(n+18)-i))*50)/50;if(o!==last[i]){last[i]=o;spans[i].style.opacity=o}}}});
}

/* ---- 04 spend journey ---- */
{
  const root=$('#journey'),stage=$('.stage',root);
  const IMG=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=640&q=70`;
  const USES=[
   ["Team travel, booked on one card.","TRAVEL · TEAMS","1532968899863-5b52ef155913"],
   ["Software and ads, renewed on time.","SUBSCRIPTIONS · AUTO","1768293336571-c48f8765a82d"],
   ["Suppliers paid in AED, USD, EUR or USDT.","SUPPLIERS · PAYOUTS","1573207535342-8c0f9506112e"],
   ["Client meetings, inside every limit.","EXPENSES · LIMITS","1758519289582-398f2d7a4a88"],
   ["Office supplies, tracked by team.","PROCUREMENT · TEAMS","1654931800100-2ecf6eee7c64"],
   ["Every employee card, accepted worldwide.","IN-STORE · TAP","1628527304948-06157ee3c8a6"]];
  const n=USES.length,list=$('.uselist',root),ph=$('.jphotos',root);
  list.innerHTML=USES.map(u=>`<div>${u[0]}</div>`).join('');const lines=[...list.children];
  ph.innerHTML=USES.map((u,k)=>`<div class="usephoto" style="z-index:${10+k}"><div class="tag">${u[1]}</div><img src="${IMG(u[2])}" alt="" width="640" height="427" loading="lazy" decoding="async"></div>`).join('');
  const photos=[...ph.children];
  const jc=$('.jcard',root),rz=$('.rz',jc),cb=makeCard(CARDS[3],false);rz.appendChild(cb);
  const ov=$('.jover',root),stars=new Starfield($('#jStars')),sp=new Spring(120,30,.5);
  scenes.push({el:root,stage,update(dt,t,r){
    const v=sp.step(pin(r,stage),dt);stars.draw(REDUCED?0:dt);
    const u=mix(-.6,n-.4,clamp01(v/.82)),fin=clamp01((v-.825)/.075);
    lines.forEach((l,k)=>op(l,.32+.68*clamp01(1-Math.abs(u-k)*1.6)));
    op(list,1-clamp01(fin/.15));
    const X0=PHONE?6:10,X1=PHONE?30:40;
    photos.forEach((p,k)=>{const q=u-k,side=k%2===0?-1:1,e=clamp01((q+.7)/1.9),o=clamp01((q+.7)/.35)*(1-clamp01((q-.75)/.45));
      op(p,o);if(o<=0)return;
      p.style.setProperty('--photo-x',`${(50+side*mix(X0,X1,e)).toFixed(2)}%`);
      p.style.setProperty('--photo-y',`${(50+mix(-6,8,e)).toFixed(2)}%`);
      p.style.setProperty('--photo-scale',mix(.35,1.45,e).toFixed(3))});
    const g=ease(clamp01(fin/.3)),sc=mix(.7,1.25,clamp01((u+.6)/n))*mix(1,9,g),bob=REDUCED?0:Math.sin(t*.9)*6;
    tf(jc,`translateX(-50%) translateY(calc(-50% + ${mix(14,4,clamp01((u+.6)/n)).toFixed(2)}cqh + ${bob.toFixed(1)}px)) scale(${sc.toFixed(3)})`);
    tf(rz,`rotateZ(${REDUCED?0:(Math.sin(t*.5)*2).toFixed(2)}deg)`);
    tf(cb,`rotateX(${((58+(REDUCED?0:Math.sin(t*.7)*3))*(1-g)).toFixed(2)}deg)`);
    op(ov,clamp01((fin-.22)/.06));
    const sy=fin<.35?1:fin<.6?mix(1,.018,ease(clamp01((fin-.35)/.25))):mix(.018,1,ease(clamp01((fin-.68)/.32)));
    tf(ov,`scaleY(${sy.toFixed(4)})`);
    let col;if(fin<.55)col='#FF6F00';else if(fin<.66){const m=(fin-.55)/.11;col=`rgb(255,${Math.round(mix(111,242,m))},${Math.round(mix(0,242,m))})`}else col='#F2F2F2';
    if(ov._c!==col){ov._c=col;ov.style.backgroundColor=col}}});
}

/* ---- 06 team stories ribbon ---- */
{
  const root=$('#ribbon'),stage=$('.stage',root),layer=$('.rb-layer',root),w1=$('.rb-w1',root),w2=$('.rb-w2',root);
  const S=[["Finance · Dubai","Cm8bduWyEIUHvPiLYn2z6tbHYc"],["Sales · Riyadh","YlhxGoVAdBjZDC1T0XYFd1u6IE0"],["Marketing · London","Lj3TA6LJa7AZliFiupDuqy60TE"],["Operations · Berlin","OhPUi9uAiHmEUQSlfpnOzV9sp8"],["Travel desk · Paris","6uZs1A7gFhl7QTndl3wD4G1JVs"],["Procurement · Dubai","wmsXkeGLYSAypNb3eQRNP2aSg0"],["Engineering · London","qNa7NiZMDDFo3ynAP1psjKkOBuk"],["Field team · Riyadh","iMBroqIKhssil3jtEqmL5JMRXiI"],["Events · Paris","L2kuUa0DcuhCU13gMkg8IjCT0w"],["Support · Berlin","Uc2MyfIUdYtaGwzmXK0DCJcZrF8"]];
  layer.innerHTML=S.map(([nm,id])=>`<div class="panel"><video data-src="https://framerusercontent.com/assets/${id}.mp4" muted loop playsinline preload="none"></video><div class="sh"></div><div class="nm">${nm}</div></div>`).join('');
  const panels=[...layer.children].map(p=>({p,v:$('video',p),on:false}));
  const R_GAP=.24,R_END=2*Math.PI;
  const snake=u=>({x:-75*Math.cos(u),y:17*Math.cos(1.5*u)+7*Math.sin(2.7*u),z:-140+230*Math.sin(1.3*u+.6)});
  const at=u=>{const uc=Math.min(R_END,Math.max(0,u)),a=snake(uc),ex=Math.abs(u-uc),x=a.x+ex*90*Math.sign(a.x),b=snake(uc+.01);
    const tz=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI,rz=Math.abs(tz)>90?tz-Math.sign(tz)*180:tz;
    return{x,y:a.y,z:a.z,rz:rz*.7,ry:38*Math.sin(.9*u),rx:14+16*Math.cos(1.1*u)}};
  let near=false;
  new IntersectionObserver(es=>es.forEach(e=>{near=e.isIntersecting;if(!near)panels.forEach(o=>{o.on=false;if(o.v.getAttribute('src')){o.v.pause();o.v.removeAttribute('src');o.v.load()}})}),{rootMargin:'50% 0px'}).observe(root);
  const sp=new Spring(70,22,.8);
  scenes.push({el:root,stage,update(dt,t,r,vis){
    const p=sp.step(pin(r,stage),dt);
    tf(w1,`translate3d(${mix(-30,30,p).toFixed(2)}cqw,0,0)`);tf(w2,`translate3d(${mix(30,-30,p).toFixed(2)}cqw,0,0)`);
    const head=mix(.55,R_END+S.length*R_GAP+.4,p),yk=PHONE?2.4:1;
    panels.forEach((o,k)=>{const a=at(head-k*R_GAP);
      tf(o.p,`translate(-50%,-50%) translate3d(${a.x.toFixed(2)}cqw,${(a.y*yk).toFixed(2)}cqw,${a.z.toFixed(1)}px) rotateZ(${a.rz.toFixed(1)}deg) rotateY(${a.ry.toFixed(1)}deg) rotateX(${a.rx.toFixed(1)}deg)`);
      const want=vis&&near&&Math.abs(a.x)<62;
      if(want!==o.on){o.on=want;if(want){if(!o.v.getAttribute('src'))o.v.src=o.v.dataset.src;o.v.play().catch(()=>{})}else o.v.pause()}})}});
}

/* ---- 08 get started: cards fly in from the edges and stack into the phone wallet ---- */
{
  const root=$('#assemble'),stage=$('.stage',root),cta=$('.acta',root),wl=$('.wl',root),win=$('.wl-in',root),stackEl=$('.wl-stack',root),empty=$('.wl-empty',root),
        cnt=$('.wl-count',root),tot=$('.wl-total b',root),fly=$('.wfly',root);
  /* same status bar, header and tab bar as the hero phone */
  {const sp=$('.st-phone');if(sp){const sb=$('.ph-sb',sp),hd=$('.ph-hd',sp);if(hd)win.prepend(hd.cloneNode(true));if(sb)win.prepend(sb.cloneNode(true));
    $$('.ph-tab,.ph-home',sp).forEach(n=>$('.ph',wl).appendChild(n.cloneNode(true)))}
    const tabs=$$('.ph-tab span',wl);tabs.forEach((t,i)=>t.classList.toggle('on',i===1))}
  const ORDER=[3,1,2,4,0],AMT=[48250,12345,100000,326512,271523];
  const FROM=[{x:-.62,y:-.62,rx:50,ry:30,rz:-35,s:1.5},{x:.72,y:-.15,rx:20,ry:-50,rz:28,s:1.35},{x:-.25,y:.78,rx:-45,ry:20,rz:-22,s:1.45},{x:.3,y:-.82,rx:55,ry:-20,rz:18,s:1.4},{x:-.74,y:.25,rx:-25,ry:45,rz:-30,s:1.35}];
  const items=ORDER.map((ci,k)=>{const el=document.createElement('div');el.className='wcard';el.appendChild(makeCard(CARDS[ci],false));
    const fl=document.createElement('div');fl.className='wfl';el.appendChild(fl);fly.appendChild(el);return{el,fl,k,ci,from:FROM[k]}});
  const fmt=n=>'AED '+Math.round(n).toLocaleString('en-US')+'.00';
  let cw=0,chh=0,strip=0;
  const size=()=>{const w=stackEl.clientWidth;if(!w)return;cw=w;chh=w*54/85.6;strip=chh*.27;stackEl.style.height=(chh+strip*4).toFixed(1)+'px';
    items.forEach(it=>{const st=it.el.style;st.width=cw.toFixed(1)+'px';st.height=chh.toFixed(1)+'px';st.margin=`${(-chh/2).toFixed(1)}px 0 0 ${(-cw/2).toFixed(1)}px`})};
  new ResizeObserver(size).observe(stackEl);size();
  const sp=new Spring(60,18,1);const aStars=new Starfield($('#aStars'),'wy');
  scenes.push({el:root,stage,always:true,update(dt,t,r,vis){
    const H=stage.clientHeight,W=stage.clientWidth,v=sp.step(clamp01(-r.top/Math.max(1,r.height-H)),dt);
    if(!vis)return;
    aStars.draw(REDUCED?0:dt);if(!cw)size();
    const co=clamp01((v-.84)/.12);
    /* desktop: as the headline arrives the phone eases up and slightly back so both fit */
    if(!PHONE){const ph=wl.offsetHeight,at=cta.offsetTop,top0=(H-ph)/2,room=at-28,fs=Math.min(1,Math.max(.6,(room-Math.max(24,top0*.35))/ph)),ty=Math.max(24,top0*.35)-top0,q=easeOut(co);
      tf(wl,`translate(-50%,-50%) translate3d(0,${(ty*q).toFixed(1)}px,0) scale(${(1-(1-fs)*q).toFixed(4)})`)}
    const sr=stage.getBoundingClientRect(),kr=stackEl.getBoundingClientRect(),ks=kr.width/cw,bx=kr.left+kr.width/2-sr.left-W/2,by=kr.top+chh*ks/2-sr.top-H/2;
    let total=0,landed=0;
    for(const it of items){const{k,from}=it,a=.04+k*.15,e=clamp01((v-a)/.17),ep=easeOut(e),er=1-Math.pow(1-e,4);
      const tx=bx,ty=by+k*strip*ks,x=mix(from.x*W,tx,ep),y=mix(from.y*H,ty,ep)-Math.sin(Math.PI*e)*H*.08;
      const rx=from.rx*(1-er),ry=from.ry*(1-er),rz=from.rz*(1-er),s=mix(from.s,ks,ep);
      tf(it.el,`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${s.toFixed(4)})`);
      op(it.el,e>0?1:0);const zi=e>0&&e<1?String(100+k):String(10+k);if(it.el._z!==zi){it.el._z=zi;it.el.style.zIndex=zi}
      const fl=clamp01((v-(a+.17))/.05);op(it.fl,REDUCED?0:Math.sin(Math.PI*fl)*.9);
      const got=clamp01((e-.8)/.2);total+=AMT[it.ci]*got;if(e>=.98)landed++}
    op(empty,1-clamp01((v-.15)/.04));
    const ts=fmt(total);if(tot._v!==ts){tot._v=ts;tot.textContent=ts}
    const cs=landed+(landed===1?' card':' cards');if(cnt._v!==cs){cnt._v=cs;cnt.textContent=cs}
    op(cta,co);tf(cta,`translateY(${((1-co)*30).toFixed(1)}px)`);cta.style.pointerEvents=co>.5?'auto':'none'}});
}


/* ================= pricing pixel cards (React Bits PixelCard, our palette) ================= */
{
  const SET={colors:['#FFE7D9','#FFA766','#FF6F00'],glow:[255,111,0],gap:6,pixel:2,speed:35,reveal:600,spotlight:.5,glowAmt:.5,opacity:.35,fade:.7};
  const APPEAR=.26,EXIT=.22,cl=(v,a,b)=>Math.min(Math.max(v,a),b),sst=(e0,e1,v)=>{const t=cl((v-e0)/(e1-e0),0,1);return t*t*(3-2*t)};
  const back=t=>{const c=1.9,u=t-1;return 1+(c+1)*u*u*u+c*u*u};
  $$('.plan').forEach((card,ci)=>{
    const cv=document.createElement('canvas');cv.className='px';cv.setAttribute('aria-hidden','true');card.prepend(cv);
    const ctx=cv.getContext('2d');if(!ctx)return;
    const S={raf:0,last:0,time:0,vis:false,w:0,h:0,r:1,key:'',n:0,x:null,y:null,tint:null,size:null,phase:null,rate:null,jit:null,pres:new Float32Array(0),delay:null,mask:null,maskKey:'',active:false,changed:0,ox:0,oy:0,far:1,px:0,py:0,sx:0,sy:0,svx:0,svy:0,sp:0,hover:false,pulses:[],dt:1/60,release:-1,intro:-1};
    const build=()=>{const rc=card.getBoundingClientRect(),w=Math.max(1,Math.round(rc.width)),h=Math.max(1,Math.round(rc.height)),r=Math.min(devicePixelRatio||1,2),key=w+'|'+h+'|'+r;
      if(key===S.key)return;S.key=key;S.w=w;S.h=h;S.r=r;cv.width=Math.round(w*r);cv.height=Math.round(h*r);
      const cols=Math.floor((w-1)/SET.gap)+1,rows=Math.floor((h-1)/SET.gap)+1,offx=(w-(cols-1)*SET.gap)/2,offy=(h-(rows-1)*SET.gap)/2,n=cols*rows,prev=S.pres;S.n=n;
      S.x=new Float32Array(n);S.y=new Float32Array(n);S.tint=new Uint8Array(n);S.size=new Float32Array(n);S.phase=new Float32Array(n);S.rate=new Float32Array(n);S.jit=new Float32Array(n);S.pres=new Float32Array(n);S.delay=new Float32Array(n);
      let i=0;for(let c=0;c<cols;c++)for(let ro=0;ro<rows;ro++){S.x[i]=offx+c*SET.gap;S.y[i]=offy+ro*SET.gap;S.tint[i]=Math.random()*SET.colors.length|0;S.size[i]=SET.pixel*(.25+Math.random()*.75);S.phase[i]=Math.random()*6.2832;S.rate[i]=.55+Math.random()*.9;S.jit[i]=Math.random();if(prev.length)S.pres[i]=prev[Math.min(i,prev.length-1)];i++}
      sched()};
    const sched=()=>{const span=SET.reveal/1000;let far=1;for(let i=0;i<S.n;i++)far=Math.max(far,Math.hypot(S.x[i]-S.ox,S.y[i]-S.oy));S.far=far;
      for(let i=0;i<S.n;i++){const d=Math.hypot(S.x[i]-S.ox,S.y[i]-S.oy)/far;S.delay[i]=S.active?d*span*.82+S.jit[i]*span*.18:(1-d)*span*.45+S.jit[i]*span*.1}};
    const setActive=(v)=>{if(S.active===v)return;S.active=v;S.changed=S.time;if(v){S.ox=S.w/2;S.oy=S.h/2}sched();card.toggleAttribute('data-active',v);wake()};
    const draw=()=>{const{w,h,r}=S;ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);
      const mk=S.n+'|'+w+'|'+h;if(S.maskKey!==mk){S.maskKey=mk;S.mask=new Float32Array(S.n);const near=Math.min(w,h)*.05,far=Math.min(w,h)*.42;
        for(let i=0;i<S.n;i++){const e=Math.min(S.x[i],w-S.x[i],S.y[i],h-S.y[i]),t=cl((e-near)/(far-near),0,1);S.mask[i]=1-SET.fade*t*t*t*(t*(t*6-15)+10)}}
      let sum=0;const el=S.time-S.changed,up=S.dt/APPEAR,dn=S.dt/EXIT;
      for(let i=0;i<S.n;i++){const cur=S.pres[i],ready=el>=S.delay[i]||REDUCED,tg=S.active?(ready?1:0):ready?0:cur;
        if(REDUCED)S.pres[i]=tg;else if(tg>cur)S.pres[i]=Math.min(1,cur+up);else if(tg<cur)S.pres[i]=Math.max(0,cur-dn);sum+=S.pres[i]}
      const avg=S.n?sum/S.n:0;
      if(avg>.001){const[gr,gg,gb]=SET.glow,cx=S.sp>.01?S.sx:S.ox,cy=S.sp>.01?S.sy:S.oy,reach=Math.max(w,h)*.85,g=ctx.createRadialGradient(cx,cy,0,cx,cy,reach),st=SET.glowAmt*SET.opacity*.32*Math.min(1,avg*1.4);
        g.addColorStop(0,`rgba(${gr},${gg},${gb},${st})`);g.addColorStop(.45,`rgba(${gr},${gg},${gb},${st*.35})`);g.addColorStop(1,`rgba(${gr},${gg},${gb},0)`);ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
      const sR=Math.min(w,h)*.38+30,sS=SET.spotlight*S.sp,P=S.pulses,tw=REDUCED?0:1,fq=SET.speed/35*1.35;
      for(let c=0;c<SET.colors.length;c++){ctx.fillStyle=SET.colors[c];
        for(let i=0;i<S.n;i++){if(S.tint[i]!==c)continue;const pr=S.pres[i];if(pr<=.002)continue;const x=S.x[i],y=S.y[i];let sz=S.size[i],a=.5+pr*.38;
          if(tw){const wv=Math.sin(S.phase[i]+S.time*fq*S.rate[i]);sz*=.62+.38*wv;a+=.12*wv+(S.jit[i]>.92?.35*Math.max(0,wv):0)}
          sz*=back(pr);const fl=pr<1&&S.active?Math.sin(pr*Math.PI):0;sz*=1+fl*.9;a+=fl*.6;
          if(sS>.001){const nr=sst(sR,0,Math.hypot(x-S.sx,y-S.sy));sz*=1+sS*nr*nr*2.4;a+=sS*nr*.45}
          a=Math.min(1,a)*S.mask[i]*SET.opacity;if(a<=.004)continue;
          for(let q=0;q<P.length;q++){const b=(Math.hypot(x-P[q].x,y-P[q].y)-P[q].r)/26,wv=Math.exp(-b*b)*P[q].p;sz*=1+wv*1.4;a=Math.min(1,a+wv*.5)}
          if(sz<=.05)continue;ctx.globalAlpha=a;ctx.fillRect(x-sz*.5,y-sz*.5,sz,sz)}}
      ctx.globalAlpha=1;return sum};
    const frame=now=>{S.raf=0;const dt=S.last?Math.min(.05,(now-S.last)/1000):1/60;S.last=now;S.dt=dt;S.time+=dt;build();
      if(S.intro>=0&&S.time>=S.intro){S.intro=-1;if(!S.active){setActive(true);S.release=S.time+SET.reveal/1000+.7}}
      if(S.release>=0&&S.time>=S.release&&!S.hover){S.release=-1;setActive(false)}
      const want=S.hover&&!REDUCED?1:0;S.sp+=(want-S.sp)*(1-Math.exp(-(want?6:3)*dt));
      const k=120,dmp=2*Math.sqrt(k)*.9;S.svx+=(k*(S.px-S.sx)-dmp*S.svx)*dt;S.svy+=(k*(S.py-S.sy)-dmp*S.svy)*dt;S.sx+=S.svx*dt;S.sy+=S.svy*dt;
      const ps=S.far/Math.max(.35,SET.reveal/1000*.9);S.pulses=S.pulses.filter(q=>{q.r+=ps*dt;q.p=Math.max(0,1-q.r/(S.far+40));return q.p>0});
      const pres=draw();
      if((S.active||S.intro>=0||pres>0||S.pulses.length||S.sp>.002||Math.abs(S.svx)+Math.abs(S.svy)>.5)&&S.vis)S.raf=requestAnimationFrame(frame);else S.last=0};
    const wake=()=>{if(!S.raf&&S.vis)S.raf=requestAnimationFrame(frame)};
    const loc=e=>{const rc=card.getBoundingClientRect();return[e.clientX-rc.left,e.clientY-rc.top]};
    card.addEventListener('pointerenter',e=>{const[x,y]=loc(e);S.hover=e.pointerType!=='touch';S.px=x;S.py=y;if(S.sp<.01){S.sx=x;S.sy=y;S.svx=S.svy=0}S.release=-1;S.intro=-1;setActive(true);wake()});
    card.addEventListener('pointermove',e=>{const[x,y]=loc(e);S.px=x;S.py=y;wake()});
    card.addEventListener('pointerleave',e=>{S.hover=false;if(e.pointerType==='touch')S.release=S.time+1.2;else setActive(false);wake()});
    card.addEventListener('pointerdown',e=>{const[x,y]=loc(e);if(!S.active)setActive(true);if(!REDUCED&&S.active)S.pulses.push({x,y,r:0,p:1});wake()});
    card.addEventListener('focusin',e=>{if(!card.contains(e.relatedTarget))setActive(true)});
    card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)&&!S.hover)setActive(false)});
    new ResizeObserver(()=>{build();wake()}).observe(card);
    let introDone=false;
    new IntersectionObserver(es=>{S.vis=es.some(e=>e.isIntersecting);if(S.vis&&!introDone&&!REDUCED){introDone=true;build();S.intro=S.time+ci*.14}if(S.vis)wake()},{threshold:.25}).observe(card);
    build();S.px=S.sx=S.ox=S.w/2;S.py=S.sy=S.oy=S.h/2;
  });
}

/* ================= floating pill nav ================= */
const ticks=[];
{
  const nav=$('#pn'),list=$('.pn-list',nav),menu=$('.pn-menu',nav),dot=$('.pn-dot',nav),bar=$('.pn-bar',nav),logo=$('.pn-logo',nav),mark=$('.pn-mark',nav),tog=$('.pn-toggle',nav),cta=$('.pn-cta',nav);
  const ITEMS=[['Platform','#platform'],['How it works','#how'],['Security','#security'],['Pricing','#pricing'],['FAQ','#faq']];
  list.innerHTML=ITEMS.map(([l,h])=>`<li class="pn-slot"><a class="pn-item" href="${h}"><span class="pn-fill" aria-hidden="true"></span><span class="pn-face">${l}</span><span class="pn-alt" aria-hidden="true">${l}</span></a></li>`).join('');
  menu.innerHTML=ITEMS.map(([l,h])=>`<li><a class="pn-row" href="${h}" tabindex="-1">${l}</a></li>`).join('')+`<li class="go"><a class="pn-row pn-go" href="#start" data-connect="Get started" tabindex="-1">Get started</a></li>`;
  const slots=$$('.pn-slot',nav),links=$$('.pn-item',nav),rows=$$('.pn-row',nav),secs=ITEMS.map(([,h])=>$(h));
  const plat=$('#platform'),topwrap=$('#topwrap');let shown=false,active=-1,hover=-1,rects=[];
  const measure=()=>{rects=slots.map(sl=>{const w=sl.offsetWidth,h=sl.offsetHeight;sl.style.setProperty('--fill',Math.ceil(2*Math.sqrt((w/2)**2+h*h))+2+'px');return{l:sl.offsetLeft,w}})};
  new ResizeObserver(measure).observe(list);document.fonts&&document.fonts.ready.then(measure);
  const lit=()=>{slots.forEach((sl,i)=>sl.toggleAttribute('data-hover',i===hover));nav.toggleAttribute('data-dot-lit',hover>=0&&hover===active)};
  slots.forEach((sl,i)=>{sl.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;hover=i;lit()});
    sl.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){hover=i;lit()}});sl.addEventListener('focusout',()=>{hover=-1;lit()})});
  $('.pn-track',nav).addEventListener('pointerleave',()=>{hover=-1;lit()});
  /* logo spins on hover */
  logo.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||REDUCED||mark.getAnimations().length)return;mark.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:900,easing:'cubic-bezier(.65,0,.25,1)'})});
  /* intro each time the nav arrives */
  const intro=()=>{if(REDUCED)return;
    const pop=(el,d)=>el.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:700,delay:d,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'backwards'});
    pop(logo,120);
    if(getComputedStyle(bar).display!=='none'){const w=bar.offsetWidth,h=bar.offsetHeight;
      bar.animate([{clipPath:`inset(0 ${Math.max(0,w-h)}px 0 0 round ${h/2}px)`},{clipPath:`inset(0 0 0 0 round ${h/2}px)`}],{duration:760,delay:210,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
      slots.forEach((sl,i)=>sl.animate([{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],{duration:560,delay:320+i*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}))}
    else pop(tog,240);
    pop(cta,380)};
  /* phone menu */
  const setOpen=o=>{nav.toggleAttribute('data-open',o);tog.setAttribute('aria-expanded',o);tog.setAttribute('aria-label',o?'Close menu':'Open menu');
    rows.forEach((r,i)=>{r.tabIndex=o?0:-1;r.parentElement.style.transitionDelay=o?(90+i*40)+'ms':'0ms'})};
  tog.addEventListener('click',()=>setOpen(!nav.hasAttribute('data-open')));
  rows.forEach(r=>r.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('pointerdown',e=>{if(nav.hasAttribute('data-open')&&!nav.contains(e.target))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.hasAttribute('data-open')){setOpen(false);tog.focus()}});
  /* sliding active dot */
  let dx=0,dv=0,da=0;
  ticks.push(dt=>{
    const want=PHONE||scrollY>80;
    if(want!==shown){shown=want;nav.classList.toggle('on',want);topwrap.classList.toggle('gone',want&&!PHONE);if(want){measure();intro()}else setOpen(false)}
    if(!shown)return;
    let a=-1;secs.forEach((el,i)=>{if(el.getBoundingClientRect().top<=VH*.45)a=i});
    if(a!==active){active=a;links.forEach((l,i)=>l.toggleAttribute('aria-current',i===a));rows.forEach((r,i)=>r.toggleAttribute('aria-current',i===a));lit()}
    const t=rects[active];
    if(t){const c=t.l+t.w/2;if(da<.02){dx=c;dv=0}
      if(REDUCED){dx=c;dv=0}else{const k=360,n=Math.ceil(dt*240),h=dt/n;for(let i=0;i<n;i++){dv+=(-k*(dx-c)-2*.85*Math.sqrt(k)*dv)*h;dx+=dv*h}}
      da+=(1-da)*(1-Math.exp(-dt/.1))}else da+=(0-da)*(1-Math.exp(-dt/.1));
    tf(dot,`translate3d(${dx.toFixed(2)}px,0,0) scaleX(${(1+Math.min(Math.abs(dv)/700,2.2)).toFixed(3)})`);op(dot,da)});
}

/* ================= specular "Get started" (edge light follows the pointer) ================= */
/* top navigation: a copy of the bottom pill's logo, item bar and CTA */
{
  const tn=$('.tn'),pn=$('#pn');
  if(tn&&pn){const logo=$('.pn-logo',pn).cloneNode(true),bar=$('.pn-bar',pn).cloneNode(true),cta=$('.pn-cta',pn).cloneNode(true);
    $$('[tabindex]',bar).forEach(a=>a.removeAttribute('tabindex'));
    tn.append(logo,bar,cta);
    $$('.pn-slot',bar).forEach(sl=>{sl.removeAttribute('data-hover');const it=$('.pn-item',sl);sl.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;it.style.setProperty('--fill',(Math.hypot(it.offsetWidth,it.offsetHeight)*2.2).toFixed(0)+'px');sl.setAttribute('data-hover','')});sl.addEventListener('pointerleave',()=>sl.removeAttribute('data-hover'))})}
}
$$('.pn-cta,.btn-spec').forEach(btn=>{
  const canvas=$('canvas',btn),PAD=24;
  const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});
  const VS=`#version 300 es
in vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.0,1.0);}`;
  const FS=`#version 300 es
precision highp float;uniform vec2 uCenter;uniform vec2 uHalf;uniform float uRadius;uniform float uPx;uniform float uSpot;uniform vec2 uEntry;uniform vec3 uLineColor;uniform vec3 uBaseColor;uniform float uIntensity;uniform vec2 uWindow;uniform float uThickness;uniform float uGlow;out vec4 outColor;
float roundedBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;}
float loopPosition(vec2 p,vec2 b,float r){vec2 inner=b-r;float arc=1.5707963*r;float quarter=inner.x+inner.y+arc;vec2 a=abs(p);vec2 q=a-inner;
float s=q.x>0.0&&q.y>0.0?inner.y+atan(q.y,q.x)*r:(q.x>q.y?min(a.y,inner.y):inner.y+arc+inner.x-min(a.x,inner.x));
if(p.x<0.0)s=p.y>=0.0?2.0*quarter-s:2.0*quarter+s;else if(p.y<0.0)s=4.0*quarter-s;return s/max(4.0*quarter,0.0001);}
float lobe(float position,float center){float gap=abs(fract(position-center+0.5)-0.5);return 1.0-smoothstep(uWindow.x,uWindow.x+uWindow.y,gap);}
void main(){vec2 p=gl_FragCoord.xy-uCenter;float d=roundedBox(p,uHalf,uRadius);float position=loopPosition(p,uHalf,uRadius);
float key=lobe(position,uSpot);float back=lobe(position,uSpot+0.5);float streak=key+back*0.45;
float width=max(uThickness*uPx*mix(1.0,max(key,back),0.6),0.35);
float band=smoothstep(-width-0.6,-width+0.6,d)*(1.0-smoothstep(-0.6,0.6,d));
float hair=smoothstep(-uPx-0.6,-uPx+0.6,d)*(1.0-smoothstep(-0.6,0.6,d));
float inside=1.0-smoothstep(-0.6,0.6,d);vec2 pool=(p-uEntry)/(uHalf.y*vec2(1.6,1.1));
float glow=streak*0.2*exp(-abs(d+width*0.5)/(5.0*uPx))+inside*0.08*exp(-dot(pool,pool));
float light=clamp((band*streak+glow*uGlow)*uIntensity,0.0,1.0);vec4 base=vec4(uBaseColor,1.0)*hair*0.6;
outColor=vec4(uLineColor,1.0)*light+base*(1.0-light);}`;
  const compile=(t,src)=>{const sh=gl.createShader(t);gl.shaderSource(sh,src);gl.compileShader(sh);return gl.getShaderParameter(sh,gl.COMPILE_STATUS)?sh:null};
  let prog=null;
  if(gl){const v=compile(gl.VERTEX_SHADER,VS),f=compile(gl.FRAGMENT_SHADER,FS);if(v&&f){prog=gl.createProgram();gl.attachShader(prog,v);gl.attachShader(prog,f);gl.bindAttribLocation(prog,0,'aPosition');gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))prog=null}}
  if(!prog){btn.classList.add('nogl');canvas.remove()}
  else{
    const U={};['uCenter','uHalf','uRadius','uPx','uSpot','uEntry','uLineColor','uBaseColor','uIntensity','uWindow','uThickness','uGlow'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
    const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
    const S={radius:999,line:[1,.69,.42],base:[1,.44,0],intensity:1,idle:.35,shine:10,fade:34,thick:1.2,glow:1,prox:250};
    const view={w:1,h:1,r:1},ptr={x:0,y:0,k:false},st={spot:0,level:0,press:0,ready:false};let raf=0,last=0,vis=false;
    const wrap=x=>x-Math.floor(x),cl=(v,a,b)=>Math.min(b,Math.max(a,v));
    const loopPos=(x,y,hx,hy,r)=>{const ix=hx-r,iy=hy-r,arc=Math.PI/2*r,q4=ix+iy+arc,ax=Math.abs(x),ay=Math.abs(y),qx=ax-ix,qy=ay-iy;let s;
      if(qx>0&&qy>0)s=iy+Math.atan2(qy,qx)*r;else if(qx>qy)s=Math.min(ay,iy);else s=iy+arc+ix-Math.min(ax,ix);
      if(x<0)s=y>=0?2*q4-s:2*q4+s;else if(y<0)s=4*q4-s;return wrap(s/Math.max(4*q4,1e-4))};
    const rim=(pos,hx,hy,r)=>{const ix=hx-r,iy=hy-r,arc=Math.PI/2*r,q4=ix+iy+arc;let s=wrap(pos)*4*q4,sx=1,sy=1;
      if(s>3*q4){s=4*q4-s;sy=-1}else if(s>2*q4){s-=2*q4;sx=-1;sy=-1}else if(s>q4){s=2*q4-s;sx=-1}
      let x=ix-(s-iy-arc),y=hy;if(s<=iy){x=hx;y=s}else if(s<=iy+arc){const a=(s-iy)/Math.max(r,1e-4);x=ix+Math.cos(a)*r;y=iy+Math.sin(a)*r}return[x*sx,y*sy]};
    const cr=()=>Math.min(S.radius,view.w/2,view.h/2);
    const rest=()=>{const r=cr(),i=r*(1-Math.SQRT1_2);return loopPos(i-view.w/2,view.h/2-i,view.w/2,view.h/2,r)};
    const aim=()=>{if(!ptr.k)return null;const rc=btn.getBoundingClientRect(),sc=rc.width/view.w||1,hx=view.w/2,hy=view.h/2;
      const x=(ptr.x-rc.left-rc.width/2)/sc,y=(rc.top+rc.height/2-ptr.y)/sc,dist=Math.hypot(Math.max(Math.abs(x)-hx,0),Math.max(Math.abs(y)-hy,0));
      const t=cl(1-dist/S.prox,0,1),near=t*t*(3-2*t),nearest=loopPos(x,y,hx,hy,cr());if(dist>0)return{spot:nearest,near};
      const depth=cl(Math.min(hx-Math.abs(x),hy-Math.abs(y))/(hy*.8),0,1),sway=rest()-(x/hx)*.06-(y/hy)*.02,off=sway-nearest-Math.round(sway-nearest);
      return{spot:wrap(nearest+off*depth*depth*(3-2*depth)),near}};
    const draw=()=>{const{w,h}=view,sx=canvas.width/(w+PAD*2),sy=canvas.height/(h+PAD*2),r=cr();
      gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(prog);
      gl.uniform2f(U.uCenter,(PAD+w/2)*sx,(PAD+h/2)*sy);gl.uniform2f(U.uHalf,w/2*sx,h/2*sy);gl.uniform1f(U.uRadius,r*sx);gl.uniform1f(U.uPx,view.r);
      const[rx,ry]=rim(st.spot,w/2,h/2,r),hyp=Math.max(Math.hypot(rx,ry),1e-4),pull=1-Math.min(.35*(h/2),hyp)/hyp;
      gl.uniform1f(U.uSpot,st.spot);gl.uniform2f(U.uEntry,rx*pull*sx,ry*pull*sy);gl.uniform3fv(U.uLineColor,S.line);gl.uniform3fv(U.uBaseColor,S.base);
      gl.uniform1f(U.uIntensity,S.intensity*(st.level+st.press*.8));gl.uniform2f(U.uWindow,S.shine/360+st.press*.06,S.fade/360+1e-4);
      gl.uniform1f(U.uThickness,S.thick);gl.uniform1f(U.uGlow,S.glow);gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindVertexArray(null)};
    const frame=now=>{raf=0;if(!vis)return;const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;const tg=aim();
      if(!st.ready){st.spot=rest();st.level=S.idle;st.ready=true}
      let diff=(tg&&tg.near>0?tg.spot:rest())-st.spot;diff-=Math.round(diff);st.spot=wrap(st.spot+(REDUCED?diff:diff*(1-Math.exp(-dt*8))));
      const lv=S.idle+(1-S.idle)*(tg?tg.near:0);st.level+=(lv-st.level)*(1-Math.exp(-dt*7));st.press*=Math.exp(-dt*5);draw();
      if(Math.abs(diff)>2e-4||Math.abs(lv-st.level)>.001||st.press>.002)raf=requestAnimationFrame(frame);else last=0};
    const wake=()=>{if(!raf&&vis)raf=requestAnimationFrame(frame)};
    const size=()=>{view.w=Math.max(1,btn.offsetWidth);view.h=Math.max(1,btn.offsetHeight);view.r=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.round((view.w+PAD*2)*view.r);canvas.height=Math.round((view.h+PAD*2)*view.r);if(st.ready)draw();wake()};
    new ResizeObserver(size).observe(btn);
    new IntersectionObserver(es=>{vis=es.some(e=>e.isIntersecting)&&$('#pn').classList.contains('on')||es.some(e=>e.isIntersecting);if(vis){last=0;wake()}}).observe(btn);
    addEventListener('pointermove',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.k=true;wake()},{passive:true});
    addEventListener('pointerup',e=>{if(e.pointerType!=='mouse'){ptr.k=false;wake()}},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>{ptr.k=false;wake()});
    btn.addEventListener('pointerdown',e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.k=true;st.press=1;wake()});
    if(btn.closest('#pn'))$('#pn').addEventListener('transitionend',()=>{vis=$('#pn').classList.contains('on');if(vis){last=0;wake()}});
    size();
  }
});

/* ================= smooth arrow cursor (spring motion, rotates toward movement) ================= */
{
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  if(fine.matches&&!REDUCED){
    const el=$('#cur'),svg=$('svg',el);document.documentElement.classList.add('has-cur');
    let tx=-100,ty=-100,x=-100,y=-100,vx=0,vy=0,ang=0,seen=false;const K=500,D=40;
    addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;if(!seen){x=tx;y=ty;seen=true;el.classList.add('on')}
      el.classList.toggle('hot',!!e.target.closest('a,button,summary,label,input,textarea,[role=switch],.plan'))},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>el.classList.remove('on'));
    document.documentElement.addEventListener('pointerenter',()=>{if(seen)el.classList.add('on')});
    ticks.push(dt=>{if(!seen)return;
      const n=Math.max(1,Math.ceil(dt*240)),h=dt/n;for(let i=0;i<n;i++){vx+=(K*(tx-x)-D*vx)*h;vy+=(K*(ty-y)-D*vy)*h;x+=vx*h;y+=vy*h}
      const sp=Math.hypot(vx,vy);let target=sp>60?Math.atan2(vy,vx)*180/Math.PI+135:0;
      let d=target-ang;d=((d+540)%360)-180;ang+=d*(1-Math.exp(-dt*(sp>60?14:6)));
      el.style.transform=`translate3d(${(x-3).toFixed(1)}px,${(y-3).toFixed(1)}px,0) rotate(${ang.toFixed(1)}deg)`});
    el.style.transformOrigin='3px 3px';
  } else $('#cur').remove();
}

/* ================= connect with us ================= */
{
  const cx=$('#cx'),d=$('.cx-d',cx),main=$('.cx-main',cx),form=$('form',cx),grab=$('.cx-grab',cx);let last=null;
  const consent=$('#cxConsent',form),consentError=$('#cxConsentError',form);
  const showConsentError=show=>{
    consentError.hidden=!show;
    if(show)consent.setAttribute('aria-invalid','true');
    else consent.removeAttribute('aria-invalid');
  };
  consent.addEventListener('change',()=>showConsentError(false));
  const focusables=()=>$$('button,input,textarea,a[href]',d).filter(e=>e.offsetParent!==null);
  const openCx=(topic)=>{last=document.activeElement;cx.classList.remove('done');
    if(topic){const r=$(`input[name=topic][value="${topic}"]`,cx);if(r)r.checked=true}
    main.scrollTop=0;cx.style.removeProperty('--drag');cx.classList.add('open');cx.setAttribute('aria-hidden','false');document.documentElement.classList.add('cx-lock');
    setTimeout(()=>{d.setAttribute('tabindex','-1');d.focus({preventScroll:true})},120)};
  const closeCx=()=>{cx.classList.remove('open');cx.setAttribute('aria-hidden','true');document.documentElement.classList.remove('cx-lock');
    $('#pn').removeAttribute('data-open');if(last&&last.focus)last.focus({preventScroll:true})};
  document.addEventListener('click',e=>{const t=e.target.closest('[data-connect]');if(t){e.preventDefault();openCx(t.dataset.connect)}});
  $$('[data-close]',cx).forEach(b=>b.addEventListener('click',closeCx));
  document.addEventListener('keydown',e=>{if(!cx.classList.contains('open'))return;
    if(e.key==='Escape'){closeCx();return}
    if(e.key==='Tab'){const f=focusables();if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
  form.addEventListener('submit',e=>{e.preventDefault();let ok=true;
    $$('label.fld',form).forEach(l=>{const i=$('input',l);if(!i)return;const bad=i.required&&(!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value.trim())));l.classList.toggle('err',bad);if(bad&&ok){i.focus();ok=false}});
    showConsentError(consent.validity.valueMissing);
    if(!ok)return;
    if(consent.validity.valueMissing){consent.focus();return}
    const nm=form.name.value.trim().split(/\s+/)[0];$('.okt',cx).textContent=`Thanks, ${nm}!`;cx.classList.add('done');form.reset();$('.cx-ok button',cx).focus()});
  $$('label.fld input',form).forEach(i=>i.addEventListener('input',()=>i.closest('.fld').classList.remove('err')));
  /* bottom sheet: drag down to close */
  let y0=null,dy=0;
  grab.addEventListener('pointerdown',e=>{if(!PHONE)return;y0=e.clientY;dy=0;cx.classList.add('dragging');grab.setPointerCapture(e.pointerId)});
  grab.addEventListener('pointermove',e=>{if(y0===null)return;dy=Math.max(0,e.clientY-y0);cx.style.setProperty('--drag',dy+'px')});
  const end=()=>{if(y0===null)return;y0=null;cx.classList.remove('dragging');if(dy>110)closeCx();else cx.style.setProperty('--drag','0px')};
  grab.addEventListener('pointerup',end);grab.addEventListener('pointercancel',end);
}

/* ================= testimonials (Framer "Testimonial Rotation": progress bars, line-by-line blur reveal) ================= */
{
  const AV=["data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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","data:image/jpeg;base64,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"];
  const T=[
    {q:'Before TheOrangeCard, our finance team chased receipts every month. Now every team has its own cards and limits, and we see each payment the moment it happens.',n:'Daniel Brooks',b:'Head of Finance, Northwind Logistics',img:AV[0]},
    {q:'We issued virtual cards to our whole sales team in an afternoon. Setting a limit for each person took minutes, not weeks of paperwork.',n:'Emma Lindqvist',b:'COO, Brightline Studio',img:AV[1]},
    {q:'Paying suppliers in AED, USD and EUR from one place has made month-end so much calmer for our team.',n:'Jonas Weber',b:'Finance Manager, Atlas Trading',img:AV[2]},
    {q:'Our travel desk finally runs one card program for every trip, and spend stays inside policy without anyone chasing it.',n:'Lukas Meyer',b:'Operations Lead, Fieldwork Events',img:AV[3]}];
  const DUR=6,LD=.55,ST=.075,OFF=18,BLUR=8,AD=.05,EZ='cubic-bezier(.22,1,.36,1)';
  const root=$('#tr'),bars=$('.tr-bars',root),q=$('.tr-q',root),av=$('.tr-av',root),nm=$('.tr-n',root),by=$('.tr-b',root);
  bars.setAttribute('role','tablist');
  bars.innerHTML=T.map((t,i)=>`<button type="button" role="tab" aria-label="Testimonial ${i+1} of ${T.length}: ${t.n}"><i></i></button>`).join('');
  const bt=$$('button',bars),fills=bt.map(b=>$('i',b));
  T.forEach(t=>{const im=new Image();im.src=t.img});
  let idx=0,el=0,busy=false,hover=false,focus=false,vis=false;
  const split=txt=>{q.innerHTML=txt.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');
    const ws=$$('.w',q),lines=[];let top=null;ws.forEach(w=>{const t=w.offsetTop;if(t!==top){lines.push([]);top=t}lines[lines.length-1].push(w.textContent)});
    q.innerHTML=lines.map(l=>`<span class="ln">${l.join(' ')}</span>`).join('');return $$('.ln',q)};
  const show=(i,animate)=>{idx=(i+T.length)%T.length;el=0;const t=T[idx];
    bt.forEach((b,k)=>{b.setAttribute('aria-selected',k===idx);fills[k].style.transform=`scaleX(${k<idx?1:0})`});
    const lines=split('“'+t.q+'”');av.src=t.img;av.alt='Portrait of '+t.n;nm.textContent=t.n;by.textContent=t.b;
    if(!animate||REDUCED)return;
    lines.forEach((l,k)=>l.animate([{opacity:0,transform:`translateY(${OFF}px)`,filter:`blur(${BLUR}px)`},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:LD*1000,delay:k*ST*1000,easing:EZ,fill:'backwards'}));
    const d=(lines.length*ST+AD)*1000;
    av.animate([{opacity:0,transform:'scale(.82)'},{opacity:1,transform:'none'}],{duration:LD*1000,delay:d,easing:EZ,fill:'backwards'});
    [nm,by].forEach((e,k)=>e.animate([{opacity:0,transform:`translateY(${OFF*.6}px)`,filter:`blur(${BLUR*.6}px)`},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:LD*1000,delay:d+k*ST*1000,easing:EZ,fill:'backwards'}))};
  const go=i=>{if(busy)return;if(REDUCED){show(i,false);return}busy=true;
    const outs=[...$$('.ln',q),av,nm,by].map((e,k)=>e.animate([{opacity:1,filter:'blur(0)',transform:'none'},{opacity:0,filter:`blur(${BLUR*.75}px)`,transform:`translateY(${-OFF*.5}px)`}],{duration:280,delay:k*25,easing:'ease-in',fill:'forwards'}));
    Promise.all(outs.map(a=>a.finished)).then(()=>{outs.forEach(a=>a.cancel());show(i,true);busy=false})};
  bt.forEach((b,i)=>b.addEventListener('click',()=>{if(i!==idx)go(i)}));
  $('.prev',root).addEventListener('click',()=>go(idx-1));$('.next',root).addEventListener('click',()=>go(idx+1));
  root.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(idx+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(idx-1)}});
  root.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')hover=true});root.addEventListener('pointerleave',()=>hover=false);
  root.addEventListener('focusin',()=>focus=true);root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))focus=false});
  let played=false;
  new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!played){played=true;show(0,true)}}),{threshold:.35}).observe(root);
  let rw=0;new ResizeObserver(()=>{const w=q.clientWidth;if(w&&w!==rw){rw=w;if(!busy)split('“'+T[idx].q+'”')}}).observe(q);
  show(0,false);
  ticks.push(dt=>{if(REDUCED||!vis||hover||focus||busy||document.hidden||$('#cx').classList.contains('open'))return;
    el+=dt;fills[idx].style.transform=`scaleX(${Math.min(1,el/DUR).toFixed(4)})`;if(el>=DUR)go(idx+1)});
}

/* ================= smooth scrolling (inertia for mouse wheel / trackpad; touch stays native) ================= */
const smooth={step(){}};
{
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  if(fine.matches&&!REDUCED){
    const H=document.documentElement;let target=scrollY,cur=scrollY,active=false,ours=false;
    const max=()=>H.scrollHeight-innerHeight;
    const blocked=()=>H.classList.contains('loading')||H.classList.contains('cx-lock');
    const canScrollInside=(el,dy)=>{for(let n=el;n&&n!==document.body;n=n.parentElement){const cs=getComputedStyle(n);
      if(/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+1){if(dy>0?n.scrollTop+n.clientHeight<n.scrollHeight-1:n.scrollTop>0)return true}}return false};
    addEventListener('wheel',e=>{
      if(e.ctrlKey||blocked())return;
      let dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
      if(Math.abs(e.deltaX)>Math.abs(dy))return;
      if(e.target instanceof Element&&canScrollInside(e.target,dy))return;
      e.preventDefault();
      if(!active){target=cur=scrollY}
      target=Math.max(0,Math.min(max(),target+dy));active=true},{passive:false});
    addEventListener('scroll',()=>{if(ours){ours=false;return}if(!active){cur=target=scrollY}else if(Math.abs(scrollY-cur)>3){active=false;cur=target=scrollY}},{passive:true});
    const glide=y=>{target=Math.max(0,Math.min(max(),y));if(!active)cur=scrollY;active=true};
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.hasAttribute('data-connect')||e.defaultPrevented)return;
      const id=a.getAttribute('href');const el=id==='#'?null:document.querySelector(id);if(id!=='#'&&!el)return;
      e.preventDefault();glide(el?el.getBoundingClientRect().top+scrollY:0);if(el&&history.replaceState)history.replaceState(null,'',id)});
    H.style.scrollBehavior='auto';
    smooth.step=dt=>{if(!active)return;if(blocked()){active=false;return}
      cur+=(target-cur)*(1-Math.exp(-dt*8.5));
      if(Math.abs(target-cur)<.5){cur=target;active=false}
      ours=true;scrollTo({top:cur,behavior:'instant'})};
  }
}

/* ---------- one loop for everything ---------- */
let lastT=performance.now(),T=0;
function frame(now){const dt=Math.min(.05,(now-lastT)/1000);lastT=now;T+=dt;smooth.step(dt);
  for(const s of scenes){const r=s.el.getBoundingClientRect(),vis=r.bottom>-80&&r.top<VH+80;
    if(s.gate&&!s.gate())continue;
    show(s,vis);
    if(vis||s.always||!s.init){s.update(dt,T,r,vis);s.init=true}}
  for(const f of ticks)f(dt);
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
