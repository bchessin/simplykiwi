// Scroll effects. Everything still reads without this file: it only moves what's already there.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const $=(s,r=document)=>[...r.querySelectorAll(s)];

// Things that rise into place, and numbers that count up, once they're seen
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;seen.unobserve(e.target);
  e.target.classList.add('in');if(e.target.dataset.count&&!calm)count(e.target)}),{threshold:.2});
$('.rise,[data-count]').forEach(e=>seen.observe(e));
function count(el){const to=+el.dataset.count,end=el.dataset.end||'',t0=performance.now();
  requestAnimationFrame(function f(t){const p=clamp((t-t0)/1500);el.textContent=Math.round(to*(1-Math.pow(1-p,4)))+end;if(p<1)requestAnimationFrame(f)})}

// The statement, split into words
$('.statement p').forEach(p=>{p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ')});
const words=$('.statement span');

// The kiwi is drawn from its curves on every frame, so it stays sharp however far the zoom goes.
// To keep phones quick: fewer pixels while it moves, and nothing drawn that the screen can't show.
const hero=document.querySelector('.hero'),canvas=hero&&!calm&&hero.querySelector('.kiwi'),fruit=hero&&hero.querySelector('.fruit');
let kiwi=null,intro=0;
if(canvas&&typeof KIWI!=='undefined'){
  const c=canvas.getContext('2d',{alpha:false}),[vx,vy,side]=KIWI.view,[kx,ky]=KIWI.core,most=devicePixelRatio||1;
  const shapes=KIWI.shapes.map(([color,d],i)=>{const n=d.match(/-?[\d.]+/g).map(Number);let far=0,mx=0,my=0;for(let k=0;k<n.length;k+=2){mx+=n[k];my+=n[k+1]}mx/=n.length/2;my/=n.length/2;
    for(let k=0;k<n.length;k+=2)far=Math.max(far,Math.hypot(n[k]-mx,n[k+1]-my));return{color,path:new Path2D(d),near:Math.hypot(mx-kx,my-ky)-far}});
  const rind=shapes[0],flesh=shapes.findIndex((s,i)=>i&&s.near<0),core=shapes.findIndex(s=>s.color===KIWI.shapes.at(-11)[0]);
  let W=0,H=0,D=0,X=0,Y=0,dpr=0;
  const sharp=d=>{if(d===dpr)return;dpr=d;canvas.width=Math.round(W*d);canvas.height=Math.round(H*d)};
  const size=()=>{const a=canvas.getBoundingClientRect(),b=fruit.getBoundingClientRect();if(a.width!==W||a.height!==H){W=a.width;H=a.height;dpr=0}D=b.width;X=b.left+D/2-a.left;Y=b.top+D/2-a.top};
  size();new ResizeObserver(()=>{size();stages.forEach(s=>{if(s.el===hero)s.p=-1});ask()}).observe(fruit);hero.classList.add('drawn');
  kiwi=(p,moving)=>{sharp(moving?Math.min(most,1.500):Math.min(most,2.500));
    const u=D/side,full=Math.hypot(W,H)*.56/(KIWI.rad*u),t=clamp(p/.9),k=u*Math.pow(full,Math.pow(t,1.350)),mid=ease(clamp(t*1.300)),roll=Math.pow(1-intro,4);
    const x0=X+(kx-vx-side/2)*u,y0=Y+(ky-vy-side/2)*u,x=x0+(W/2-x0)*mid-roll*(W/2+D),y=y0+(H/2-y0)*mid;
    const reach=(Math.hypot(W,H)/2+Math.hypot(x-W/2,y-H/2))/k; // how much of the kiwi the screen can show, from its middle
    c.setTransform(1,0,0,1,0,0);c.fillStyle=reach<KIWI.rad?shapes[core].color:reach<130?shapes[flesh].color:'#fff';c.fillRect(0,0,canvas.width,canvas.height);
    if(reach<KIWI.rad)return;
    c.setTransform(dpr,0,0,dpr,x*dpr,y*dpr);c.rotate(t*2.300-roll*8);c.scale(k,k);c.translate(-kx,-ky);
    shapes.forEach((s,i)=>{if((reach<130&&i<=flesh)||s.near>reach)return;c.fillStyle=s.color;c.fill(s.path);if(s===rind){c.strokeStyle=s.color;c.lineWidth=2.400;c.lineJoin='round';c.stroke(s.path)}})};
}

// Where everything is, measured only when the layout changes: reading it on every frame is what makes scrolling stutter
const stages=$('.stage').map(el=>({el,p:-1})),screens=$('.screens').map(el=>({el,p:-1})),photo=document.querySelector('.photo'),line=document.querySelector('.statement p');
let vh=innerHeight,said={top:0,h:1,n:-1};
function measure(){vh=innerHeight;const y=scrollY,at=el=>{const r=el.getBoundingClientRect();return{top:r.top+y,h:r.height}};
  for(const s of stages)Object.assign(s,at(s.el));for(const s of screens)Object.assign(s,at(s.el));if(line)Object.assign(said,at(line))}
// A mouse wheel moves in steps, so pinned scenes glide after it. A finger is already smooth, so they stay right under it.
const glide=!matchMedia('(pointer:coarse)').matches;
let queued=false,last=0,rest=0;
function ask(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function draw(now){queued=false;const dt=Math.min(50,now-last||16),y=scrollY;last=now;let again=false;
  for(const s of stages){const to=clamp((y-s.top)/Math.max(1,s.h-vh)),was=s.p;
    s.p=was<0||!glide||Math.abs(to-was)<.0004?to:was+(to-was)*(1-Math.exp(-dt/70));if(s.p!==to)again=true;
    const rolling=s.el===hero&&kiwi&&intro<1;if(rolling){intro=clamp(intro+dt/1300);again=true}
    if(s.p===was&&!rolling)continue;
    s.el.style.setProperty('--p',s.p.toFixed(4));
    if(s.el===hero){hero.classList.toggle('gone',s.p>.32);if(kiwi){kiwi(s.p,true);clearTimeout(rest);rest=setTimeout(()=>requestAnimationFrame(()=>kiwi(s.p,false)),160)}}
    else s.el.style.setProperty('--open',ease(clamp((s.p-.1)/.58)).toFixed(4))}
  if(innerWidth>859)for(const s of screens){const p=ease(clamp((y+vh-s.top)/(vh*.85)));if(p!==s.p){s.p=p;s.el.style.setProperty('--p',p.toFixed(4))}}
  if(line){const n=Math.ceil(words.length*clamp((y+vh*.82-said.top)/(said.h+vh*.28)));if(n!==said.n){said.n=n;words.forEach((w,i)=>w.classList.toggle('on',i<n))}}
  if(photo&&y<900)photo.style.setProperty('--p',clamp(y/700).toFixed(3));
  if(again)ask()}
if(!calm){measure();new ResizeObserver(()=>{measure();ask()}).observe(document.body);addEventListener('resize',()=>{measure();ask()});addEventListener('scroll',ask,{passive:true});ask()}

// The video reel: plays the clip in the middle and moves on by itself until someone takes over
const reel=document.querySelector('.reel');
if(reel){const clips=$('.clip',reel),videos=clips.map(c=>c.querySelector('video')),bar=reel.nextElementSibling,marks=bar.querySelector('.marks');
  const [prev,next,toggle]=['.prev','.next','.toggle'].map(q=>bar.querySelector(q));let at=-1,near=false,paused=calm,mine=false,goal=-1;
  bar.hidden=false;marks.innerHTML=clips.map((c,i)=>`<button type="button" aria-label="Video ${i+1} of ${clips.length}"><i></i></button>`).join('');const dots=[...marks.children];
  const go=i=>{goal=i=clamp(i,0,clips.length-1);const c=clips[i];reel.scrollTo({left:c.offsetLeft-(reel.clientWidth-c.offsetWidth)/2,behavior:calm?'auto':'smooth'})};
  const play=()=>videos.forEach((v,i)=>{if(i===at&&near&&!paused){v.preload='auto';v.play().catch(()=>{})}else v.pause();if(near&&i===at+1)v.preload='auto'});
  const label=()=>{toggle.textContent=paused?'▶︎':'❚❚';toggle.setAttribute('aria-label',paused?'Play videos':'Pause videos')};
  const find=()=>{const m=reel.scrollLeft+reel.clientWidth/2;let b=0;clips.forEach((c,i)=>{if(Math.abs(c.offsetLeft+c.offsetWidth/2-m)<Math.abs(clips[b].offsetLeft+clips[b].offsetWidth/2-m))b=i});
    if(goal===b)goal=-1;else if(goal<0&&at>=0&&b!==at)mine=true;
    if(b===at)return;at=b;dots.forEach((d,i)=>{i===b?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current');d.style.setProperty('--at',i<b?1:0)});prev.disabled=b===0;next.disabled=b===clips.length-1;
    if(videos[b].readyState)videos[b].currentTime=0;play()};
  videos.forEach((v,i)=>{v.addEventListener('timeupdate',()=>{if(i===at&&v.duration)dots[i].style.setProperty('--at',v.currentTime/v.duration)});
    v.addEventListener('ended',()=>{if(i!==at)return;if(mine||i===clips.length-1){v.currentTime=0;v.play().catch(()=>{})}else go(i+1)})});
  reel.addEventListener('scroll',()=>requestAnimationFrame(find),{passive:true});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{mine=true;go(i)}));
  prev.addEventListener('click',()=>{mine=true;go(at-1)});next.addEventListener('click',()=>{mine=true;go(at+1)});
  toggle.addEventListener('click',()=>{paused=!paused;label();play()});label();
  new IntersectionObserver(([e])=>{near=e.isIntersecting;play()},{threshold:.35}).observe(reel);find();
}

// Dots under the screens on a phone
screens.forEach(({el:s})=>{const d=s.nextElementSibling;if(!d||!d.classList.contains('dots'))return;const n=s.children.length;
  d.innerHTML='<i></i>'.repeat(n);const mark=()=>{const at=Math.round(s.scrollLeft/s.clientWidth);[...d.children].forEach((i,k)=>i.classList.toggle('on',k===at))};
  s.addEventListener('scroll',mark,{passive:true});mark()});
