(()=>{
const R='#ff4d2e',L='#b7a4ff',B='#ffd66b',G='#0c4a3e',I='#1c1233',W='#fffdf8',K='#ffc2d4',PK='#ff5fa5';
const COMMA='M0,-50A50,50 0 0 1 50,0C50,55 12,98 -46,118C-20,94 -8,72 -5,49.7A50,50 0 0 1 0,-50Z';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
// d: dot, c: comma (x,y = centre of its head, r = head radius). h = how it moves when the dot lands
const d=(x,y,r,f,h='',m='m')=>`<circle class="k ${m}" cx="${x}" cy="${y}" r="${r}" fill="${f}" style="--h:${h||'none'}"/>`;
const c=(x,y,r,f,h='',m='m',cl='k')=>`<g transform="translate(${x} ${y}) scale(${r/50})" class="${m}"><path class="${cl}" style="--h:${h||'none'}" fill="${f}" d="${COMMA}"/></g>`;
// Every poster misses one dot. z = free area beside or under the title. Returns s: the shapes, at: where the dot belongs
const A={
// a question mark in pieces; it comes together when the dot arrives
7:[K,z=>{const u=Math.min(z.h*1.06,z.w*1.34),q=.205*u,w=.175*u,x=z.cx+.02*u,y=z.cy-.44*u+q+w/2,g=.05*u;
const arc=(a,b,f,dx,dy)=>`<path class="k m" fill="none" stroke="${f}" stroke-width="${w}" transform="translate(${dx*g} ${dy*g})" style="--h:translate(${-dx*g}px,${-dy*g}px)" d="M${x+a[0]*q},${y+a[1]*q}A${q},${q} 0 0 1 ${x+b[0]*q},${y+b[1]*q}"/>`;
return{s:arc([-1,0],[0,-1],R,-1.6,-.2)+arc([0,-1],[1,0],L,.8,-.7)+arc([1,0],[0,1],B,1.5,.9)+`<rect class="k m" x="${x-w/2}" y="${y+q-w/2}" width="${w}" height="${.24*u}" fill="${G}" transform="translate(${-g} ${g*.4})" style="--h:translate(${g}px,${-g*.4}px)"/>`,at:[x,y+q+.29*u,.105*u]}}],
// context: the small dot, surrounded
6:[L,z=>{const u=Math.min(z.w,z.h*1.05),x=z.cx,y=z.cy+.03*u;return{s:d(x,y,z.t?.6*u:Math.min(.6*u,(y-z.y)/1.08-6),K,'scale(1.08)')+d(x,y,.4*u,R,'scale(1.1)','')+d(x,y,.225*u,B,'scale(1.14)',''),at:[x,y,.1*u],over:1}}],
// running out, and one refill
1:[R,z=>{const n=z.w>z.h*3?9:5,m=n==9?1:Math.max(2,Math.min(4,Math.round(z.h/z.w*5))),p=Math.max(20,Math.min(64,innerWidth*.034)),sx=(z.w-2*p)/(n-.06),sy=z.h/m,r=Math.min(sx,sy)*.47,N=n*m;
const X=i=>z.x+z.w-p-r-(z.w-2*p-2*r)/(n-1)*(i%n),Y=i=>z.y+sy*((i/n|0)+.5)-(m==1?z.h*.1:0);return{s:seq(N-1,i=>d(X(i),Y(i),r*(1-.93*i/(N-2)),I,'scale(.8)')),at:[X(N-1),Y(N-1),r]}}],
// attention: every comma turns to the dot
5:[G,z=>{const p=Math.max(20,Math.min(64,innerWidth*.034))*.9,n=Math.max(5,Math.round(z.w/88)),s=(z.w-2*p)/n,m=Math.floor((z.h-p)/s),y0=z.y+(z.h-m*s)/2,x=z.x+p+s*(Math.floor(n*.42)+.5),y=y0+s*(Math.floor(m*.5)+.5),r=s*.62;
return{s:seq(n*m,i=>{const X=z.x+p+s*(i%n+.5),Y=y0+s*((i/n|0)+.5);return Math.hypot(X-x,Y-y)<s*1.1?'':`<path class="eye" data-x="${X}" data-y="${Y}" data-s="${s*.0046}" fill="${(i*7)%11==3?K:L}" d="${COMMA}"/>`}),at:[x,y,r],flat:1}}],
// quote marks: one is mine, one lost its owner
4:[W,z=>{const r=Math.min(z.h/3.5,z.w/3.5),y=z.cy-.66*r,g=r*.16;return{s:c(z.cx+.86*r,y,r,L,`translate(${-7}px,0)`)+`<path transform="translate(${z.cx-.86*r} ${y}) scale(${r/50})" fill="none" stroke="${I}" stroke-width="3" vector-effect="non-scaling-stroke" d="${COMMA}"/>`,at:[z.cx-.86*r,y,r],nohole:1}}],
// nine invited, one came, and it is still moving
2:[L,z=>{const s=Math.min(z.w/3.1,z.h/3.1),r=s*.42;return{s:seq(9,i=>`<circle cx="${z.cx+(i%3-1)*s*1.08}" cy="${z.cy+((i/3|0)-1)*s}" r="${r}" fill="none" stroke="${I}" stroke-width="3"/>`),at:[z.cx,z.cy,r],nohole:1,comma:1}}],
// the one that should have been first
3:[K,z=>{const r=Math.min(z.h*.42,z.w*.36),x=z.x+Math.max(r*.9,z.w*.3),y=z.cy;
// beside a title the line stands above the words and runs off the sheet; under a title it is centred
const q=z.t?Math.max(50,(z.t-z.y)*.41):r*.66,Y=z.t?z.y+(z.t-z.y)*.5:y,g=z.t?q*.82:r*.52,x1=x+r*(z.t?1.02:1.02),n=z.t?Math.ceil((z.W-x1)/g)+1:5;
return{s:seq(n,i=>{const k=n-1-i;return d(x1+k*g,Y,q,L,`translate(${-k*q*.09}px,0)`)}),at:[x,y,r]}}]};
// draws poster n into e. t = its title box, so shapes stay clear of the words
function paint(e,n,t){const w=e.clientWidth,h=e.clientHeight,quiet=e.closest('.q'),wide=!!t&&!quiet&&w>h*1.15&&!(n==1&&w>h*2);e.classList.toggle('wide',wide);
const y=wide?(cur?84:0):t?t.offsetTop-e.offsetTop+t.offsetHeight:0,z={x:0,y,w:wide?w*(n==5?.47:.54):w,h:h-y,W:w,t:wide?t.offsetTop-e.offsetTop:0};z.cx=z.x+z.w/2;z.cy=z.y+z.h/2;
const[b0,f]=A[n],b=quiet?'var(--paper)':b0,o=f(z),[X,Y,r]=o.at;e.style.background=b;e.P=o;
const hole=o.nohole||o.flat?'':`<circle cx="${X}" cy="${Y}" r="${r}" fill="${W}"/>`,st=o.comma?c(X,Y,r,'currentColor','','','st'):`<circle class="st ${o.flat?'':'m'}" cx="${X}" cy="${Y}" r="${r}" fill="currentColor"/>`;
e.innerHTML=`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" style="color:${n==7||n==6||n==1?PK:'#ff5668'}">${(o.over?'':hole)+o.s+(o.over?hole:'')+st}</svg><div class="g" style="opacity:${n==5?.17:n==1?.27:.42}"></div>`;
if(n==5)look(e,X,Y)}
function look(e,x,y){for(const p of e.querySelectorAll('.eye')){const X=+p.dataset.x,Y=+p.dataset.y;p.setAttribute('transform',`translate(${X} ${Y}) rotate(${Math.atan2(y-Y,x-X)*57.296+69}) scale(${p.dataset.s})`)}}
const dots=['main>.dot','.posts .dark .dot','.work .dot'].map($).filter(Boolean),arts=$$('.posts .art'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(const e of dots)e.innerHTML=`<svg viewBox="-50 -50 100 100"><path/></svg>`;
const heads=dots.map(e=>e.querySelector('path')),REST=[[50,27.6],[27.6,50],[0,50],[-2,50],[-4,49.8]],FULL=[[50,55],[12,98],[-46,118],[-20,94],[-8,72]];
// outline of the dot with a tail of length k turned by a degrees. m = scale, o = offset
function shape(k,a,m,o){const q=a/57.296,C=Math.cos(q),S=Math.sin(q),p=(x,y)=>((x*C-y*S)*m+o).toFixed(2)+' '+((x*S+y*C)*m+o).toFixed(2),t=REST.map((v,i)=>p(v[0]+(FULL[i][0]-v[0])*k,v[1]+(FULL[i][1]-v[1])*k)),R=(50*m).toFixed(2);
return`M${p(50,0)}C${t[0]} ${t[1]} ${t[2]}C${t[3]} ${t[4]} ${p(-5,49.7)}A${R} ${R} 0 0 1 ${p(-50,0)}A${R} ${R} 0 0 1 ${p(50,0)}Z`}
const hs=$('#hs'),ws=$('#ws'),field=$('.art[data-a="5"]');
const T0=performance.now(),FALL=1150;let P,D,SEMI,cur=+document.documentElement.dataset.p,px=0,py=0,q=0,pos=-1,inField=0,off=[0,0,0],offX=0;
// a page without the travelling dot: only its prints are drawn, each with its dot already in place
if(isNaN(cur)){const all=()=>{for(const e of $$('.art[data-a]')){paint(e,+e.dataset.a);e.classList.add('in')}};all();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!=w){w=innerWidth;all()}});document.fonts.ready.then(all);return}
const top=e=>e.getBoundingClientRect().top+scrollY;
// the dot never goes over the menu: ceil = bottom of the menu
let ceil=0,LN=[];
const lines=()=>{LN=[];const g=document.createRange();for(const e of $$(cur?'.pb p,.pb li,.pb h2,.pb td,.pb th,.pb summary,.sign .d,.sign .btn,.more h2,.trio h3,.cta':'.hero .who,.start a,.intro p,.work h2,.work p,.work .btn,.facts span,.feat h2,.feat p,.feat .btn,.made h2,.made h3,.made p,.sec span,.posts .cap>*,.bye p.d')){g.selectNodeContents(e);for(const b of g.getClientRects())if(b.width>2)LN.push([b.left,b.top+scrollY,b.right,b.bottom+scrollY])}},
room=(x,y)=>{let d=1e9;for(const[l,t,r,b]of LN)d=Math.min(d,Math.hypot(Math.max(l-x,0,x-r),Math.max(t-y,0,y-b)));return d};
function lay(){if(cur)return layPost();ceil=Math.max(...$$('header nav a,header .brand').map(e=>e.getBoundingClientRect().bottom+scrollY));const w=innerWidth,H=hs.clientHeight,V=innerHeight,n=w<800;
// the comma after the first words of the headline, printed huge in two plates
const g=$('.gone').getBoundingClientRect(),l1={x:g.left,y:g.top+scrollY+g.height*.5},r=n?w*.34:Math.min(w*.19,H*.24),cx=n?w*.33:Math.min(l1.x-r*.62,w*.36),cy=Math.max(n?l1.y-r*.35:H*.565,ceil+38+r*1.98);
hs.setAttribute('viewBox',`0 0 ${w} ${H}`);
hs.innerHTML=`<g class="m" data-p="-1"><g class="pl pl1">${c(cx,cy,r,'#ffccf0')}</g></g><g class="m" data-p="1"><g class="pl pl2">${c(cx,cy,r,'#b7c4ff')}</g></g>`;
const s=$('.sec'),sp=s.firstElementChild;s.style.fontSize='100px';const fw=sp.getBoundingClientRect().width;s.style.fontSize=100*(s.clientWidth-parseFloat(getComputedStyle(s).paddingLeft)*2)/fw*(n?.56:.38)+'px';
for(const e of arts){paint(e,+e.dataset.a,e.nextElementSibling);e.classList.toggle('in',still)}
const wk=$('.work'),W2=ws.clientWidth,h=ws.clientHeight,wt=top(wk),wr=n?w*.105:Math.min(w*.13,h/5.1),wx=n?w*.175:w*.2,wy=n?h-w*.08-wr*2.36:h/2-wr*.2;
ws.setAttribute('viewBox',`0 0 ${W2} ${h}`);ws.innerHTML=c(wx,wy,wr,L,'','');
off=[0,top(field),wt];offX=field.getBoundingClientRect().left;
const max=document.documentElement.scrollHeight-V,hero={x:cx+r*(n?.5:.42),y:cy-r*1.42,r:r*.56};
if(n){const b=$('.hero h1').getBoundingClientRect(),y1=b.top+scrollY,y2=$('.hero h1').children[1].getBoundingClientRect().top+scrollY;if(hero.y+hero.r>y1){hero.r=Math.min(hero.r,(g.right-24)/2,(y2-ceil-12)/2);hero.x=g.right-12-hero.r;hero.y=y2-hero.r}}
P=[{s:0,...hero},{s:V*.08,...hero}];if(!n){const f=$('.intro .me').getBoundingClientRect(),g=document.createRange(),L0=Math.min(...$$('.intro p').flatMap(e=>{g.selectNodeContents(e);return[...g.getClientRects()].map(b=>b.left)})),x=(f.right+L0)/2,y=f.top+scrollY+f.height/2;P.push({s:y-V*.75,x,y:y-V*.2,r:18},{s:y-V*.35,x,y:y+V*.12,r:18})}else{const f=$('.intro .me').getBoundingClientRect(),x=(f.right+w)/2,y=f.top+scrollY;P.push({s:y-V*.55,x,y:y+f.height*.2,r:22},{s:y-V*.12,x,y:y+f.height*.8,r:22})}
SEMI={x:wx+wr*.12,y:wt+wy-wr*1.5,r:wr*.46};P.push({...SEMI,s:SEMI.y-V*.6},{...SEMI,s:SEMI.y-V*.2});
// landings: spread over the scroll so the dot has time to cross, each one while its poster is on screen
const T=arts.map(e=>{const b=e.getBoundingClientRect(),[x,y,r]=e.P.at;return{x:b.left+x,y:b.top+scrollY+y,r,e}});for(const p of T)p.s=p.y-V*.55;
const gap=n?V*.45:V*.36;for(let k=0;k<60;k++)for(let i=0;i<T.length;i++){if(i){const o=gap-(T[i].s-T[i-1].s);if(o>0){T[i].s+=o/2;T[i-1].s-=o/2}}T[i].s=Math.min(T[i].y-V*.2,Math.max(T[i].y-V*.86,T[i].s))}
for(const p of T){P.push(p,{...p,s:p.s+gap*.28,e:null,x:p.x})}
const last=mark($('.end'),.145,0);last.s=Math.min(max-2,last.y-V*.6);
P.push(last);start()}
function start(){lines();P.forEach((p,i)=>{if(i)p.s=Math.max(p.s,P[i-1].s+1)});
D=Math.ceil(2*Math.max(...P.map(p=>p.r)));for(const e of dots)e.style.width=e.style.height=D+'px';if(!cur){fr=null;measure()}
document.documentElement.classList.toggle('go',!still);pos=-1;move()}
// centre of a punctuation mark in the text; k = radius in em, up = lift above the baseline in em
function mark(e,k,up){const em=parseFloat(getComputedStyle(e).fontSize),g=document.createRange();g.setStart(e.firstChild,0);g.setEnd(e.firstChild,1);const b=g.getBoundingClientRect();
return{x:b.left+b.width/2,y:e.lastChild.getBoundingClientRect().bottom+scrollY-em*(k+up),r:em*k}}
// post page: starts as the dot in the date line, waits in the margin beside each heading (never over the text), ends as the circle that leads to the next post
function layPost(){const w=innerWidth,V=innerHeight,n=w<800;paint($('.ph .art'),cur,$('.ph .t'));const T=$$('.trio .art');for(const e of T){paint(e,+e.dataset.a,e.nextElementSibling);e.classList.toggle('in',still)}
const max=document.documentElement.scrollHeight-V,pb=$('.pb'),q0=pb.getBoundingClientRect(),q={height:q0.height,right:pb.querySelector('.post-body p').getBoundingClientRect().right},T0=q0.top+scrollY,T1=top(pb.querySelector('.post-body')),m=mark($('.pt'),.14,.13);
let ys=[...pb.querySelectorAll('h2,.say')].map(e=>top(e)+parseFloat(getComputedStyle(e).fontSize)*.55);if(!ys.length)ys=[.22,.52,.82].map(k=>T0+q.height*k);
const drain=cur==1,rt=n?(drain?w+w*.03:-w*.02):(q.right+w)/2,R0=n?w*.07:w*.035,B=T0+q.height+20,stops=ys.map(y=>({s:y-V*.5,x:rt,y,r:R0})).filter(p=>p.y>T1+80&&p.y<B-V*.3);if(drain)stops.forEach((p,i)=>{p.r=(n?w*.085:w*.062)*(1-.9*i/(stops.length-1));if(n)p.x=Math.max(w-9,w-17+p.r)});const Rs=drain?stops[0].r:R0,Re=drain?stops[stops.length-1].r:R0;
const E=T[0],eb=E.getBoundingClientRect(),[ex,ey,er]=E.P.at,ly=eb.top+scrollY+ey;
const end={s:Math.min(max-2,ly-V*.58),x:eb.left+ex,y:ly,r:er,e:E,all:T};P=n?[{...m,s:0},{...m,s:V*.12},{...m,r:0,s:V*.3},{...end,r:0,e:null,s:end.s-V*.3},end]:[{...m,s:0},{...m,s:V*.05},{s:Math.max(V*.12,T1-V*.62),x:rt,y:T1+Rs,r:Rs},...stops,{...end,r:0,e:null,s:end.s-V*.22},end];start()}
// pink at the top of the page, red by the full stop
const ink=t=>`rgb(255 ${Math.round(95-18*t)} ${Math.round(165-119*t)})`;
// a dot when it rests, a comma while it travels: k = length of the tail, a = direction it trails to
function put(i,x,y,r,k,a){dots[i].style.transform=`translate(${x-(i==1?offX:0)-r}px,${y-off[i]-r}px) scale(${2*r/D})`;k=Math.max(0,(k-.28)/.72);heads[i].setAttribute('d',shape(k,a-111,1,0));dots[i].style.setProperty('--cp',`path("${shape(k,a-111,D/100,D*1.5)}")`)}
function roll(){dots[0].hidden=still&&!!cur;if(still){if(cur)return;put(0,P[0].x,P[0].y,P[0].r,0,0);put(2,SEMI.x,SEMI.y,SEMI.r,0,0);dots[1].hidden=true;dots[0].style.color=ink(0);dots[2].style.color=ink(.85);return}
const s=Math.max(0,pos);let i=1;while(i<P.length-1&&s>P[i].s)i++;
const a=P[i-1],b=P[i],u=Math.min(1,Math.max(0,(s-a.s)/(b.s-a.s))),t=u*u*(3-2*u),m=k=>a[k]+(b[k]-a[k])*t,f=cur?0:Math.max(0,1-s/(innerHeight*.4));
let y=m('y')-py*36*f;let x=m('x')-px*46*f,r=m('r');const far=Math.hypot(b.x-a.x,b.y-a.y);let k=far>r*2.2?Math.min(1.12,1.5*Math.sin(Math.PI*t)):0,dir=Math.atan2(a.y-b.y,a.x-b.x)*57.296;
if(far>1){const e=Math.max(0,1-Math.min(t,1-t)/.12),lim=Math.max(0,(room(x,y)-8)/(1+1.8*Math.min(1,k)));r=Math.min(r,Math.max(lim,cur?0:innerWidth<800?10:16))*(1-e)+r*e}
const age=(performance.now()-T0)/FALL;let sq=0;if(!cur&&s<innerHeight*.3&&age<1.5){const g=age<.62?1-(age/.62)**2:age<1?.13*Math.sin(Math.PI*(age-.62)/.38):0;y-=g*(age<.62?a.y+r*1.4:r*2);sq=age>=.6&&age<.72?1-Math.abs(age-.66)/.06:0;setTimeout(ask)}
if(!thudded&&!cur&&age>.62){thudded=1;if(age<1.5&&s<innerHeight*.3)thud(.22)}if(fr&&!cur)[x,y,r,k,dir]=flight(x,y,r,k,dir);if(!cur)[x,y,r]=invite(x,y,r);
const col=ink(Math.min(1,s/P[P.length-1].s));
for(let j=0;j<(cur?1:3);j++){put(j,x,y,r,k,dir);if(sq)dots[j].style.transform+=` translate(${-D*.07*sq}px,${D*.16*sq}px) scale(${1+.14*sq},${1-.16*sq})`;dots[j].style.color=col}
for(const p of P)if(p.e){const on=s>=p.s-2;if(on!=p.e.classList.contains('in')){for(const e of p.all||[p.e]){e.classList.toggle('in',on);e.firstChild.style.color=ink(p.s/P[P.length-1].s)}}}
if(cur)return;
const F=off[1]-scrollY;if(!inField&&F<innerHeight&&F+field.clientHeight>0)look(field,x-field.getBoundingClientRect().left,y-off[1])}
function move(){q=0;const s=Math.max(0,scrollY);if(pos<0||still||Math.abs(s-pos)>innerHeight*1.2)pos=s;else pos+=(s-pos)*.16;
if(!still&&!cur&&s<innerHeight*1.6)for(const g of hs.querySelectorAll('[data-p]')){const p=+g.dataset.p,v=Math.max(-26,Math.min(26,(s-pos)*.12));g.setAttribute('transform',`translate(${p*(4+px*34+jolt*16)} ${p*(3+py*24+v+jolt*13)})`)}
roll();if(Math.abs(s-pos)>.4)ask();else pos=s}
// ---- the dot is a thing: grab it (or tap it) and it flies, knocks the letters about and prints where it hits the edge
let sill=1e9;const h1=$('.hero h1'),ms=$('#ms'),ring=$('.ring'),root=document.documentElement;let DOT=[0,0,0],past=[],near=0,nearTo=0,hop=-1e4,hops=0,played=0,fr=null,letters=[],lt=0,tq=0,jolt=0,thudded=0,hits=0,trail=[];
if(h1){h1.setAttribute('aria-label',[...h1.children].map(e=>e.textContent).join(' '));
for(const sp of h1.children){sp.setAttribute('aria-hidden','true');for(const t of[...sp.childNodes])if(t.nodeType==3)t.replaceWith(...t.data.split(/([A-Za-z]+|\s+|)/).filter(Boolean).map(s=>{if(!s.trim())return s;const b=document.createElement('b');b.className='lt';b.textContent=s;letters.push({e:b,dx:0,dy:0,a:0,vx:0,vy:0,va:0});return b}))}}
function measure(){const H=P[0];sill=$('.who')?top($('.who'))-6:1e9;for(const l of letters)l.e.style.transform='';for(const l of letters){const b=l.e.getBoundingClientRect();Object.assign(l,{x:b.left+b.width/2,y:b.top+scrollY+b.height*.53,w:b.width/2,h:b.height*.34,dx:0,dy:0,a:0,vx:0,vy:0,va:0})}}
// landing: the headline jumps, the nearest letters first
function thud(k){if(still||cur)return;const H=P[0];jolt=k;for(const l of letters){const dist=Math.hypot(l.x-H.x,l.y-H.y);setTimeout(()=>{const p=k*Math.exp(-dist/(innerWidth*.55));l.vy-=1.15*p;l.va+=(l.x>H.x?.5:-.5)*p;run()},dist*.32)}}
const SH=[[B,1.5,0],[R,1,1],[L,1.8,0],[PK,1.1,3],[B,1.2,1],['#b7c4ff',1.6,2],[R,.8,0],[K,1.9,3]];
// the menu stays readable: one print at a time behind it, and only in a light ink
function print(x,y,r,ang){let[f,z,t]=SH[hits++%SH.length];if(f==B&&y>hs.clientHeight*.6)f='#b7c4ff';const q=r*(y>hs.clientHeight*.6?Math.min(z,1)*.8:z),g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform',`translate(${x} ${y})`);
g.innerHTML='<g class="hit">'+(t==1?`<circle r="${q*.8}" fill="none" stroke="${f}" stroke-width="${q*.4}"/>`:t==2?[1,.72,.44,.16].map((k,i)=>`<circle r="${q*k}" fill="${i%2?W:f}"/>`).join(''):t==3?`<path d="${COMMA}" fill="${f}" transform="rotate(${ang}) scale(${q/62})"/>`:`<circle r="${q}" fill="${f}"/>`)+'</g>';
if(y-q<80){for(const o of ms.querySelectorAll('.up'))o.remove();g.setAttribute('class','up');g.querySelectorAll('[fill]:not([fill=none]),[stroke]').forEach(e=>e.setAttribute(e.hasAttribute('stroke')?'stroke':'fill',hits%2?B:K))}
ms.append(g);if(ms.childElementCount>12)ms.firstChild.remove()}
const cap=()=>Math.min(3.1,innerWidth*.0046);
function tick(now){tq=0;if(cur){fr=null;return}let dt=Math.min(40,now-lt);lt=now;const w=innerWidth,h=Math.min(hs.clientHeight,scrollY+innerHeight);
for(;dt>0;dt-=8){const d=Math.min(8,dt),fl=fr&&fr.auto?Math.min(h,sill):h;
if(fr&&fr.m=='fly'){fr.x+=fr.vx*d;fr.y+=fr.vy*d;const z=Math.exp(-d/(innerWidth<800?1500:2300));fr.vx*=z;fr.vy*=z;let bx=null,by;
if(fr.x<fr.r&&fr.vx<0||fr.x>w-fr.r&&fr.vx>0){bx=fr.vx<0?0:w;by=fr.y;fr.vx*=-.9}
if(fr.y<ceil+8+fr.r*1.1&&fr.vy<0||fr.y>fl-fr.r&&fr.vy>0){if(fr.vy<0||fl==h){bx=bx??fr.x;by=fr.vy<0?0:h}fr.vy*=-.9}
if(bx!==null&&!(fl<h&&by>fl-fr.r*2))print(bx,by,fr.r,Math.atan2(-fr.vy,-fr.vx)*57.3-111);
if(Math.hypot(fr.vx,fr.vy)<cap()*.12||scrollY>innerHeight*.25)back()}
if(fr&&fr.m=='hold'){const z=Math.exp(-d/60);fr.vx*=z;fr.vy*=z}
for(const l of letters){if(fr&&fr.m!='back'&&!fr.auto){const X=fr.x-l.x-l.dx,Y=fr.y-l.y-l.dy,nx=Math.max(0,Math.abs(X)-l.w),ny=Math.max(0,Math.abs(Y)-l.h);
if(nx*nx+ny*ny<fr.r*fr.r*.8){const p=Math.min(1,d*.05);l.vx+=(fr.vx*.42-l.vx)*p;l.vy+=(fr.vy*.42-l.vy)*p;l.va+=((X*fr.vy-Y*fr.vx)/fr.r*-.22-l.va)*p}}
l.vx-=(l.dx*.00013+l.vx*.0068)*d;l.vy-=(l.dy*.00013+l.vy*.0068)*d;l.va-=(l.a*.00013+l.va*.0068)*d;l.dx+=l.vx*d;l.dy+=l.vy*d;l.a+=l.va*d}
jolt*=Math.exp(-d/170)}
let live=!!fr||jolt>.02;for(const l of letters){const on=Math.abs(l.dx)+Math.abs(l.dy)+Math.abs(l.a)>.15||Math.abs(l.vx)+Math.abs(l.vy)+Math.abs(l.va)>.004;l.e.style.transform=on?`translate(${l.dx.toFixed(1)}px,${l.dy.toFixed(1)}px) rotate(${l.a.toFixed(1)}deg)`:'';live=live||on}
ask();if(live)run()}
function run(){if(!tq){if(performance.now()-lt>60)lt=performance.now();tq=requestAnimationFrame(tick)}}
function back(){if(fr&&fr.m!='back'){fr.m='back';fr.t=performance.now();fr.x0=fr.x;fr.y0=fr.y;run()}}
// the page asks for the dot's place, the flight answers
function flight(x,y,r,k,dir){if(fr.m=='back'){const t=Math.min(1,(performance.now()-fr.t)/620),e=t*t*(3-2*t);const o=[fr.x0+(x-fr.x0)*e,fr.y0+(y-fr.y0)*e,fr.r+(r-fr.r)*e,1.1*Math.sin(Math.PI*t),Math.atan2(fr.y0-y,fr.x0-x)*57.296];if(t==1){const k=fr.auto?0:.7;fr=null;if(k&&scrollY<innerHeight*.3)thud(k)}return o}
return[fr.x,fr.y,fr.r,Math.min(1.12,Math.hypot(fr.vx,fr.vy)*1.5/cap()),Math.atan2(-fr.vy,-fr.vx)*57.296]}
// how the dot asks to be played with: it swells and gets a ring when the pointer is close, and hops now and then until someone grabs it
function invite(x,y,r){const n=performance.now(),u=(n-hop)/1000;let p=0;if(u>=0&&u<1&&!fr){y-=r*.28*Math.abs(Math.sin(u*2*Math.PI))*(1-u*.6);p=Math.sin(Math.PI*u);ask()}
near+=(nearTo-near)*.22;if(Math.abs(nearTo-near)>.01)ask();else near=nearTo;const k=Math.max(near,p);r*=1+.09*near;DOT=[x,y,r];past.push([x,y,n]);if(past.length>10)past.shift();
const q=r*(1.04+.13*k);ring.style.cssText=`opacity:${k.toFixed(2)};width:${2*q}px;height:${2*q}px;transform:translate(${x-q}px,${y-q}px)`;return[x,y,r]}
const top0=()=>!cur&&scrollY<innerHeight*.3,over=(e,m)=>top0()&&past.some((p,i)=>(i==past.length-1||performance.now()-p[2]<300)&&Math.hypot(e.clientX-p[0],e.clientY+scrollY-p[1])<Math.max(DOT[2]*m,DOT[2]+14))&&!(e.target.closest&&e.target.closest('a'));
const hot=v=>{nearTo=v?1:0;root.classList.toggle('can',!!v);ask()};
function launch(k,to){const l=letters[Math.random()*letters.length|0],a=to??Math.atan2(l.y-fr.y,l.x-fr.x);fr.vx=Math.cos(a)*cap()*k;fr.vy=Math.sin(a)*cap()*k;fr.m='fly';run()}
if(!still){
// the grab is tested against the place where the dot is drawn right now, so it can be caught in the air too
addEventListener('pointerdown',e=>{if(e.button||fr&&fr.m=='hold'||!over(e,e.pointerType=='mouse'?1.08:1.18))return;played=1;let[x,y]=DOT;const far=Math.hypot(e.pageX-x,e.pageY-y),z=far>DOT[2]*.9?DOT[2]*.7/far:1;x=e.pageX+(x-e.pageX)*z;y=e.pageY+(y-e.pageY)*z;
try{root.setPointerCapture(e.pointerId)}catch(_){}
fr={m:'hold',id:e.pointerId,x,y,r:P[0].r,vx:0,vy:0,ox:x-e.pageX,oy:y-e.pageY,far:0};trail=[[e.pageX,e.pageY,performance.now()]];root.classList.add('holding');hot(1);run()});
const held=e=>fr&&fr.m=='hold'&&fr.id==e.pointerId;
addEventListener('pointermove',e=>{if(!held(e)){if(e.pointerType=='mouse'){const v=over(e,1.08);if(v!=!!nearTo)hot(v)}return}
const n=performance.now(),x=e.pageX+fr.ox,y=Math.max(ceil+8+fr.r*1.1,e.pageY+fr.oy),a=trail[0],dt=Math.max(16,n-a[2]);fr.far+=Math.hypot(x-fr.x,y-fr.y);fr.x=x;fr.y=y;fr.vx=(e.pageX-a[0])/dt;fr.vy=(e.pageY-a[1])/dt;trail.push([e.pageX,e.pageY,n]);while(trail.length>2&&n-trail[0][2]>80)trail.shift();run()});
const drop=e=>{if(!held(e))return;root.classList.remove('holding');hot(0);dropped=performance.now();const v=Math.hypot(fr.vx,fr.vy),c=cap();
if(fr.far<10)launch(1);else if(v>.1){const z=Math.min(c,Math.max(v*1.25,c*.6))/v;fr.vx*=z;fr.vy*=z;fr.m='fly'}else back();run()};
let dropped=-1e4;addEventListener('click',e=>{if(performance.now()-dropped<350){e.preventDefault();e.stopPropagation()}},true);
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
// a finger or a mouse that landed on the dot belongs to the dot: no scrolling, no text selection
const own=e=>{if(fr&&fr.m=='hold')e.preventDefault()};addEventListener('mousedown',own);addEventListener('dragstart',own);
addEventListener('touchstart',e=>{const p=e.touches[0];if(e.touches.length==1&&(fr&&fr.m=='hold'||over({clientX:p.clientX,clientY:p.clientY,target:e.target},1.18)))e.preventDefault()},{passive:false});
// once, by itself: a soft throw that shows the game. After that a small hop until it is grabbed
setTimeout(()=>{if(played||fr||!top0()||scrollY>20)return;const[x,y]=DOT;fr={m:'fly',auto:1,x,y,r:P[0].r,vx:0,vy:0};launch(.62,2.5)},3000);
setInterval(()=>{if(!played&&!fr&&top0()&&hops<5&&performance.now()-T0>9e3){hops++;hop=performance.now();ask()}},3600)}
const ask=()=>{q=q||requestAnimationFrame(move)};
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'&&!still&&!cur){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;const b=field.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;inField=!cur&&x>0&&y>0&&x<b.width&&y<b.height;if(inField)look(field,x,y);ask()}});
addEventListener('scroll',ask,{passive:true});let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth==lw&&lw<800)return;lw=innerWidth;ms?.replaceChildren();lay()});
const main=$('main');
addEventListener('toggle',()=>{const p=pos;lay();if(!still&&p>=0){pos=p;ask()}},true);
lay();document.fonts.ready.then(lay);let mh=0,mt=0;new ResizeObserver(()=>{const h=main.offsetHeight;if(Math.abs(h-mh)<3)return;mh=h;clearTimeout(mt);mt=setTimeout(()=>{if(!fr||cur)lay()},120)}).observe(main);
})();
// only a link inside the page glides. going back lands at once where the reader was
addEventListener('click',e=>{if(e.target.closest?.('a[href^="#"]')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const h=document.documentElement;h.style.scrollBehavior='smooth';setTimeout(()=>h.style.scrollBehavior='',1500)}});
// the menu goes down the page with the reader, on every page
{const bar=document.querySelector('header');const f=()=>{const y=scrollY,on=bar.classList.contains('stick');if(on&&y<4)bar.className='w';else if(!on&&y>130){bar.classList.add('stick');bar.offsetWidth;bar.classList.add('show')}};if(bar){f();addEventListener('scroll',f,{passive:true})}}
// home: when the reader gets to the portrait, it dances for five seconds and stands whole again. a click starts another dance
{const m=document.querySelector('.mv');if(m){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>m.classList.add('on'),450)}},{threshold:.7}).observe(m);m.addEventListener('click',()=>m.classList.add('on'));m.children[1].addEventListener('animationend',()=>m.classList.remove('on'))}}
// a print that is pressed grows into the opening of its post, and shrinks back on the way out
{const num=u=>+(/\/post-(\d)(\.html)?$/.exec(u?new URL(u).pathname:'')||[])[1]||0,big=document.querySelector('.ph .art');
const card=n=>{const e=n&&document.querySelector(`.art[data-a="${n}"]`),b=e&&e.getBoundingClientRect();return b&&b.top<innerHeight&&b.bottom>0?e:null};
const tag=(e,v)=>{if(!e)return;e.style.viewTransitionName='art';v.finished.catch(()=>{}).then(()=>e.style.viewTransitionName='')};
addEventListener('pageswap',e=>{if(e.viewTransition)tag(card(num(e.activation?.entry?.url))||big,e.viewTransition)});
addEventListener('pagereveal',e=>{if(e.viewTransition)tag(big||card(num(self.navigation?.activation?.from?.url)),e.viewTransition)})}
{const w=document.querySelector('.wa'),m=matchMedia('(max-width:800px)');let l=0,up=1;const own=()=>[...document.querySelectorAll('main a[href*="wa.me"]')].some(e=>{const b=e.getBoundingClientRect();return b.top<innerHeight&&b.bottom>0});if(w){const f=()=>{const y=scrollY,end=document.querySelector('main').getBoundingClientRect().bottom<innerHeight+30;if(Math.abs(y-l)>4){up=y<l;l=y}w.classList.toggle('on',y>innerHeight*.6&&!own()&&(!m.matches||end))};addEventListener('scroll',f,{passive:true});f()}}
// about: three scenes that play once, when they are in view. without a script, or with reduced motion, they show their end state
{const c=document.querySelector('.cnt'),h=document.querySelector('.heb'),d=document.querySelector('.doors');if(c&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const see=(e,f)=>new IntersectionObserver((r,o)=>{if(r.some(x=>x.isIntersecting)){o.disconnect();f()}},{threshold:.55,rootMargin:'0px 0px -20% 0px'}).observe(e);
const b=document.querySelector('.wsum b'),W=c.textContent.split(' ').map(w=>{const s=document.createElement(w=='-'?'i':'span');s.textContent=w;if(w!='-')s.className='off';return s});
c.replaceChildren(...W.flatMap((s,i)=>i?[' ',s]:[s]));const S=W.filter(s=>s.className);b.textContent=0;
see(c,()=>S.forEach((s,i)=>setTimeout(()=>{s.className='';b.textContent=i+1},300+i*95)));
h.classList.add('rev');see(h,()=>setTimeout(()=>{const L=[...h.children],x=L.map(e=>e.getBoundingClientRect().left);h.classList.remove('rev');
L.forEach((e,i)=>{const m=x[i]-e.getBoundingClientRect().left;e.animate([{transform:`translateX(${m}px)`},{transform:`translate(${m/2}px,${m>0?-.16:m<0?.16:0}em)`},{transform:'none'}],{duration:1000,easing:'cubic-bezier(.5,0,.2,1)'})})},1100));
d.classList.add('shut');[...d.children].forEach((e,i)=>e.lastChild.style.transitionDelay=i*.45+'s');see(d,()=>d.classList.remove('shut'))}}
// services: four tracks, one open at a time. without a script they simply follow one another
{const A=[...document.querySelectorAll('.tracks article')];if(A.length){const L=document.createElement('div');L.className='tabs';L.setAttribute('role','tablist');L.setAttribute('aria-labelledby','tr');
const B=A.map((a,i)=>{const b=document.createElement('button');b.type='button';b.id='tab-'+a.id;b.textContent=a.dataset.tab;b.setAttribute('role','tab');b.setAttribute('aria-controls',a.id);a.setAttribute('role','tabpanel');a.setAttribute('aria-labelledby',b.id);b.onclick=()=>open(i);L.append(b);return b});
const open=i=>B.forEach((b,k)=>{b.setAttribute('aria-selected',k==i);b.tabIndex=k==i?0:-1;A[k].hidden=k!=i});
L.onkeydown=e=>{const i=B.indexOf(document.activeElement),n={ArrowLeft:i+1,ArrowRight:i-1,Home:0,End:B.length-1}[e.key];if(n===undefined)return;e.preventDefault();const k=(n+B.length)%B.length;open(k);B[k].focus()};
A[0].before(L);A[0].parentElement.classList.add('tabbed');open(Math.max(0,A.findIndex(a=>'#'+a.id==location.hash)))}}
