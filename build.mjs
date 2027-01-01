// Writes the pages. Run `node build.mjs` after changing anything here.
import fs from 'node:fs';import crypto from 'node:crypto';
const stamp=f=>crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8); // so browsers fetch a changed file at once
const SITE='https://bchessin.github.io/simplykiwi/';
const GITHUB='https://github.com/bchessin',LINKEDIN='https://www.linkedin.com/in/bradford-chessin',FOUNDATION='https://buddypoolefoundation.com';
// The logo's kiwi as curves. The zoom uses two pictures of it: all of it, and a close-up of the middle that stays sharp at the end.
const K=JSON.parse(fs.readFileSync('kiwi.json','utf8')),CLOSE=100;
const draw=(box,shapes,back='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}">${back}${shapes.map(([c,d])=>`<path fill="${c}"${d===K.shapes[0][1]?` stroke="${c}" stroke-width="2.4" stroke-linejoin="round"`:''} d="${d}"/>`).join('')}</svg>`;
fs.writeFileSync('img/kiwi.svg',draw([K.view[0],K.view[1],K.view[2],K.view[2]],K.shapes));
fs.writeFileSync('img/kiwi-middle.svg',draw([K.core[0]-CLOSE,K.core[1]-CLOSE,2*CLOSE,2*CLOSE],K.shapes.slice(4),`<path fill="${K.shapes[3][0]}" d="M${K.core[0]-CLOSE} ${K.core[1]-CLOSE}h${2*CLOSE}v${2*CLOSE}h-${2*CLOSE}z"/>`));
const KIWI=JSON.stringify({side:K.view[2],x:(K.core[0]-K.view[0])/K.view[2],y:(K.core[1]-K.view[1])/K.view[2],rad:K.rad,close:CLOSE});
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I={
 home:svg('<path d="M12 3 2.6 11a1 1 0 0 0 .7 1.8H5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-7.200h1.700a1 1 0 0 0 .7-1.800z"/>'),
 apps:svg('<rect x="3" y="3" width="8" height="8" rx="2.300"/><rect x="13" y="3" width="8" height="8" rx="2.300"/><rect x="3" y="13" width="8" height="8" rx="2.300"/><rect x="13" y="13" width="8" height="8" rx="2.300"/>'),
 me:svg('<circle cx="12" cy="7.500" r="4.500"/><path d="M12 13.500c-5 0-8.500 2.700-8.500 6.200 0 .8.6 1.300 1.400 1.300h14.200c.8 0 1.400-.5 1.400-1.300 0-3.500-3.500-6.200-8.500-6.200z"/>'),
 code:svg('<path d="M8.700 5.300a1.200 1.200 0 0 1 0 1.700l-5 5 5 5A1.200 1.200 0 0 1 7 18.700l-5.900-5.900a1.200 1.200 0 0 1 0-1.700L7 5.300a1.200 1.200 0 0 1 1.700 0zm6.600 0a1.200 1.200 0 0 1 1.700 0l5.900 5.800a1.200 1.200 0 0 1 0 1.700L17 18.700a1.200 1.200 0 0 1-1.700-1.700l5-5-5-5a1.200 1.200 0 0 1 0-1.700z"/>'),
 work:svg('<path d="M9 4a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3V6a2 2 0 0 0-2-2zm0 2h6v1H9z"/>'),
 heart:svg('<path d="M12 21C6 16.600 2.500 13.200 2.500 9A5 5 0 0 1 12 6.700 5 5 0 0 1 21.500 9c0 4.200-3.500 7.600-9.500 12z"/>')};
const page=({title,desc,path='',root='',tab,share='share',body})=>`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}img/${share}.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${root}img/kiwi.svg" type="image/svg+xml">
<link rel="alternate icon" href="${root}img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="${root}img/touch.png">
<link rel="manifest" href="${root}site.webmanifest">
<link rel="stylesheet" href="${root}style.css?${stamp('style.css')}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a href="${root||'./'}"><img src="${root}img/logo.svg" alt="SimplyKiwi" width="1689" height="400"></a>
<nav aria-label="Main"><a href="${root}#crossbound">Crossbound</a><a href="${root}#stamped">Stamped</a><a href="${root}#originals">Originals</a><a href="${root}about/">About</a></nav>
<div class="out"><a class="small" href="${root}about/"${tab=='about'?' aria-current="page"':''}>About</a><a href="${GITHUB}">GitHub</a><a href="${LINKEDIN}">LinkedIn</a></div>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
<img src="${root}img/logo.svg" alt="SimplyKiwi" width="1689" height="400">
<ul><li><a href="${GITHUB}">GitHub</a></li><li><a href="${LINKEDIN}">LinkedIn</a></li><li><a href="https://crossbound.simplykiwi.workers.dev/support">Crossbound support</a></li><li><a href="https://crossbound.simplykiwi.workers.dev/privacy">Crossbound privacy</a></li><li><a href="${root}stamped/support/">Stamped support</a></li><li><a href="${root}stamped/privacy/">Stamped privacy</a></li></ul>
<p>© ${new Date().getFullYear()} SimplyKiwi LLC. App Store, iPhone, iPad and Apple Watch are trademarks of Apple Inc.</p>
</div></footer>
${tab=='home'?`<script>const KIWI=${KIWI}</script>\n`:''}<script src="${root}site.js?${stamp('site.js')}"></script>
</body>
</html>
`;
const icon=(n,r='')=>`<img class="icon" src="${r}img/${n}.jpg" alt="" width="400" height="400">`;
const seed=([n,name,x,y,r],i)=>`<a class="seed" href="#${n}" style="--x:${x}%;--y:${y}%;--r:${r}deg;--i:${i}"><img src="img/${n}.jpg" alt="" width="400" height="400"><span>${name}</span></a>`;
const clip=([h,p],i)=>`<li class="clip"><div class="words"><h3>${h}</h3><p>${p}</p></div><div class="device"><video src="video/city-${i+1}.mp4" poster="img/city-${i+1}.jpg" width="590" height="1280" muted playsinline preload="none" aria-label="Crossbound: ${h}"></video></div></li>`;
const screens=(list,alt)=>`<ul class="screens" tabindex="0" aria-label="${alt}">
${list.map(([img,b,t,d],i)=>{const k=i-1.500;return `<li style="--off:${-k*62}%;--tilt:${k*5}deg;--drop:${(k*k*16).toFixed(0)}px"><div class="device"><i class="isle"></i><img src="img/${img}.jpg" alt="${d}" width="640" height="1391" loading="lazy"></div><div><b>${b}</b><span>${t}</span></div></li>`}).join('\n')}
</ul><div class="dots" aria-hidden="true"></div>`;
// iPhone Duo's metal edge, as flat strips stood on end around each half: three sides, the hinge, and corners of seven strips each.
// Lengths are shares of the open width (--w in style.css); --t is how thick a half is. Brighter on top, as lit from above.
const edge=side=>{const H=2007/2853,R=.045,N=7,out=[],right=side==='r',X=x=>right?x:.5-x;
  const strip=(x0,y0,x1,y1,more='')=>{x0=X(x0);x1=X(x1);const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),ny=(right?-dx:dx)/l,b=.86-.2*ny,c=k=>`rgb(${[176,183,193].map(v=>Math.min(255,Math.round(v*b*k))).join()})`;
    out.push(`<s style="left:${(x0*200).toFixed(3)}%;top:${(y0/H*100).toFixed(3)}%;width:calc(var(--w)*${(l+.0006).toFixed(5)});transform:rotateZ(${(Math.atan2(dy,dx)*180/Math.PI).toFixed(2)}deg) rotateX(-90deg);--a:${c(.5)};--b:${c(1.55)};--c:${c(1)}">${more}</s>`)};
  const arc=(cx,cy,from)=>{for(let i=0;i<N;i++){const p=k=>{const a=(from+90*k/N)*Math.PI/180;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]},[a,b]=[p(i),p(i+1)];strip(...a,...b)}};
  strip(0,0,.5-R,0);arc(.5-R,R,-90);strip(.5,R,.5,H-R,right?'<u></u>':'');arc(.5-R,H-R,0);strip(.5-R,H,0,H);strip(0,H,0,0);return out.join('')};
const card=(id,name,kind,text,i)=>`<article class="card rise" id="${id}" style="--i:${i%2}">${icon(id)}<h3>${name}</h3><p class="kind">${kind}</p><p class="body">${text}</p></article>`;

fs.writeFileSync('index.html',page({tab:'home',title:'SimplyKiwi: Apps that go places',
desc:'The app studio founded by Bradford Chessin. Crossbound puts New York transit in motion. Stamped maps everywhere you’ve been. Both coming soon.',body:`
<section class="stage hero"><div class="pin">
<div class="words"><h1 class="big">Apps that go places.</h1>
<p class="say">A whole city in motion. Everywhere you’ve ever been. Two new apps, coming soon.</p></div>
<div class="ring"><nav class="fruit" aria-label="Our apps"><img class="near one" src="img/kiwi.svg" alt=""><img class="near two" src="img/kiwi-middle.svg" alt=""><span class="roller"><img class="slice" src="img/kiwi.svg" alt="" width="430" height="430"></span>
${[['crossbound','Crossbound',-285,-95,-80],['stamped','Stamped',285,-95,90],['snapscanner','SnapScanner',-225,165,-110],['appfall','App Fall',225,165,110],['trayner','Trayner',0,268,60]].map(seed).join('\n')}
</nav></div>
</div></section>

<section class="statement"><div class="wrap"><p>We take the things you do every day, like catching a train or snapping a photo, and make them feel like magic.</p></div></section>

<div class="night" id="crossbound">
<section class="lead"><div class="wrap">
<div class="rise">${icon('crossbound')}<p class="name">Crossbound</p><h2 class="big">Watch New York move.</h2>
<p class="say">Every subway, train, bus and ferry, gliding through a live 3D map of New York and New Jersey. Find yours. Ride along. Walk out the door right on time.</p>
<p class="soon" style="margin-top:22px">Coming soon</p></div>
</div></section>

<section class="stage duo" aria-label="Crossbound on iPhone Duo"><div class="pin">
<p class="cap a">Big city.</p>
<div class="fold" role="img" aria-label="An iPhone Duo unfolding to show Crossbound’s night map of Midtown Manhattan across its inner screen">
<div class="half r">${edge('r')}<div class="face in"><i></i></div><b class="shade"></b></div>
<div class="half l">${edge('l')}<div class="face in"><i></i></div><b class="shade"></b><div class="face cover"><img src="img/duo-cover.jpg" alt="" width="900" height="1309"></div></div>
<div class="flat"></div>
</div>
<p class="cap b">Bigger canvas.<small>Unfold iPhone Duo and Midtown opens up with it.</small></p>
</div></section>

<section class="film" aria-label="Crossbound in motion">
<ul class="reel" tabindex="0" aria-label="Crossbound videos">
${[['The whole city, in motion.','Trains on their tracks. Buses on their streets. Boats on the water.'],
['Watch your train pull in.','The platform fills, the doors open, and everyone steps aboard.'],
['Know which car to ride.','Step off right by your transfer, or right by your exit.'],
['Ride behind your bus.','Follow it around the corner, stop by stop.'],
['Cross the harbor.','Ferries leave a wake as they go, right where they are.'],
['Grab a bike.','See what’s waiting at every dock, electric ones included.'],
['If it’s raining, it’s raining.','Rain, snow and fog roll across the map as they happen.'],
['Leave at the perfect minute.','Your next departure, with the walk already counted.']].map(clip).join('\n')}
</ul>
<div class="controls" hidden><button type="button" class="prev" aria-label="Previous video">‹</button><div class="marks"></div><button type="button" class="next" aria-label="Next video">›</button><button type="button" class="toggle" aria-label="Pause videos">❚❚</button></div>
</section>

${screens([['screen-1','Everything, everywhere','See what’s moving around you right now.','Crossbound’s 3D map of Midtown Manhattan by day'],
['screen-2','Your car lights up','Wait in the right spot, then step into the glow.','A 7 train at 82 St with cars 4 and 5 lit up, and a sign saying to wait where they stop'],
['screen-3','Make your transfer','The right car, then up or down to the right level.','Changing from the F to the J at Delancey St-Essex St: board car 5 or 6, then go up a level'],
['screen-4','Find your way down','Entrances, stairs and elevators, all in 3D.','The Times Square station’s entrances, stairs, elevators and platforms in 3D']],'Crossbound screens')}
<div class="wrap"><p class="fine">Free, with no account needed. For iPhone, iPad and Apple Watch. Crossbound is independent and isn’t made, endorsed or sponsored by any transit agency. Some positions and times are estimates.</p></div>
</div>

<div class="stamped" id="stamped">
<section class="lead"><div class="wrap"><div class="rise">${icon('stamped')}<p class="name">Stamped</p><h2 class="big">Your camera roll is a passport.</h2>
<p class="say">You took the photos. Stamped remembers the trips. It turns your library into a living map of every country, state and city you’ve set foot in, with nothing to type.</p>
<p class="soon" style="margin-top:22px">Coming soon</p></div></div></section>
<div class="count wrap"><b data-count="197">197</b><span>countries out there. How many are yours?</span></div>
<section class="takeoff"><div class="wrap"><div class="rise"><h3 class="mid">Watch your year take off.</h3>
<p class="say">A little plane flies to every country you visited, in the order you went, and stamps each one as it lands. Your year becomes a video, ready for Instagram Stories or X.</p></div>
<video class="rise" src="video/stamped-film.mp4" poster="img/stamped-film.jpg" width="648" height="858" muted loop playsinline preload="none" aria-label="A sample of Stamped’s video: a plane flies from New York to Japan, South Korea, Portugal, Mexico and Canada, and each country fills with color"></video>
</div></section>
${screens([['stamped-1','Your world, counted','Countries, continents and cities at a glance.','Stamped’s overview showing 28 countries visited, on a world map'],
['stamped-2','Watch it fill in','Every place you’ve been, on the map.','Stamped’s map with visited countries in Europe, Africa and South America'],
['stamped-3','A stamp for each','Open a country and it all comes back.','Stamped’s page for Japan: a postmarked stamp, photos, cities and years'],
['stamped-4','Month by month','Every country by when you went, made to share.','A card listing 28 countries and 2 territories by the month of each first visit']],'Stamped screens')}
<div class="wrap">
<ul class="facts"><li class="rise"><b>Zero data entry</b><span>Your photos already know where they were taken. Stamped does the rest.</span></li>
<li class="rise" style="--i:1"><b>Trips, untangled</b><span>It knows home from away, and sorts your travels into real visits and trips.</span></li>
<li class="rise" style="--i:2"><b>Where to next</b><span>Keep a bucket list, and watch each place get its stamp when you make it there.</span></li>
<li class="rise"><b>A milestone for every first</b><span>Your first country, your tenth, both hemispheres. Each one is a stamp of its own.</span></li>
<li class="rise" style="--i:1"><b>On every screen</b><span>iPhone, iPad, Apple Watch and widgets, with layouts made for iPhone Duo.</span></li>
<li class="rise" style="--i:2"><b>Yours alone</b><span>Your photos are never uploaded. Ever. <a href="stamped/privacy/">How it works</a>.</span></li></ul>
<p class="fine">For iPhone, iPad and Apple Watch. Screens show sample travels.</p>
</div>
</div>

<section class="originals" id="originals"><div class="wrap">
<h2 class="mid rise">The originals.</h2>
<p class="say rise">They’ve left the App Store, but they made us who we are.</p>
<div class="cards">
${card('snapscanner','SnapScanner','Text scanner, 2011','Point your camera at a page and walk away with the words. SnapScanner found the edges, cropped the shot and read text in 38 languages, all from your pocket.',0)}
${card('appfall','App Fall: The Game','Arcade game, 2012','The year is 2050. Apps have taken over the world. One phone is left standing: Mr. Phoney. Players kept him alive one falling app at a time.',1)}
${card('trayner','Trayner','Fitness tracker, 2017','A gym bag’s worth of apps in one. More than 220 exercises with moving pictures, plus runs, rides, meals and workout plans, all tied to Apple Health.',0)}
${card('phoco','PhoCo','Photo country logger, 2018','Your camera roll, colored in on a world map. PhoCo proved the idea. <a href="#stamped">Stamped</a> rebuilds it from the ground up.',1)}
</div></div></section>

<section class="founder"><div class="wrap">
<img class="me rise" src="img/bradford.jpg" alt="Bradford Chessin" width="760" height="950" loading="lazy">
<div class="rise"><h2 class="mid">Meet the founder.</h2>
<p class="say">Bradford Chessin is a Senior iOS Engineer at Pinterest and the person behind every SimplyKiwi app.</p>
<p class="mau"><b data-count="660" data-end="M+">660M+</b><span>people a month use apps he’s worked on.</span></p>
<div class="pills"><a class="pill" href="about/">Meet Brad</a><a class="pill line" href="${GITHUB}">GitHub</a><a class="pill line" href="${LINKEDIN}">LinkedIn</a></div></div>
</div></section>`}));

const yr=(y,n,name,t)=>`<li><time>${y}</time>${icon(n,'../')}<div><b>${name}</b><span>${t}</span></div></li>`;
const job=(b,role,t)=>`<li class="rise"><b>${b}</b><em>${role}</em><span>${t}</span></li>`;
fs.writeFileSync('about/index.html',page({tab:'about',root:'../',path:'about/',title:'Bradford Chessin, founder of SimplyKiwi',
desc:'Bradford Chessin is the founder of SimplyKiwi and a Senior iOS Engineer at Pinterest, with experience on apps used by more than 660 million people a month.',body:`
<div class="wrap about-hero">
<div class="photo"><img src="../img/bradford.jpg" alt="Bradford Chessin in a tuxedo in front of a Christmas tree" width="760" height="950"></div>
<div><h1 class="big">Meet Brad.</h1>
<p class="say">Bradford Chessin builds iPhone apps people love to use. He’s a Senior iOS Engineer at Pinterest, and the founder of SimplyKiwi, where he’s been turning ideas into apps since 2010.</p>
<div class="links"><a href="${GITHUB}">${I.code}GitHub</a><a href="${LINKEDIN}">${I.work}LinkedIn</a><a href="${FOUNDATION}">${I.heart}Foundation</a></div></div>
</div>

<section class="reach"><div class="wrap"><b data-count="660" data-end="M+">660M+</b><p>monthly active users on apps Brad has worked on.</p></div></section>

<div class="wrap">
<section class="block"><h2 class="mid rise">Built for millions. Crafted like it’s for one.</h2>
<p class="say rise">Brad has spent his career on apps that can’t afford to feel slow, confusing or ordinary. He brings the same standard to everything with a kiwi on it.</p>
<ol class="jobs">
${job('Pinterest','Senior iOS Engineer','Building the app people open to find their next idea.')}
${job('Square','Senior iOS Engineer at Block','Tools that help small businesses sell, grow and get paid.')}
${job('Capital One','Mobile Tech Lead','Leading mobile work in an app people trust with their money.')}
${job('Rose Digital','Engineer','Digital products for clients.')}
</ol></section>

<section class="block"><h2 class="mid rise">Always building.</h2>
<p class="say rise">From a phone with a face to an entire city in 3D.</p>
<ul class="years" style="margin-top:32px">
${yr('Soon','crossbound','Crossbound','New York and New Jersey transit, live in 3D')}
${yr('Soon','stamped','Stamped','Everywhere you’ve been, straight from your photos')}
${yr('2018','phoco','PhoCo','The spark behind Stamped')}
${yr('2017','trayner','Trayner','Workouts, runs, rides and meals in one place')}
${yr('2012','appfall','App Fall: The Game','His first iPhone game')}
${yr('2011','snapscanner','SnapScanner','Printed pages into text, in 38 languages')}
</ul></section>

<section class="block"><h2 class="mid rise">Beyond the code.</h2>
<div class="two">
<article class="card rise"><h3>Giving back</h3><p class="body">Brad is a trustee of the <a href="${FOUNDATION}">Buddy Poole Foundation</a>, his family’s grant-making nonprofit. Since 2007 it has backed causes from healthcare and animal welfare to conservation and children’s charities. He built its website and social media presence, too.</p></article>
<article class="card rise" style="--i:1"><h3>Bringing the energy</h3><p class="body">He coaches HIIT and Zumba, in person and online. If you can keep up, <a href="https://bchessin.github.io/">come and train with him</a>. He’s also a graduate of the University of Maryland.</p></article>
</div></section>
</div>`}));

// Stamped's support and privacy pages, which the app and its App Store listing link to. Their words are in text/.
// The privacy page and the app's own What's Shared and Ads and Your Privacy screens say the same things: change them together.
for(const[name,title,desc]of[
 ['support','Help with Stamped','Answers about missing places, wrong locations, trips, workouts, flights, iCloud and removing ads, and how to reach us.'],
 ['privacy','Stamped and your privacy','What Stamped reads, what it keeps on your device, and the few things that leave it. Your photos are never uploaded.']]){
 fs.mkdirSync(`stamped/${name}`,{recursive:true});
 fs.writeFileSync(`stamped/${name}/index.html`,page({title,desc,path:`stamped/${name}/`,root:'../../',share:'stamped-share',body:fs.readFileSync(`text/stamped-${name}.html`,'utf8').trimEnd()}))}

fs.writeFileSync('404.html',page({root:'/simplykiwi/',title:'Page not found: SimplyKiwi',desc:'This page doesn’t exist.',body:`
<div class="wrap lost"><img src="/simplykiwi/img/kiwi.svg" alt="" width="430" height="430"><h1 class="mid">This one’s gone off.</h1><p class="say">There’s no page here. The link may be old or mistyped.</p><a class="pill" href="/simplykiwi/">Go to the home page</a></div>`}));
fs.writeFileSync('site.webmanifest',JSON.stringify({name:'SimplyKiwi',short_name:'SimplyKiwi',start_url:'./',display:'standalone',background_color:'#ffffff',theme_color:'#ffffff',icons:[{src:'img/touch.png',sizes:'512x512',type:'image/png'}]},null,1));
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url><url><loc>${SITE}about/</loc></url><url><loc>${SITE}stamped/support/</loc></url><url><loc>${SITE}stamped/privacy/</loc></url></urlset>\n`);
fs.writeFileSync('.nojekyll','');
