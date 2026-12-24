// one page at a time. right to left: the next page is on the left, so scrollLeft goes below zero
const o=document.querySelector('ol'),L=[...o.children],nav=document.querySelector('nav'),t=nav.querySelector('output'),pv=nav.querySelector('.pv'),nx=nav.querySelector('.nx'),still=matchMedia('(prefers-reduced-motion:reduce)');
let n=0;const last=L.length-1;
const show=i=>{n=i;t.textContent=i==0?'כריכה':i==last?'כריכה אחורית':`עמוד ${i} מתוך ${last-1}`;pv.disabled=i==0;nx.disabled=i==last;
for(const k of[i-1,i,i+1,i+2])if(L[k])L[k].firstElementChild.loading='eager';try{history.replaceState(null,'',i?'#'+i:location.pathname+location.search)}catch{}};
const go=(i,b)=>{i=Math.max(0,Math.min(last,i));if(i==n&&b!='instant')return;if(Math.abs(i-n)>1)b='instant';show(i);o.scrollTo({left:-i*o.clientWidth,behavior:b||(still.matches?'instant':'smooth')})};
let w=0;o.addEventListener('scroll',()=>{clearTimeout(w);w=setTimeout(()=>{const i=Math.round(Math.abs(o.scrollLeft)/o.clientWidth);if(i!=n)show(i)},90)},{passive:true});
pv.onclick=()=>go(n-1);nx.onclick=()=>go(n+1);
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const i={ArrowLeft:n+1,ArrowRight:n-1,PageDown:n+1,PageUp:n-1,Home:0,End:last}[e.key];if(i===undefined)return;e.preventDefault();go(i)});
addEventListener('resize',()=>go(n,'instant'));addEventListener('hashchange',()=>go(+location.hash.slice(1)||0,'instant'));
nav.hidden=false;go(+location.hash.slice(1)||0,'instant');
