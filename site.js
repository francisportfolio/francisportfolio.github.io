/* PROJECTS. The key is also the still's file name in img/.
   drive = the ID in a Google Drive link (shared as "Anyone with the link"), or file = a video kept beside the page,
   or yt = the ID in a YouTube link, or link = any other page (opens in a new tab). views = the count to show (last checked 28 December 2026).
   then = the following parts of a long film that is split into several files.
   tall = vertical video. loop = short silent preview in video/. */
const projects={
 'rick-right':{title:'Every Time Rick Was Right',kind:'YouTube',views:'1.3 million views',text:'TheMortification',yt:'oxDzZ0QfBN8',loop:'rick-right-loop'},
 'rick-levels':{title:'7 Levels of Smartness in Rick and Morty',kind:'YouTube',views:'1.1 million views',text:'TheMortification',yt:'BoW6FVoOpXM',loop:'rick-levels-loop'},
 'leonard-penny':{title:'The Entire Story of Leonard and Penny',kind:'YouTube',views:'64,000 views',text:'Sitcom Science',yt:'k3vWkLS7djc',loop:'leonard-penny-loop'},
 'ss-mayweather':{title:'Can They Really Force Floyd Mayweather Into Bankruptcy?',kind:'Documentary',text:'Simple Scandals',yt:'weGQpr7hd44',loop:'ss-mayweather-loop'},
 'ss-burger':{title:'MrBeast Went to Court to Kill His Own Burger',kind:'Documentary',text:'Simple Scandals',link:'https://www.youtube.com/@SimpleScandals',loop:'ss-burger-loop'},
 'campus':{title:'Campus film',kind:'Event film',text:'A graduate walking her campus, cut from ground and drone footage with a retro camcorder chapter.',file:'video/campus-1.mp4',then:['video/campus-2.mp4','video/campus-3.mp4'],loop:'campus-loop'},
 'kairos':{title:'Kairos café grand opening',kind:'Event film',text:'One minute of food, coffee, live music and the opening night crowd.',file:'video/kairos.mp4',loop:'kairos-loop'},
 'musik':{title:'National Star at Musik Manila',kind:'Product',text:'Booth highlights from the audio expo.',file:'video/musik.mp4',loop:'musik-loop'},
 'mics':{title:'Mics and mixers',kind:'Product',text:'Product showcase for National Star.',file:'video/mics.mp4',loop:'mics-loop'},
 'power-amp':{title:'Power amplifiers',kind:'Product',tall:1,text:'Vertical showcase for National Star.',file:'video/power-amp.mp4',loop:'power-amp-loop'},
 'pickleball':{title:'Pickleball Highlights',kind:'Event film',tall:1,text:'Fast cuts, glowing effects and a crowd at The Pickle Ground.',file:'video/pickleball.mp4',loop:'pickleball-loop'},
 'party':{title:'Party speakers',kind:'Product',tall:1,text:'Vertical showcase for National Star.',drive:'1oXWe2K4a2hIXmV7aOjiHx7qsdtRB61s0',phone:['video/party.mp4'],loop:'party-loop'},
 'speakers':{title:'Speaker sets',kind:'Product',tall:1,text:'Vertical showcase for National Star.',drive:'1au4UqCOV-KynvQH3TDZh_7-HoiHRl4hE',phone:['video/speakers.mp4'],loop:'speakers-loop'},
 'bike-sell':{title:'Bike vlog: the sale',kind:'Vlog',tall:1,text:'A five-minute captioned story of selling a road bike.',file:'video/bike-flip.mp4',loop:'bike-sell-loop'},
 'bike-buy':{title:'Bike vlog: the buy',kind:'Vlog',tall:1,text:'Meeting the seller, closing the deal and the road home.',file:'video/bike-buy.mp4',loop:'bike-buy-loop'},
 'reel-tent':{title:'Sponsored reel: tent',kind:'Reel',tall:1,text:'Temu sponsorship with an on-screen budget.',file:'video/reel-tent.mp4',loop:'reel-tent-loop'},
 'reel-sofa':{title:'Sponsored reel: sofa, tent and tablet',kind:'Reel',tall:1,text:'A longer Temu unboxing with captions throughout.',file:'video/reel-sofa.mp4',loop:'reel-sofa-loop'},
 'boxing':{title:'Boxing story',kind:'Sports',text:'Researched, sourced and synced to narration.',file:'video/boxing.mp4',loop:'boxing-loop'},
 'basketball':{title:'Basketball story',kind:'Sports',text:'Key plays cut to the voice-over, with effects and cleaned-up audio.',file:'video/basketball.mp4',loop:'basketball-loop'},
 'podcast-long':{title:'Podcast episode',kind:'Podcast',text:'Raw footage shaped into a full episode, with zooms to keep it moving.',drive:'1b1EfqUxc7drH9hayCB-f7cCYybswMWBy',phone:['video/podcast-long-1.mp4','video/podcast-long-2.mp4'],loop:'podcast-long-loop'},
 'podcast-short':{title:'Podcast short',kind:'Podcast',tall:1,text:'One key moment, with a hook and subtitles.',file:'video/podcast-short.mp4',loop:'podcast-short-loop'}
};
const el=i=>document.getElementById(i);
const playIcon='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 1l15 9-15 9z"/></svg>';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Attributes that make any link play a project */
const watch=id=>{const p=projects[id];return `data-play="${id}" href="${p.link||p.file||(p.yt?`https://www.youtube.com/watch?v=${p.yt}`:'')||`https://drive.google.com/file/d/${p.drive}/view`}" target="_blank" rel="noopener"`};
const loopTag=id=>`<video src="video/${projects[id].loop}.mp4" poster="img/${id}.jpg" muted loop playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>`;

document.body.insertAdjacentHTML('beforeend','<dialog id="dlg" aria-labelledby="dt"><header><span id="dt"></span><button id="dx" type="button">Close</button></header><div id="df"></div></dialog>');
/* Plays inside the page. Inside a frame that blocks other sites, Drive and YouTube videos open in a new tab instead. */
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-play]');
 if(!a||e.ctrlKey||e.metaKey)return;
 const id=a.dataset.play;let p=projects[id];
 /* Phones play these from the site itself, because Google's player doesn't fit a phone */
 if(p.phone&&matchMedia('(max-width:760px),(max-height:500px)').matches)p={...p,file:p.phone[0],then:p.phone[1]&&p.phone.slice(1),drive:''};
 if(p.link||!p.file&&window.self!==window.top)return;
 e.preventDefault();
 el('dt').textContent=p.title;el('dlg').className=p.tall?'tall':'';
 el('dlg').showModal();
 el('df').innerHTML=p.file?`<video src="${p.file}" poster="img/${id}.jpg" controls autoplay playsinline></video>`:`<iframe src="${p.yt?`https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&rel=0`:`https://drive.google.com/file/d/${p.drive}/preview`}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen" title="${p.title}"></iframe>`;
 if(p.then)playParts(p,[p.file,...p.then]);
});
/* A long film in several files: each part starts when the one before it ends */
function playParts(p,list){
 const v=el('df').querySelector('video');let n=0;
 const bar=document.createElement('div');bar.className='parts';
 bar.innerHTML=list.map((_,i)=>`<button type="button">Part ${i+1}</button>`).join('');
 const mark=()=>[...bar.children].forEach((b,i)=>b.setAttribute('aria-current',i===n));
 const go=i=>{n=i;v.removeAttribute('poster');v.src=list[n];v.play().catch(()=>{});mark()};
 [...bar.children].forEach((b,i)=>b.onclick=()=>go(i));
 v.onended=()=>{if(n<list.length-1)go(n+1)};
 el('df').append(bar);mark();
}
el('dx').onclick=()=>el('dlg').close();
el('dlg').onclick=e=>{if(e.target===el('dlg'))el('dlg').close()};
el('dlg').onclose=()=>{if(!el('dlg').open)el('df').innerHTML=''};
el('copy').onclick=async()=>{const b=el('copy');try{await navigator.clipboard.writeText('francis.mapa.creative@gmail.com');b.textContent='Copied'}catch{b.textContent='Select it to copy'}setTimeout(()=>b.textContent='Copy email',2000)};

/* PHONE OPENING: paints the opening video, tiny and blurred, behind itself. Only runs on upright phones while the top of the page is in view */
{
 const v=el('open'),phone=matchMedia('(max-width:760px) and (orientation:portrait)');
 const c=document.createElement('canvas');c.className='glow';c.width=16;c.height=28;c.setAttribute('aria-hidden','true');
 v.after(c);
 const g=c.getContext('2d');let seen=true;
 const paint=()=>{if(phone.matches&&v.readyState>1)g.drawImage(v,0,0,16,28)};
 new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(c.parentNode);
 setInterval(()=>{if(seen&&!v.paused&&!document.hidden)paint()},100);
 ['loadeddata','seeked','pause'].forEach(n=>v.addEventListener(n,paint));
 phone.addEventListener('change',paint);paint();
}