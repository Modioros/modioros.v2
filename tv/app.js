{
const $=i=>document.getElementById(i),P='#F2EADB',B='#2E36C9',O='#FF6A3D',Y='#FFC93C',I='#1B1E5E',TOTAL=137;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CH=[];WORLDS.forEach(([w,k,t])=>t.split('\n').forEach(l=>{const[n,s,d,e]=l.split('|');CH.push({n,s,d,e,w,k:n==='Mo Academia'?'learn':k})}));
const REAL=CH.length,GAMES={'Mo TV':door,'Mo Academia':academy,'Modioros Arcade':run};
const KEY='mo-tv';let S={c:1,seen:[],pick:[],best:0,xp:{}};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let stop=()=>{};
const title=n=>n<=REAL?CH[n-1].n:'';

/* Mo */
const arm=(a,b,x,y,c)=>{const q=`M ${a} ${b} Q ${(a+x)/2+(x>a?18:-18)} ${(b+y)/2+10} ${x} ${y}`;return `<path d="${q}" stroke="${B}" stroke-width="60" stroke-linecap="round" fill="none"/><path d="${q}" stroke="${c}" stroke-width="46" stroke-linecap="round" fill="none"/><circle cx="${x}" cy="${y}" r="26" fill="${P}" stroke="${B}" stroke-width="6"/>`};
function mo(k,top=O){const s=`stroke="${B}" stroke-width="6"`;
return `<rect x="-58" y="-214" width="44" height="214" rx="14" fill="${I}"/><rect x="14" y="-214" width="44" height="214" rx="14" fill="${I}"/>${arm(-108,-418,-150,-232,top)}<path d="M-118-432Q-130-300-112-196L112-196Q130-300 118-432Q0-474-118-432Z" fill="${top}" ${s}/><path d="M-64-292H64L74-232H-74Z" fill="none" ${s}/><circle cx="-62" cy="-388" r="22" fill="${Y}" ${s}/><rect x="-26" y="-478" width="52" height="50" fill="${P}" ${s}/>${arm(108,-418,172,-560,top)}<ellipse cx="-106" cy="-556" rx="18" ry="26" fill="${P}" ${s}/><ellipse cx="106" cy="-556" rx="18" ry="26" fill="${P}" ${s}/><ellipse cy="-560" rx="108" ry="116" fill="${P}" ${s}/><path d="M-104-585Q-112-694 0-694Q112-694 104-585Q92-640 44-642Q0-630-44-642Q-92-640-104-585Z" fill="${B}"/><ellipse cx="-40" cy="-560" rx="15" ry="21" fill="${B}"/><ellipse cx="40" cy="-560" rx="15" ry="21" fill="${B}"/><circle cx="-35" cy="-569" r="5" fill="${P}"/><circle cx="45" cy="-569" r="5" fill="${P}"/><path d="M-62-610Q-40-626-18-612M18-612Q40-626 62-610" stroke="${B}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-38-514Q0-462 38-514Z" fill="${B}"/>${k==='learn'?`<path d="M-150-690L0-750L150-690L0-630Z" fill="${I}" stroke="${Y}" stroke-width="6"/><path d="M130-690V-610" stroke="${Y}" stroke-width="9"/><circle cx="130" cy="-600" r="14" fill="${Y}"/>`:''}`}
const s6=`stroke="${I}" stroke-width="8" stroke-linejoin="round"`;
const PROP={
tv:`<rect x="-130" y="-190" width="260" height="190" rx="16" fill="${O}" ${s6}/><rect x="-104" y="-166" width="160" height="140" rx="12" fill="${P}" ${s6}/><path d="M-60-280L0-195L70-290" fill="none" ${s6}/><circle cx="94" cy="-136" r="16" fill="${Y}" ${s6}/><circle cx="94" cy="-86" r="16" fill="${Y}" ${s6}/><path d="M-50-136L10-96L-50-56Z" fill="${B}"/>`,
learn:`<rect x="-130" y="-60" width="260" height="60" fill="${O}" ${s6}/><rect x="-110" y="-120" width="230" height="60" fill="${Y}" ${s6}/><rect x="-120" y="-180" width="210" height="60" fill="${P}" ${s6}/><circle cx="0" cy="-220" r="40" fill="${O}" ${s6}/><path d="M0-258Q10-292 34-290" fill="none" ${s6}/>`,
play:`<path d="M-100-170H100Q170-160 160-40Q150 20 95-30L60-65H-60L-95-30Q-150 20-160-40Q-170-160-100-170Z" fill="${Y}" ${s6}/><path d="M-90-140V-80M-120-110H-60" ${s6}/><circle cx="70" cy="-130" r="17" fill="${O}" ${s6}/><circle cx="112" cy="-100" r="17" fill="${B}" ${s6}/>`,
make:`<path d="M-50-280H50L38-230Q130-170 100-70Q84 0 0 0Q-84 0-100-70Q-130-170-38-230Z" fill="${O}" ${s6}/><path d="M-108-140L-60-110L-20-146L20-110L62-146L108-120" fill="none" stroke="${Y}" stroke-width="18"/>`,
move:`<rect x="-190" y="-180" width="220" height="140" fill="${Y}" ${s6}/><path d="M30-140H110L160-84V-40H30Z" fill="${O}" ${s6}/><path d="M56-120H100L130-84H56Z" fill="${P}" ${s6}/><circle cx="-120" cy="-34" r="34" fill="${I}"/><circle cx="96" cy="-34" r="34" fill="${I}"/><circle cx="-120" cy="-34" r="13" fill="${P}"/><circle cx="96" cy="-34" r="13" fill="${P}"/>`,
care:`<path d="M-150 0V-140L0-260L150-140V0Z" fill="${P}" ${s6}/><path d="M-180-125L0-272L180-125" fill="none" stroke="${O}" stroke-width="28"/><path d="M0-30C-110-100-60-180 0-130C60-180 110-100 0-30Z" fill="${O}" ${s6}/>`,
tech:`<path d="M-30 0L0-130L40 0Z" fill="${I}"/><path d="M-130-250Q-120-60 70-80Z" fill="${Y}" ${s6}/><path d="M-30-165L50-240" ${s6}/><circle cx="56" cy="-246" r="18" fill="${O}" ${s6}/><path d="M90-300Q130-260 120-210M120-340Q190-280 170-200" fill="none" stroke="${P}" stroke-width="14" stroke-linecap="round"/>`};
function scene(c,n){const r=n*47%360,bg={tv:[B,O],learn:[Y,O],play:[O,Y],make:[P,Y],move:['#8FC7F2',P],care:[Y,P],tech:[I,B]}[c.k];let rays='';
 if(n%3===0)for(let i=0;i<12;i++)rays+=`<path d="M500 300L${500+900*Math.cos((i*30+r)*Math.PI/180)} ${300+900*Math.sin((i*30+r)*Math.PI/180)}L${500+900*Math.cos((i*30+14+r)*Math.PI/180)} ${300+900*Math.sin((i*30+14+r)*Math.PI/180)}Z" fill="${bg[1]}"/>`;
 else if(n%3===1)rays=[330,250,170].map((a,i)=>`<circle cx="${560+r%120}" cy="250" r="${a}" fill="${i%2?bg[0]:bg[1]}"/>`).join('');
 else for(let i=0;i<7;i++)rays+=`<path d="M${i*190-260} 620L${i*190} 0h80L${i*190-180} 620Z" fill="${bg[1]}"/>`;
 const top=[O,Y,'#8FC7F2',P][n%4];
 return `<svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mo on channel ${n}, ${esc(c.n)}"><rect width="1000" height="620" fill="${bg[0]}"/>${rays}<path d="M0 520Q500 ${470+n%5*12} 1000 520V620H0Z" fill="${c.k==='tech'?O:B}"/><g transform="translate(${n%2?400:610} 545) scale(.62)"><g class="bob">${mo(c.k,top)}</g></g><g transform="translate(${n%2?640:370} 545) scale(.9)">${PROP[c.k]}</g></svg>`}

function snow(){const c=document.createElement('canvas');c.width=200;c.height=124;const g=c.getContext('2d'),d=g.createImageData(200,124);let on=1,t;
 const f=()=>{for(let i=0;i<d.data.length;i+=4){const v=Math.random()<.5;d.data[i]=v?242:27;d.data[i+1]=v?234:30;d.data[i+2]=v?219:94;d.data[i+3]=255}g.putImageData(d,0,0);if(on&&!still)t=setTimeout(f,90)};f();c.className='snow';return[c,()=>{on=0;clearTimeout(t)}]}

function show(n,first){stop();stop=()=>{};n=((n-1)%TOTAL+TOTAL)%TOTAL+1;S.c=n;if(!S.seen.includes(n))S.seen.push(n);save();
 const x=$('scr');x.innerHTML='';const real=n<=REAL,c=CH[n-1];
 if(real)x.innerHTML=scene(c,n);else{const[s,q]=snow();x.append(s);stop=q}
 x.insertAdjacentHTML('beforeend',`<div class="bug d">${n}</div><div class="nm d">${esc(title(n)||'Open channel')}</div>`);
 $('num').textContent=n;info(n);hud();if(!first)guide()}
function hud(){$('ft').textContent=`${S.seen.length} of ${TOTAL} channels found`;$('fb').style.width=S.seen.length/TOTAL*100+'%'}
function info(n){const c=CH[n-1],g=c&&GAMES[c.n],l=c&&LINKS[c.n],on=S.pick.includes(n);
 $('info').innerHTML=c?`<div><h2>${esc(c.n)}</h2><span class="tag">Channel ${n}</span><span class="tag">${c.s}</span><p>${esc(c.d)}</p><div class="act">${g?'<button class="hot" id="pl">Play this channel</button>':''}<button id="gr">${on?'Drop from my top three':'Add to my top three'}</button></div><p id="gm" role="status"></p></div><div><h3>The show</h3><p>${esc(c.e)}</p></div><div><h3>${l?'Go there':'Coming up'}</h3><p>${l?`<a href="${l[1]}">${l[0]}</a>`:g?'Press Play and this screen turns into a game.':'Nothing to open yet. Stay tuned.'}</p></div>`
 :`<div><h2>This channel is still snowing</h2><span class="tag">Channel ${n}</span><span class="tag">Open</span><p>Nothing airs here yet. What would you put on it?</p></div><div><h3>Pitch a channel</h3><p><a href="mailto:modioros@icloud.com?subject=A%20show%20for%20channel%20${n}">Email Mo your idea</a> at modioros@icloud.com. Say who it's for.</p></div><div><h3>Or build it yourself</h3><p><a href="../build/">Answer three questions</a> and leave with a plan.</p></div>`;
 if(g)$('pl').onclick=()=>{stop();stop=()=>{};g();$('scr').scrollIntoView({block:'nearest'})};
 if(c)$('gr').onclick=()=>{if(on)S.pick=S.pick.filter(p=>p!==n);else if(S.pick.length>2){$('gm').textContent='All three slots are taken. Cancel one first.';return}else S.pick.push(n);save();info(n);slots();guide()}}
function slots(){$('slots').innerHTML=[0,1,2].map(i=>{const n=S.pick[i],c=CH[n-1];return c?`<div class="slot"><h3>${esc(c.n)}</h3><p>${esc(c.e)}</p><button data-x="${n}">Cancel</button></div>`:`<div class="slot e"><p>Open slot</p></div>`}).join('')}
$('slots').onclick=e=>{const n=+e.target.dataset.x;if(n){S.pick=S.pick.filter(p=>p!==n);save();slots();info(S.c);guide()}};
[...new Set(CH.map(c=>c.s))].sort().forEach(s=>$('st').add(new Option(s,s)));
function guide(){const q=$('q').value.trim().toLowerCase(),f=$('st').value;let h='',hits=0;
 WORLDS.forEach(([w])=>{const r=CH.map((c,i)=>[c,i+1]).filter(([c])=>c.w===w&&(!f||c.s===f)&&(c.n+' '+c.d).toLowerCase().includes(q));hits+=r.length;if(r.length)h+=`<div class="grp"><h3>${w}</h3><div class="cells">${r.map(([c,n])=>`<button data-n="${n}" class="${S.pick.includes(n)?'pk':S.seen.includes(n)?'on':''}"><b>${n}</b>${esc(c.n)}</button>`).join('')}</div></div>`});
 if(!f&&!q){h+=`<div class="grp"><h3>Open channels</h3><p class="gap">Tap one to pitch what should air there.</p><div class="cells op">`;for(let n=REAL+1;n<=TOTAL;n++)h+=`<button data-n="${n}"><b>${n}</b></button>`;h+='</div></div>'}
 $('list').innerHTML=h||'<p>Nothing matches. Try a shorter word or another status.</p>'}
$('q').oninput=$('st').onchange=guide;
$('list').onclick=e=>{const b=e.target.closest('[data-n]');if(b){show(+b.dataset.n);$('scr').scrollIntoView({block:'center'})}};
$('up').onclick=()=>show(S.c+1);$('dn').onclick=()=>show(S.c-1);
$('rnd').onclick=()=>{const u=CH.map((c,i)=>i+1).filter(n=>!S.seen.includes(n)),p=u.length?u:CH.map((c,i)=>i+1).filter(n=>n!==S.c);show(p[Math.random()*p.length|0])};
$('go').onsubmit=e=>{e.preventDefault();const n=parseInt($('gon').value);if(n>=1&&n<=TOTAL)show(n);$('gon').value=''};
$('copy').onclick=async()=>{const t='My Mo TV top three:\n'+(S.pick.map(n=>`- ${CH[n-1].n} (channel ${n})`).join('\n')||'- none yet')+'\n\nPick yours: https://modioros.com/tv/';
 try{await navigator.clipboard.writeText(t);$('cm').textContent='Copied.';$('ct').hidden=true}catch(e){$('ct').hidden=false;$('ct').value=t;$('ct').select();$('cm').textContent='Select the text below and copy it.'}};
const panel=h=>{$('scr').innerHTML=`<div class="game">${h}</div>`;const q=$('scr').querySelector('[data-quit]');if(q)q.onclick=()=>show(S.c)};
const quit='<button data-quit>Back to TV</button>';
/* Mo TV: cold open */
function door(){const A=['the site went down at 2:14 a.m.','the model would not balance','a student needed a ride home','the vase cracked in the kiln','the pickup game ran long','the order came in the wrong language'],
 D=[['Banker Mo','suit still on, coffee older than the deal'],['Pottery Mo','selling one vase for $3 billion'],['Chef Mo','one burner, three stars'],['Shuttle Mo','driving students between planets'],['Hoops Mo','the rim is on a moon'],['Professor Mo','who grades everyone, including the dog']],
 L=['move the doors before you flip the switch','a number and a date beat a big speech','ask one real person before building ten rooms','finish the verse you already started','small and shipped beats huge and parked','rest counts as a move'],
 T=['The Algorithm wants a cut.','His AI hits the Token Wall mid-sentence.','The quest board refuses any card without a number and a date.','Both Mos claim the same parking spot.','The pan will not stop flipping.','Nobody can agree who is the original.'];
 const r=a=>a[Math.random()*a.length|0];let a=0;
 const pick=()=>{panel(`<h2>What really happened today?</h2><p>Every episode starts with a real moment.</p><div class="opts">${A.map((x,i)=>`<button data-a="${i}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div><div class="row">${quit}</div>`);$('scr').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{a=+b.dataset.a;doors()})};
 const doors=()=>{panel(`<h2>A card closes. Pick a door.</h2><svg viewBox="0 0 600 250" class="doors">${[0,1,2].map(i=>`<g data-d="${i}" tabindex="0" role="button" aria-label="Door ${i+1}"><rect x="${40+i*190}" y="10" width="140" height="230" fill="${[O,B,Y][i]}" stroke="${I}" stroke-width="8"/><rect x="${62+i*190}" y="34" width="96" height="76" fill="none" stroke="${I}" stroke-width="5"/><rect x="${62+i*190}" y="130" width="96" height="86" fill="none" stroke="${I}" stroke-width="5"/><circle cx="${164+i*190}" cy="126" r="9" fill="${P}" stroke="${I}" stroke-width="5"/></g>`).join('')}</svg><div class="row">${quit}</div>`);$('scr').querySelectorAll('[data-d]').forEach(b=>{b.onclick=ep;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ep()}}})};
 const ep=()=>{const d=r(D),u=1+Math.random()*99|0;panel(`<div class="uni"><svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="200" fill="${[B,O,Y][u%3]}"/><circle cx="300" cy="130" r="120" fill="${[O,Y,P][u%3]}"/><rect x="255" y="15" width="90" height="170" fill="${I}"/><rect x="264" y="24" width="72" height="161" fill="${P}"/><g transform="translate(160 190) scale(.23)">${mo('tv',O)}</g><g transform="translate(440 190) scale(-.23 .23)">${mo('tv','#8FC7F2')}</g></svg></div><h2>Universe ${u}: ${d[0]}</h2><p><b>Cold open.</b> Back home, ${A[a]}. Mo closes the card and steps through.</p><p><b>Other side.</b> He meets ${d[0]}: ${d[1]}.</p><p><b>Trouble.</b> ${r(T)}</p><p><b>Back home.</b> The lesson: ${r(L)}.</p><div class="row"><button class="hot" id="ag">Another door</button><button id="nw">New moment</button>${quit}</div>`);$('ag').onclick=ep;$('nw').onclick=pick};pick()}
/* Mo Academia */
function academy(){const names=Object.keys(CLASSES),done=names.filter(n=>S.xp[n]===5).length;
 panel(`<h2>${done===5?'Graduated. All five classes perfect.':'Pick a class'}</h2><p>Five questions each. Get all five right in every class to graduate.</p><div class="opts">${names.map((n,i)=>`<button data-k="${i}" class="${S.xp[n]===5?'ok':''}">${n}<br><small>${S.xp[n]==null?'Not taken yet':'Best: '+S.xp[n]+' of 5'}</small></button>`).join('')}</div><div class="row">${quit}</div>`);
 $('scr').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const n=names[+b.dataset.k];let i=0,sc=0;
  const ask=()=>{const q=CLASSES[n][i],o=[1,2,3].map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);panel(`<p>${n}, question ${i+1} of 5</p><h2>${q[0]}</h2><div class="opts">${o.map(v=>`<button data-v="${v}">${q[v]}</button>`).join('')}</div><p id="why" role="status"></p><div class="row" id="rw">${quit}</div>`);
   const bs=$('scr').querySelectorAll('[data-v]');bs.forEach(x=>x.onclick=()=>{const ok=x.dataset.v==='1';if(ok)sc++;bs.forEach(z=>{z.disabled=true;if(z.dataset.v==='1')z.classList.add('ok')});if(!ok)x.classList.add('no');$('why').textContent=(ok?'Right. ':'Not this time. ')+q[4];$('rw').insertAdjacentHTML('afterbegin',`<button class="hot" id="nx">${i<4?'Next question':'See my score'}</button>`);$('nx').onclick=()=>{i++;i<5?ask():end()};$('nx').focus({preventScroll:true});$('nx').scrollIntoView({block:'nearest'})})};
  const end=()=>{S.xp[n]=Math.max(S.xp[n]||0,sc);save();panel(`<h2>${sc} of 5 in ${n}</h2><p>${sc===5?'Perfect score. That class is done.':sc>2?'Solid. One more pass gets you there.':'Good first look. The answers stick faster the second time.'}</p><div class="row"><button class="hot" id="rt">Back to classes</button>${quit}</div>`);$('rt').onclick=academy};ask()})}
/* Token Wall Run */
function run(){const x=$('scr');x.innerHTML=`<canvas id="cv" tabindex="0" aria-label="Token Wall Run. Press space or tap to jump."></canvas><div class="row corner">${quit}</div>`;x.querySelector('[data-quit]').onclick=()=>show(S.c);
 const c=$('cv'),g=c.getContext('2d'),W=c.clientWidth<500?480:720,H=c.clientHeight/c.clientWidth*W,dpr=Math.min(2,devicePixelRatio||1);c.width=c.clientWidth*dpr;c.height=c.clientHeight*dpr;const k=c.width/W,gy=H-70;
 let y,v,ob,t,sc,st='ready',raf,last=0,coins;
 const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="380" viewBox="-200 -720 400 760">${mo('play')}</svg>`);
 const reset=()=>{y=0;v=0;ob=[];coins=[];t=0;sc=0;st='go'};reset();st='ready';
 const jump=()=>{if(st!=='go'){reset();return}if(y===0)v=760};
 c.onpointerdown=e=>{e.preventDefault();c.focus({preventScroll:true});jump()};c.onkeydown=e=>{if(e.key===' '||e.key==='ArrowUp'){e.preventDefault();if(!e.repeat)jump()}};c.focus({preventScroll:true});
 const txt=(s,X,Y2,z,f,al='left')=>{g.font=`${z}px Anton,Impact,sans-serif`;g.textAlign=al;g.fillStyle=f;g.fillText(s,X,Y2)};
 const loop=n=>{const d=Math.min(.033,(n-last)/1000||0);last=n;
  if(st==='go'){t+=d;const sp=270+t*9;v-=2000*d;y=Math.max(0,y+v*d);if(y===0&&v<0)v=0;sc+=d*10;
   const l=ob[ob.length-1];if(!l||l.x<W-l.gap){const h=44+Math.random()*34;ob.push({x:W+40,h,gap:330+Math.random()*230});if(Math.random()<.6)coins.push({x:W+58,y:h+95})}
   ob.forEach(o=>o.x-=sp*d);coins.forEach(o=>o.x-=sp*d);ob=ob.filter(o=>o.x>-60);coins=coins.filter(o=>{if(Math.abs(o.x-115)<38&&Math.abs(o.y-y-50)<62){sc+=25;return 0}return o.x>-40});
   if(ob.some(o=>o.x<138&&o.x+38>94&&y<o.h-6)){st='over';S.best=Math.max(S.best,sc|0);save()}}
  g.setTransform(k,0,0,k,0,0);g.fillStyle=Y;g.fillRect(0,0,W,H);g.fillStyle=O;g.beginPath();g.arc(W*.74,gy-60,130,0,7);g.fill();g.fillStyle='#8FC7F2';for(let i=0;i<9;i++){const X=((i*110-t*60)%990+990)%990-130,h=60+i*53%110;g.fillRect(X,gy-h,82,h)}g.fillStyle=B;g.fillRect(0,gy,W,H);
  ob.forEach(o=>{g.fillStyle=I;g.fillRect(o.x,gy-o.h,38,o.h);for(let q=0;q+18<o.h;q+=22){g.fillStyle=P;g.beginPath();g.arc(o.x+19,gy-q-13,8,0,7);g.fill()}});
  coins.forEach(o=>{g.fillStyle=P;g.strokeStyle=I;g.lineWidth=4;g.beginPath();g.arc(o.x,gy-o.y,14,0,7);g.fill();g.stroke()});
  if(im.complete&&im.naturalWidth)g.drawImage(im,80,gy-y-118+(st==='go'&&y===0?Math.sin(t*22)*2.5:0),66,125);
  txt(`${sc|0}`,18,44,34,I);txt(`Best ${S.best}`,18,70,18,I);
  if(st!=='go'){g.fillStyle=P;g.fillRect(W/2-240,H/2-95,480,112);g.strokeStyle=I;g.lineWidth=5;g.strokeRect(W/2-240,H/2-95,480,112);txt(st==='over'?'You hit the Token Wall':'Token Wall Run',W/2,H/2-45,36,B,'center');txt(st==='over'?'Tap or press space to run again':'Tap or press space to jump',W/2,H/2-8,21,I,'center')}
  raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);stop=()=>cancelAnimationFrame(raf)}

show(S.c,1);slots();guide();
}
