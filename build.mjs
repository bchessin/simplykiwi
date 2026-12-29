// Writes the pages. Run `node build.mjs` after changing anything here.
import fs from 'node:fs';
const SITE='https://bchessin.github.io/simplykiwi/';
const DEV='https://apps.apple.com/us/developer/simplykiwi-llc/id375522655';
const I={
 home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.6 11a1 1 0 0 0 .7 1.8H5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-7.200h1.700a1 1 0 0 0 .7-1.800z"/></svg>',
 apps:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2.300"/><rect x="13" y="3" width="8" height="8" rx="2.300"/><rect x="3" y="13" width="8" height="8" rx="2.300"/><rect x="13" y="13" width="8" height="8" rx="2.300"/></svg>',
 me:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.500" r="4.500"/><path d="M12 13.500c-5 0-8.500 2.700-8.500 6.200 0 .8.6 1.300 1.400 1.300h14.200c.8 0 1.400-.5 1.400-1.300 0-3.500-3.500-6.200-8.500-6.200z"/></svg>',
 code:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.700 5.300a1.200 1.200 0 0 1 0 1.700l-5 5 5 5A1.200 1.200 0 0 1 7 18.700l-5.900-5.900a1.200 1.200 0 0 1 0-1.700L7 5.300a1.200 1.200 0 0 1 1.700 0zm6.600 0a1.200 1.200 0 0 1 1.700 0l5.900 5.800a1.200 1.200 0 0 1 0 1.700L17 18.700a1.200 1.200 0 0 1-1.700-1.700l5-5-5-5a1.200 1.200 0 0 1 0-1.700z"/></svg>',
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C6 16.600 2.500 13.200 2.500 9A5 5 0 0 1 12 6.700 5 5 0 0 1 21.500 9c0 4.200-3.500 7.600-9.500 12z"/></svg>'};
const page=({title,desc,path='',root='',tab,body})=>`<!doctype html>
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
<meta property="og:image" content="${SITE}img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f4f8e8" media="(prefers-color-scheme:light)">
<meta name="theme-color" content="#10160a" media="(prefers-color-scheme:dark)">
<link rel="icon" href="${root}img/kiwi.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}img/touch.png">
<link rel="manifest" href="${root}site.webmanifest">
<link rel="stylesheet" href="${root}style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav class="tabs" aria-label="Main">
<a href="${root||'./'}"${tab=='home'?' aria-current="page"':''}>${I.home}Home</a>
<a href="${root}#crossbound">${I.apps}Apps</a>
<a href="${root}about/"${tab=='about'?' aria-current="page"':''}>${I.me}About</a>
</nav>
<main id="main">
${body}
</main>
<footer class="wrap">
<ul><li><a href="${DEV}">App Store</a></li><li><a href="https://github.com/bchessin">GitHub</a></li><li><a href="https://crossbound.simplykiwi.workers.dev/support">Crossbound support</a></li><li><a href="https://crossbound.simplykiwi.workers.dev/privacy">Crossbound privacy</a></li></ul>
<p>© ${new Date().getFullYear()} SimplyKiwi LLC. App Store, iPhone, iPad and Apple Watch are trademarks of Apple Inc.</p>
</footer>
</body>
</html>
`;
const icon=(n,r='')=>`<img class="icon" src="${r}img/${n}.jpg" alt="" width="400" height="400">`;
const cell=(n,label,href)=>`<a href="${href}">${icon(n)}<span>${label}</span></a>`;
const shot=(n,alt)=>`<img src="img/crossbound-${n}.jpg" alt="${alt}" width="620" height="1347" loading="lazy">`;
const row=(id,name,kind,text,link='')=>`<article class="row" id="${id}">${icon(id)}<h3>${name}</h3><p class="kind">${kind}</p><p class="body">${text}</p>${link}</article>`;
const store=(n,u)=>`<a class="btn" href="${u}" aria-label="View ${n} on the App Store">View on the App Store</a>`;

fs.writeFileSync('index.html',page({tab:'home',title:'SimplyKiwi: iPhone apps by Bradford Chessin',
desc:'SimplyKiwi makes iPhone apps. Founded by Bradford Chessin. Crossbound and Stamped are coming soon.',body:`
<header class="wrap hero">
<div>
<p class="brand"><img src="img/kiwi.svg" alt="" width="38" height="38">SimplyKiwi</p>
<h1>iPhone apps by Bradford Chessin</h1>
<p class="lede">SimplyKiwi is the app company <a href="about/">Bradford</a> founded. Two new apps are on the way: Crossbound and Stamped.</p>
</div>
<div class="phone">
<div class="status" aria-hidden="true"><span id="clock">9:41</span><i></i><svg viewBox="0 0 27 13"><path d="M4 0h17a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4zm22 4.500v4c.7-.3 1-1.100 1-2s-.3-1.700-1-2z"/></svg></div>
<div class="widgets">
<a class="widget" href="#crossbound">${icon('crossbound')}<b>Crossbound</b><span>Live 3D map of New York transit</span><span class="when">Coming soon</span></a>
<a class="widget" href="#stamped">${icon('stamped')}<b>Stamped</b><span>Everywhere you’ve been, from your photos</span><span class="when">Coming soon</span></a>
</div>
<div class="grid" id="home-screen">
${[['snapscanner','SnapScanner','#snapscanner'],['trayner','Trayner','#trayner'],['phoco','PhoCo','#phoco'],['appfall','App Fall','#appfall']].map(a=>cell(...a)).join('\n')}
</div>
</div>
</header>

<section class="feature crossbound" id="crossbound">
<div class="wrap">
<div class="head">${icon('crossbound')}<div><span class="soon">Coming soon</span><h2>Crossbound</h2></div></div>
<p class="tag">Watch New York move.</p>
<p class="body">Subways, trains, buses and ferries glide through a live 3D map of New York and New Jersey. Find yours, ride along with it, and know when to walk out the door.</p>
</div>
<div class="shots" tabindex="0" role="group" aria-label="Crossbound screenshots">
${shot(1,'Crossbound’s 3D map of Midtown Manhattan with live trains and buses')}
${shot(2,'Riding along with a J train on the Williamsburg Bridge')}
${shot(6,'The next trains at Times Square, with the walk counted')}
${shot(5,'An E train followed through its tunnel')}
${shot(3,'A bus on Staten Island with its next turn marked')}
${shot(8,'The map at night')}
</div>
<div class="wrap">
<ul class="points">
<li><b>See your train coming</b><span>Trains, buses and boats travel their real tracks, streets and water.</span></li>
<li><b>Leave at the right minute</b><span>The next departures near you, with the walk already counted.</span></li>
<li><b>Both sides of the Hudson</b><span>Subway, PATH, NJ Transit, LIRR, Metro-North, ferries, buses and bike share.</span></li>
</ul>
<p class="fine">Free, with no account and no ads. For iPhone, iPad and Apple Watch. Crossbound is independent and isn’t made, endorsed or sponsored by any transit agency. Some positions and times are estimates.</p>
</div>
</section>

<section class="feature stamped wrap" id="stamped">
<div class="head">${icon('stamped')}<div><span class="soon">Coming soon</span><h2>Stamped</h2></div></div>
<p class="tag">Your photos already know where you’ve been.</p>
<p class="body">Stamped counts the countries, US states and major cities you’ve visited, using the location saved with each photo. It’s PhoCo, rebuilt from the ground up with a new name.</p>
<ul class="points">
<li><b>Nothing to type in</b><span>It reads your photo library and fills in your travels. You can add places by hand too.</span></li>
<li><b>Trips, sorted out</b><span>Separate visits and trips away from home, both domestic and international.</span></li>
<li><b>Your photos stay yours</b><span>They’re never uploaded.</span></li>
</ul>
<p class="fine">For iPhone, iPad and Apple Watch.</p>
</section>

<div class="wrap">
<section class="list">
<h2>On the App Store</h2>
<div class="rows">
${row('snapscanner','SnapScanner','Text scanner','Take a picture of a page and get text you can copy, edit and share. SnapScanner finds the edges, crops the photo and reads the words in 38 languages, so you don’t have to type them out.',store('SnapScanner','https://apps.apple.com/us/app/snapscanner/id486512712'))}
${row('trayner','Trayner','Fitness tracker','Plan a workout, learn the moves and log it all in one place. Trayner has more than 220 exercises with pictures and GIFs, tracks runs and bike rides, logs food, and works with Apple Health.',store('Trayner','https://apps.apple.com/us/app/trayner/id1161184846'))}
</div>
</section>

<section class="list">
<h2>Previous apps</h2>
<p>No longer on the App Store, but still part of the story.</p>
<div class="rows">
${row('phoco','PhoCo','Photo country logger, 2018','PhoCo went through your photo library and colored in a map of every country and US state you’d been to. The idea lives on in <a href="#stamped">Stamped</a>.')}
${row('appfall','App Fall: The Game','Arcade game, 2012','The year is 2050, apps have taken over the world, and Mr. Phoney is the last phone alive. Players kept him on the falling apps, collected coins and power-ups, and hunted for hidden achievements.')}
</div>
</section>

<a class="founder" href="about/"><img src="img/bradford-small.jpg" alt="" width="340" height="340"><div><b>Bradford Chessin</b><span>Founder of SimplyKiwi, iOS engineer and foundation trustee. <u>About Bradford</u></span></div></a>
</div>
<script>
const c=document.getElementById('clock'),t=()=>c.textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/ ?[AP]M/,'');t();setInterval(t,10000);
</script>`}));

const yr=(y,n,name,t)=>`<li><time>${y}</time>${icon(n,'../')}<div><b>${name}</b><span>${t}</span></div></li>`;
fs.writeFileSync('about/index.html',page({tab:'about',root:'../',path:'about/',title:'About Bradford Chessin, founder of SimplyKiwi',
desc:'Bradford Chessin is the founder of SimplyKiwi, an iOS engineer and a trustee of the Buddy Poole Foundation.',body:`
<div class="wrap about">
<div class="side">
<div class="poster"><img src="../img/bradford.jpg" alt="Bradford Chessin in a tuxedo in front of a Christmas tree" width="760" height="950"><div><h1>Bradford Chessin</h1><p>Founder, SimplyKiwi</p></div></div>
<div class="actions"><a href="${DEV}">${I.apps}App Store</a><a href="https://github.com/bchessin">${I.code}GitHub</a><a href="https://buddypoolefoundation.com/people/">${I.heart}Foundation</a></div>
</div>
<div>
<div class="bio">
<p>Bradford Chessin is an iOS engineer and the founder of SimplyKiwi, where he has been making iPhone apps since 2010.</p>
<p>His apps have scanned printed pages into text, coached workouts, mapped people’s travels from their photos and starred a phone named Mr. Phoney. Next up are <a href="../#crossbound">Crossbound</a>, a live 3D transit map of New York and New Jersey, and <a href="../#stamped">Stamped</a>, a travel log that fills itself in.</p>
<p>Outside SimplyKiwi, his engineering career has included Block, working on Square’s tools for small businesses, and Capital One, where he was a mobile tech lead. He is a graduate of the University of Maryland.</p>
<p>Bradford is also a trustee of the <a href="https://buddypoolefoundation.com">Buddy Poole Foundation</a>, his family’s grant-making nonprofit. It was established in 2007 in Tenafly, New Jersey, and supports causes such as healthcare, animal welfare, conservation and children’s charities. He built its website and its social media presence.</p>
</div>
<dl class="fields">
<div><dt>Company</dt><dd>SimplyKiwi LLC, founder</dd></div>
<div><dt>Work</dt><dd>iOS engineering, including Block (Square) and Capital One</dd></div>
<div><dt>School</dt><dd>University of Maryland</dd></div>
<div><dt>Giving</dt><dd><a href="https://buddypoolefoundation.com">Buddy Poole Foundation</a>, trustee</dd></div>
<div><dt>Fitness</dt><dd><a href="https://bchessin.github.io/">HIIT and Zumba coaching</a></dd></div>
</dl>
<section class="list">
<h2>App by app</h2>
<ul class="years">
${yr('Soon','crossbound','Crossbound','Live 3D transit map')}
${yr('Soon','stamped','Stamped','Countries, states and cities from your photos')}
${yr('2018','phoco','PhoCo','The first version of the idea behind Stamped')}
${yr('2017','trayner','Trayner','Workouts, runs, rides and food in one place')}
${yr('2012','appfall','App Fall: The Game','His first iPhone game')}
${yr('2011','snapscanner','SnapScanner','Printed pages into text')}
</ul>
</section>
</div>
</div>`}));

fs.writeFileSync('404.html',page({root:'/simplykiwi/',title:'Page not found: SimplyKiwi',desc:'This page doesn’t exist.',body:`
<div class="wrap lost"><img src="/simplykiwi/img/kiwi.svg" alt="" width="150" height="150"><h1>There’s no page here</h1><p>The link may be old or mistyped.</p><a class="btn" href="/simplykiwi/">Go to the home page</a></div>`}));
fs.writeFileSync('site.webmanifest',JSON.stringify({name:'SimplyKiwi',short_name:'SimplyKiwi',start_url:'./',display:'standalone',background_color:'#f4f8e8',theme_color:'#a6cf47',icons:[{src:'img/touch.png',sizes:'512x512',type:'image/png'}]},null,1));
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url><url><loc>${SITE}about/</loc></url></urlset>\n`);
fs.writeFileSync('.nojekyll','');
