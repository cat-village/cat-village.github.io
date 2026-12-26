'use strict';
/* Tela do jogo: menu de canto que recolhe, missão que vira etiqueta e os botões em volta do gato.
   Ao tocar no gato, os cuidados abrem em arco. Dá para tocar em um deles ou arrastar até o gato. */
LIGA13.prep.push(z=>{ falta13(z,{hud17:{r:0,q:null}}); aplica17(); });
const cel17=()=>LH<=520;
/* r: tudo recolhido; q: missão aberta (1), etiqueta (0) ou conforme o tamanho da tela (null) */
function aplica17(){ const h=S.z&&z13()&&z13().hud17,b=document.body.classList; if(!h) return; b.toggle('recolhe17',!!h.r); b.toggle('etiq17',h.q===null?cel17():!h.q); const n=$('#rec17'); if(n) n.setAttribute('aria-label',h.r?'Abrir o menu':'Recolher o menu'); }

/* ==================== botões em volta do gato ==================== */
let POP=null, VOLTA17=null;
const CENA17=new Set('carinho banho escovar ninar unhas tosar come brinca orelha'.split(' '));
function popGato(c,m='base'){ if(VOLTA17&&VOLTA17.c===c) return; if(sumiu(c)||!aqui().includes(c)||c._x===undefined) return telaGato(c); if(c.st_&&c.st_.m==='cena') return; fecha(); fechaPop(); if(!c.st_||['anda','senta','espera'].includes(c.st_.m)){ larga(c); c.path=[]; c.st_={m:'espera',t:25}; } EU.path=[]; EU.fim=null; const n=document.createElement('div'); n.id='pop17'; document.body.append(n); POP={c,m,n}; document.body.classList.add('comPop17'); montaPop(true); }
function fechaPop(){ if(!POP) return; const {c,n}=POP; POP=null; n.remove(); document.body.classList.remove('comPop17'); if(c.st_&&c.st_.m==='espera') c.st_.t=Math.min(c.st_.t,1.5); }
function botoesPop(c,m){ const R=RACAS[c.raca],e=estagio(c),v=c.id,al=alertas(c).map(a=>a.k),b=(a,v,i,t,on,q)=>({a,v,i,t,on,q}); const volta=b('pop17','base','estrela','Voltar'); volta.vo=1;
  if(m==='come'){ const l=Object.keys(IT).filter(i=>IT[i].fome&&tem(i)).sort((x,y)=>(IT[y].para===e)-(IT[x].para===e)); return [volta,...l.slice(0,7).map(i=>b('come',v+'|'+i,i,IT[i].n.replace(/^Ração de (.)/,(_,l)=>l.toUpperCase()),IT[i].para===e,S.inv[i]))]; }
  if(m==='brinca') return [volta,b('laser',v,'laser','Laser'),...Object.keys(IT).filter(i=>IT[i].div&&tem(i)).slice(0,6).map(i=>b('brinca',v+'|'+i,i,IT[i].n,0,S.inv[i]))];
  const l=[b('carinho',v,'mao','Carinho',c.car<45||al.includes('medo')),b('pop17','come','racao_a','Comida',c.fome<45),b('pop17','brinca','bolinha','Brincar',c.div<45),b('banho',v,'banheira','Banho',c.hig<45||al.includes('lama')||al.includes('calor')),b('escovar',v,'pente','Escovar',al.includes('no')),b('ninar',v,'lua','Ninar',al.includes('sono'))];
  if(c.doente&&LUGAR==='fazenda') l.unshift(b('vetde',v,'termometro','Vet',1)); if(R.mama) l.push(b('orelha',v,'amor','Orelha')); if(c.unha>60) l.push(b('unhas',v,'cortador','Unhas',al.includes('unha'))); else if(R.pelo&&c.comp>82) l.push(b('tosar',v,'tesoura','Tosar')); l.push(b('gato17',v,'pergaminho','Ver mais')); return l; }
/* pontos igualmente espaçados em um arco por cima do gato */
function arco17(n,B){ const cel=cel17(),rx=cel?172:206,ry=cel?122:158,a0=Math.PI*1.1,a1=-Math.PI*.1,N=90,p=[[0,rx*Math.cos(a0),-ry*Math.sin(a0)]]; for(let i=1;i<=N;i++){ const a=a0+(a1-a0)*i/N,x=rx*Math.cos(a),y=-ry*Math.sin(a),u=p[i-1]; p.push([u[0]+Math.hypot(x-u[1],y-u[2]),x,y]); }
  const tot=p[N][0],uso=Math.min(tot,(n-1)*(B+(cel?26:34))),ini=(tot-uso)/2; return Array.from({length:n},(_,i)=>{ const d=n<2?tot/2:ini+uso*i/(n-1),k=p.findIndex(q=>q[0]>=d-1e-6); return [p[k<0?N:k][1],p[k<0?N:k][2]]; }); }
function montaPop(novo){ const {c,m,n}=POP,B=cel17()?54:68,l=botoesPop(c,m),P=arco17(l.length,B); if(m==='come'&&l.length<2){ fechaPop(); return aviso('Sem comida. Faça ração no Moinho.','racao_a'); }
  const br=(i,v,k)=>`<span>${im(i)}<u class="${v<30?'mal':''}"><i class="${k}" style="width:${v}%"></i></u></span>`;
  n.innerHTML=l.map((b,i)=>`<button class="bola17 ${b.on?'quer':''}" data-a="${b.a}" data-v="${esc(b.v)}" style="left:${P[i][0]}px;top:${P[i][1]}px;animation-delay:${i*18}ms" aria-label="${esc(b.t)}">${b.vo?'<b class="vo17">‹</b>':im(b.i,'g')}${b.q?`<em>${b.q}</em>`:''}<small>${esc(b.t)}</small></button>`).join('')+`<div class="ficha17"><b>${esc(c.nome)}</b><div>${br('racao_a',c.fome,'a')}${br('bolinha',c.div,'dv')}${br('banheira',c.hig,'v')}${br('amor',c.car,'r')}</div></div>`;
  POP.w=(cel17()?172:206)+B/2+14; POP.t=-Math.min(...P.map(p=>p[1]))+B/2+8; POP.b=(cel17()?52:72)+62;
  if(novo){ const z=CAM.z,p=fr(c._x,c._y),k=fr(CAM.x,CAM.y),[a,b]=[(p[0]-k[0])*z+LW/2,(p[1]-c._h-.42*c._e-k[1])*z+LH/2],mx=POP.w+8; CAM.segue=false; CAM.vx=CAM.vy=0; const [qx,qy]=DT((a-lim(a,mx,Math.max(mx,LW-mx)))/z,(b-lim(b,POP.t+8,Math.max(POP.t+8,LH-POP.b-8)))/z); CAM.x+=qx; CAM.y+=qy; FX.toque(); } poePop(); }
function poePop(){ const {c,n,w,t,b}=POP,[x,y]=tela(c._x,c._h+.42*c._e,c._y); n.style.transform=`translate(${lim(x,w,Math.max(w,LW-w)).toFixed(1)}px,${lim(y,t+4,Math.max(t+4,LH-b-4)).toFixed(1)}px)`; }
/* a câmera chega perto durante o cuidado e depois volta para onde estava */
function perto17(c,f){ fechaPop(); const cam=[CAM.x,CAM.y]; CAM.foco=c; f(); if(CAM.foco===c) VOLTA17={c,cam,t:.3}; }
LIGA13.quadro.push(dt=>{ if(POP){ if(ABERTO||MODO||CN||CAM.foco||!aqui().includes(POP.c)) fechaPop(); else { if(POP.c.st_&&POP.c.st_.m==='espera') POP.c.st_.t=Math.max(POP.c.st_.t,3); poePop(); } }
  const v=VOLTA17; if(v){ if(CAM.foco!==v.c||ABERTO) VOLTA17=null; else if(v.c.st_&&v.c.st_.m==='cena'||EU.path.length||EU.t>0) v.t=.5; else if((v.t-=dt)<0){ VOLTA17=null; CAM.foco=null; [CAM.x,CAM.y]=v.cam; } } });

/* arrastar um botão até o gato, como quem leva a comida na mão */
let ARR17=null; const fim17=()=>{ if(ARR17&&ARR17.g) ARR17.g.remove(); if(POP) POP.n.classList.remove('leva17'); ARR17=null; };
document.addEventListener('pointerdown',e=>{ const b=e.target.closest&&e.target.closest('#pop17 .bola17'); fim17(); if(b&&CENA17.has(b.dataset.a)) ARR17={b,id:e.pointerId,x:e.clientX,y:e.clientY}; },true);
document.addEventListener('pointermove',e=>{ const a=ARR17; if(!a||a.id!==e.pointerId||!POP) return; if(!a.g&&Math.hypot(e.clientX-a.x,e.clientY-a.y)>16){ a.g=a.b.querySelector('.ic').cloneNode(); a.g.className='mao17'; document.body.append(a.g); POP.n.classList.add('leva17'); } if(a.g) a.g.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`; },true);
document.addEventListener('pointerup',e=>{ const a=ARR17; if(!a||a.id!==e.pointerId) return; const c=POP&&POP.c,foi=a.g,b=a.b; fim17(); if(!foi||!c) return; const [x,y]=tela(c._x,c._h+.42*c._e,c._y); if(Math.hypot(e.clientX-x,e.clientY-y)<Math.max(58,CAM.az*.8)) b.click(); },true);
document.addEventListener('pointercancel',fim17,true);

Object.assign(A2,{ pop17:v=>{ if(!POP) return; POP.m=v; FX.toque(); montaPop(); }, gato17:v=>{ const c=gt(v); fechaPop(); abaG='cuidar'; telaGato(c); },
  rec17:()=>{ const h=z13().hud17; h.r=h.r?0:1; FX.toque(); aplica17(); salva(); }, miss17:()=>{ const h=z13().hud17; h.q=document.body.classList.contains('etiq17')?1:0; FX.toque(); aplica17(); salva(); } });
