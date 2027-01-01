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

// Scroll effects, handed to the browser as animations tied to the scroll position. Safari and Chrome then run them
// on their own, in step with the finger, with no script on each frame. Only transforms and opacity are used, because only those can.
const hero=document.querySelector('.hero'),duo=document.querySelector('.duo'),photo=document.querySelector('.photo');
const linked=typeof ViewTimeline==='function'&&'rangeStart' in Animation.prototype;
let here=null;function paint(c){document.body.style.backgroundColor=document.documentElement.style.backgroundColor=c;document.querySelector('meta[name=theme-color]').content=c}
const spare=matchMedia('(pointer:coarse)').matches?120:0; // how far pinned scenes run on under a phone's toolbar (style.css)
let running=[],manual=[],dye=null;
// Plays `frames` on `el` while `subject` crosses the screen: 'pin' is while it's pinned, a number is that share of its whole pass
function tie(el,subject,frames,span='pin'){if(!el)return;
  const a=el.animate(frames,linked?{timeline:tie.of.get(subject)||tie.of.set(subject,new ViewTimeline({subject,axis:'block'})).get(subject),fill:'both',easing:'linear',duration:'auto',
    rangeStart:span==='pin'?'contain 0%':'cover 0%',rangeEnd:span==='pin'?`contain calc(100% - ${spare}px)`:`cover ${span}%`}:{duration:1000,fill:'both'});
  running.push(a);if(!linked){a.pause();const r=subject.getBoundingClientRect(),top=r.top+scrollY;manual.push(span==='pin'?[a,top,r.height-innerHeight-spare]:[a,top-innerHeight,(innerHeight+r.height)*span/100])}}
const steps=(n,f)=>Array.from({length:n+1},(_,i)=>({offset:i/n,...f(i/n)}));
function direct(){running.forEach(a=>a.cancel());running=[];manual=[];tie.of=new Map();
  if(hero&&typeof KIWI!=='undefined'){
    const pin=hero.querySelector('.pin'),fruit=hero.querySelector('.fruit'),a=pin.getBoundingClientRect(),b=fruit.getBoundingClientRect(),d=b.width,u=d/KIWI.side;
    const dx=a.left+a.width/2-(b.left+d*KIWI.x),dy=a.top+a.height/2-(b.top+d*KIWI.y),size=Math.hypot(a.width,a.height),full=size*.56/(KIWI.rad*u),two=KIWI.close*u*full;
    fruit.style.setProperty('--kx',KIWI.x*100+'%');fruit.style.setProperty('--ky',KIWI.y*100+'%');fruit.style.setProperty('--two',two+'px');
    // the same path for three pictures of the kiwi, each shown over the part of the zoom where it's sharp
    const path=(p,own)=>{const t=clamp(p/.9),z=Math.pow(full,Math.pow(t,1.350)),m=ease(clamp(t*1.300));return{transform:`translate(${(dx*m).toFixed(2)}px,${(dy*m).toFixed(2)}px) rotate(${(t*132).toFixed(2)}deg) scale(${(z*own).toFixed(5)})`}};
    const when=z=>.9*Math.pow(Math.log(z)/Math.log(full),1/1.350),one=when(1.500),last=when(full/2);
    dye=[when(full*.324),when(full*.9)]; // from here green fills the screen, and from here the pale middle does
    const slice=fruit.querySelector('.slice'),[n1,n2]=$('.near',fruit);
    tie(slice,hero,steps(40,p=>path(p,1)));tie(n1,hero,steps(40,p=>path(p,1/3)));tie(n2,hero,steps(40,p=>path(p,2/full)));
    tie(slice,hero,[{opacity:1,offset:0},{opacity:1,offset:one+.02},{opacity:0,offset:one+.021},{opacity:0,offset:1}]);
    tie(n1,hero,[{opacity:0,offset:0},{opacity:0,offset:one-.001},{opacity:1,offset:one},{opacity:1,offset:last+.03},{opacity:0,offset:last+.031},{opacity:0,offset:1}]);
    tie(n2,hero,[{opacity:0,offset:0},{opacity:0,offset:last-.001},{opacity:1,offset:last},{opacity:1,offset:1}]);
    tie(hero.querySelector('.words'),hero,[{opacity:1,transform:'none',offset:0},{opacity:0,transform:'translateY(-40px)',offset:.2},{opacity:0,transform:'translateY(-40px)',offset:1}]);
    for(const s of $('.seed',fruit)){const v=k=>s.style.getPropertyValue(k),x=parseFloat(v('--x')),y=parseFloat(v('--y')),r=parseFloat(v('--r')),at=p=>`translate(${x*(1+p*3)}%,${y*(1+p*3)}%) rotate(${p*r}deg)`;
      tie(s,hero,[{opacity:1,transform:at(0),offset:0},{opacity:0,transform:at(.3),offset:.3},{opacity:0,transform:at(.3),offset:1}]);
      tie(s,hero,[{visibility:'visible',offset:0},{visibility:'visible',offset:.27},{visibility:'hidden',offset:.28},{visibility:'hidden',offset:1}])}
  }
  if(duo){const fold=duo.querySelector('.fold'),grow=parseFloat(getComputedStyle(fold).getPropertyValue('--grow'))||.12,shut=p=>1-ease(clamp((p-.1)/.58)),turn=c=>Math.sin(Math.PI*c);
    tie(fold,duo,steps(40,p=>{const c=shut(p);return{transform:`scale(${1+c**4*grow}) rotateX(${-10*turn(c)}deg) rotateY(${-26*turn(c)}deg) translateX(${c*-25}%)`}}));
    tie(duo.querySelector('.half.l'),duo,steps(40,p=>({transform:`rotateY(${shut(p)*179.500}deg)`})));
    for(const s of $('.shade',duo))tie(s,duo,steps(40,p=>({opacity:shut(p)*.62})));
    tie(duo.querySelector('.flat'),duo,[{opacity:0,offset:0},{opacity:0,offset:.675},{opacity:1,offset:.69},{opacity:1,offset:1}]);
    tie(duo.querySelector('.cap.a'),duo,[{opacity:1,offset:0},{opacity:0,offset:.2},{opacity:0,offset:1}]);
    tie(duo.querySelector('.cap.b'),duo,[{opacity:0,offset:0},{opacity:0,offset:.6},{opacity:1,offset:.76},{opacity:1,offset:1}]);
  }
  if(innerWidth>859)for(const s of $('.screens')){const h=s.offsetHeight,share=innerHeight*.85/(innerHeight+h)*100;
    for(const li of s.children){const v=k=>li.style.getPropertyValue(k);tie(li,s,[{transform:`translate(${v('--off')},${v('--drop')}) rotate(${v('--tilt')})`},{transform:'none'}],share)}}
  if(photo)tie(photo.querySelector('img'),photo,[{transform:'none'},{transform:'translateY(-9%)'}],100);
  follow();
}
// The statement lights up a word at a time
const line=document.querySelector('.statement p');let said={top:0,h:1,n:-1};
function follow(){const y=scrollY;
  if(dye&&y<hero.offsetHeight){const p=y/Math.max(1,hero.offsetHeight-innerHeight-spare),c=p>dye[1]?'#f6ffd3':p>dye[0]?'#8cbf5e':'#ffffff';if(c!==hero.dataset.room){hero.dataset.room=c;if(here===hero)paint(c)}}
  for(const[a,from,len]of manual)a.currentTime=1000*clamp((y-from)/Math.max(1,len));
  if(line){const n=Math.ceil(words.length*clamp((y+innerHeight*.82-said.top)/(said.h+innerHeight*.28)));if(n!==said.n){said.n=n;words.forEach((w,i)=>w.classList.toggle('on',i<n))}}}
if(!calm){let was='';const lay=()=>{if(line){const r=line.getBoundingClientRect();said={top:r.top+scrollY,h:r.height,n:-1}}
    const f=document.querySelector('.fruit'),r=f&&f.getBoundingClientRect(),p=f&&f.closest('.pin').getBoundingClientRect(),now=[innerWidth,r&&r.width|0,r&&Math.round(r.top-p.top),p&&p.height|0,linked?0:document.body.offsetHeight].join();if(now!==was){was=now;direct()}else follow()};
  lay();const ro=new ResizeObserver(lay);ro.observe(document.body);$('.ring').forEach(r=>ro.observe(r));addEventListener('resize',lay);addEventListener('scroll',follow,{passive:true});
  const roller=document.querySelector('.roller');if(roller&&scrollY<innerHeight/2)roller.animate([{transform:'translateX(-120vw) rotate(-460deg)'},{transform:'none'}],{duration:1300,easing:'cubic-bezier(.16,.8,.24,1)',fill:'backwards'})}

// Safari colors its own bars from the page's background, so that follows whichever section fills the screen
const rooms=[['.hero','#ffffff'],['.statement','#f6ffd3'],['.night','#000000'],['.stamped','#fff8e7'],['.stamped .lead','#b9dce2'],['.stamped .count','#fff8e7'],['.takeoff','#16294d'],['.stamped .screens','#fff8e7'],['.stamped .facts','#ffffff'],['.originals','#ffffff'],['.founder','#22313f'],['.about-hero','#ffffff'],['.reach','#22313f'],['.block','#ffffff'],['footer','#ffffff']];
const room=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){here=e.target;paint(here.dataset.room)}},{rootMargin:'-50% 0px -50% 0px'});
for(const[q,c]of rooms)for(const e of $(q)){e.dataset.room=e.dataset.room||c;room.observe(e)}

// Stamped's film: plays while it's on screen, and a tap pauses it. With Reduce Motion it waits for its own controls.
const film=document.querySelector('.takeoff video');
if(film){let held=false;if(calm)film.controls=true;else{film.addEventListener('click',()=>{held=!film.paused;held?film.pause():film.play().catch(()=>{})});
  new IntersectionObserver(([e])=>{if(e.isIntersecting&&!held)film.play().catch(()=>{film.controls=true});else film.pause()},{threshold:.4}).observe(film)}}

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
$('.screens').forEach(s=>{const d=s.nextElementSibling;if(!d||!d.classList.contains('dots'))return;const n=s.children.length;
  d.innerHTML='<i></i>'.repeat(n);const mark=()=>{const at=Math.round(s.scrollLeft/s.clientWidth);[...d.children].forEach((i,k)=>i.classList.toggle('on',k===at))};
  s.addEventListener('scroll',mark,{passive:true});mark()});
