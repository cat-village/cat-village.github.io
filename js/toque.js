/* Toque com dedo e com caneta.
   No iPad, a Apple Pencil treme um pouco e o "Escrever à mão" engole cliques. Por isso o toque da caneta é
   reconhecido aqui, sem depender do clique do navegador. O dedo continua no clique normal. */
let TOQ=null,tCaneta=-1e9,emb=0;
const campo=e=>!!(e&&e.closest&&e.closest('input,textarea')), agoraMs=()=>performance.now();
const rolavel=(e,dx,dy)=>{ for(;e&&e!==document.body;e=e.parentElement){ const s=getComputedStyle(e); if(Math.abs(dy)>=Math.abs(dx)?e.scrollHeight>e.clientHeight+2&&/auto|scroll/.test(s.overflowY):e.scrollWidth>e.clientWidth+2&&/auto|scroll/.test(s.overflowX)) return e; } return null; };
const larga1=()=>{ const a=document.activeElement; if(campo(a)) a.blur(); };
function aciona(b){ if(b.isConnected) return b.click(); if(b.dataset.a){ const n=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===b.dataset.a&&x.dataset.v===b.dataset.v); if(n) n.click(); } }
document.addEventListener('pointerdown',e=>{ if(!campo(e.target)) larga1(); emb=0; const pen=e.pointerType==='pen'; if(TOQ&&TOQ.pen&&!pen&&agoraMs()-tCaneta<4000) return; if(!pen) tCaneta=-1e9; if(!pen&&!e.isPrimary){ TOQ=null; return; } if(e.button>0||campo(e.target)||e.target.id==='tela'){ TOQ=null; return; }
  TOQ={id:e.pointerId,pen,b:e.target.closest('[data-a],.bal'),el:e.target,x:e.clientX,y:e.clientY,ux:e.clientX,uy:e.clientY,ut:agoraMs(),vx:0,vy:0,mov:0,rola:null}; if(pen) tCaneta=agoraMs(); },true);
document.addEventListener('pointermove',e=>{ const t=TOQ; if(!t||t.id!==e.pointerId) return; const dx=e.clientX-t.x,dy=e.clientY-t.y; t.mov=Math.max(t.mov,Math.hypot(dx,dy)); if(!t.pen) return; tCaneta=agoraMs();
  if(!t.rola&&t.mov>18&&!t.livre){ t.rola=rolavel(t.el.isConnected?t.el:document.querySelector('.corpo'),dx,dy); t.livre=!t.rola; }
  if(t.rola){ const n=agoraMs(),d=Math.max(1,n-t.ut); t.rola.scrollTop-=e.clientY-t.uy; t.rola.scrollLeft-=e.clientX-t.ux; t.vy=(e.clientY-t.uy)/d*.6+t.vy*.4; t.vx=(e.clientX-t.ux)/d*.6+t.vx*.4; t.ut=n; } t.ux=e.clientX; t.uy=e.clientY; },true);
const fimToque=e=>{ const t=TOQ; if(!t||t.id!==e.pointerId) return; TOQ=null; if(t.pen) tCaneta=agoraMs();
  if(t.rola){ const r=t.rola; emb=1; let vy=t.vy*16,vx=t.vx*16; const vai=()=>{ if(!emb||Math.abs(vy)+Math.abs(vx)<.4) return; r.scrollTop-=vy; r.scrollLeft-=vx; vy*=.94; vx*=.94; requestAnimationFrame(vai); }; vai(); return; }
  const perto=t.mov<=(e.type==='pointercancel'?12:t.pen?26:14); if(!perto) return;
  if(t.pen){ if(t.b) aciona(t.b); else if(t.el.id==='painel') t.el.click(); } else if(e.type==='pointerup'&&t.b&&!t.b.isConnected) aciona(t.b); };
document.addEventListener('pointerup',fimToque,true); document.addEventListener('pointercancel',fimToque,true);
/* um toque no mundo pode abrir um painel ou uma cena na hora; o clique atrasado desse mesmo toque não vale para o que acabou de abrir */
let tMundo=-1e9,noMundo=false; document.addEventListener('pointerdown',e=>{ noMundo=e.target.id==='tela'; if(!noMundo) tMundo=-1e9; },true); document.addEventListener('pointerup',()=>{ if(noMundo) tMundo=agoraMs(); noMundo=false; },true);
document.addEventListener('click',e=>{ if(e.isTrusted&&e.target.id!=='tela'&&agoraMs()-tMundo<600){ tMundo=-1e9; e.stopImmediatePropagation(); e.preventDefault(); } },true);
/* o clique que o navegador ainda mande depois da caneta não conta de novo */
document.addEventListener('click',e=>{ if(e.isTrusted&&!campo(e.target)&&agoraMs()-tCaneta<700){ e.stopImmediatePropagation(); e.preventDefault(); } },true);
/* impede o "Escrever à mão" e a rolagem do iPad de roubarem a caneta, menos dentro dos campos de nome */
for(const n of ['touchstart','touchmove']) document.addEventListener(n,e=>{ const t=e.changedTouches&&e.changedTouches[0]; if(t&&t.touchType==='stylus'&&!campo(e.target)&&e.cancelable) e.preventDefault(); },{passive:false,capture:true});
/* segunda via: se o iPad entregar o toque da caneta mas não o aviso de ponteiro, o toque vale do mesmo jeito */
const daCaneta=(e,f)=>{ const t=e.changedTouches&&e.changedTouches[0]; if(t&&t.touchType==='stylus'&&!campo(e.target)&&e.target.id!=='tela') f(t); };
document.addEventListener('touchstart',e=>daCaneta(e,t=>{ if(TOQ&&TOQ.id!=='toque'||!e.target.closest) return; larga1(); emb=0; tCaneta=agoraMs(); TOQ={id:'toque',pen:true,b:e.target.closest('[data-a],.bal'),el:e.target,x:t.clientX,y:t.clientY,ux:t.clientX,uy:t.clientY,ut:agoraMs(),vx:0,vy:0,mov:0,rola:null}; }),{passive:true});
document.addEventListener('touchcancel',()=>{ if(TOQ&&TOQ.id==='toque') TOQ=null; });
document.addEventListener('touchend',e=>daCaneta(e,t=>{ if(TOQ&&TOQ.pen){ TOQ.mov=Math.max(TOQ.mov,Math.hypot(t.clientX-TOQ.x,t.clientY-TOQ.y)); fimToque({pointerId:TOQ.id,type:'pointerup'}); } }),{passive:true});
/* o teclado do iPad às vezes deixa a página deslocada, e aí o toque cai no lugar errado */
const volta=()=>{ if(!campo(document.activeElement)){ scrollTo(0,0); document.documentElement.scrollTop=document.body.scrollTop=0; } };
document.addEventListener('focusout',()=>{ setTimeout(volta,60); setTimeout(volta,420); }); if(window.visualViewport) visualViewport.addEventListener('resize',()=>setTimeout(volta,60));
document.addEventListener('keydown',e=>{ if(e.key==='Enter'&&e.target.matches&&e.target.matches('input')) e.target.blur(); });
