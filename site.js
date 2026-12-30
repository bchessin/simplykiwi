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

// The film plays the scene that's being read about
const film=document.querySelector('.film'),video=film&&film.querySelector('video'),scenes=film?$('.scenes li',film):[];
let scene=-1,paused=calm,near=false;
function show(i){if(i===scene)return;scene=i;scenes.forEach((s,n)=>s.classList.toggle('on',n===i));
  if(video.readyState>0)video.currentTime=+scenes[i].dataset.from}
if(video){
  video.addEventListener('loadedmetadata',()=>{if(scene>=0)video.currentTime=+scenes[scene].dataset.from});
  video.addEventListener('timeupdate',()=>{const s=scenes[scene];if(s&&!calm&&(video.currentTime>=+s.dataset.to||video.currentTime<+s.dataset.from-.3))video.currentTime=+s.dataset.from});
  const b=film.querySelector('.toggle'),label=()=>{b.textContent=paused?'▶︎':'❚❚';b.setAttribute('aria-label',paused?'Play video':'Pause video')};
  b.addEventListener('click',()=>{paused=!paused;paused?video.pause():video.play();label()});label();
  new IntersectionObserver(([e])=>{near=e.isIntersecting;if(near&&video.preload!=='auto'){video.preload='auto';video.load()}
    if(near&&!paused)video.play().catch(()=>{paused=true;label()});else video.pause()},{rootMargin:'60% 0px'}).observe(film);
}

const stages=$('.stage'),screens=$('.screens'),photo=document.querySelector('.photo');
const progress=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
let queued=false;
function draw(){queued=false;
  for(const s of stages){const p=progress(s);s.style.setProperty('--p',p.toFixed(4));
    if(s.classList.contains('hero'))s.style.setProperty('--zoom',(1+Math.pow(p,3)*Math.max(26,Math.hypot(innerWidth,innerHeight)/62)).toFixed(3));
    if(s.classList.contains('duo'))s.style.setProperty('--open',ease(clamp((p-.12)/.55)).toFixed(4));
    if(s===film&&!calm)show(Math.min(scenes.length-1,Math.floor(p*scenes.length)))}
  for(const s of screens){const r=s.getBoundingClientRect();s.style.setProperty('--p',ease(clamp((innerHeight-r.top)/(innerHeight*.85))).toFixed(4))}
  if(words.length){const r=words[0].parentNode.getBoundingClientRect(),p=clamp((innerHeight*.82-r.top)/(r.height+innerHeight*.28));words.forEach((w,i)=>w.classList.toggle('on',i<p*words.length))}
  if(photo)photo.style.setProperty('--p',clamp(scrollY/700).toFixed(3));
}
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(draw)}};
if(calm){if(video){video.controls=true}scenes.forEach(s=>s.classList.add('on'))}
else{addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw()}

// Dots under the screens on a phone
screens.forEach(s=>{const d=s.nextElementSibling;if(!d||!d.classList.contains('dots'))return;const n=s.children.length;
  d.innerHTML='<i></i>'.repeat(n);const mark=()=>{const at=Math.round(s.scrollLeft/s.clientWidth);[...d.children].forEach((i,k)=>i.classList.toggle('on',k===at))};
  s.addEventListener('scroll',mark,{passive:true});mark()});
