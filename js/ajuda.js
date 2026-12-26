'use strict';
/* ==================== Diego ajudante: trabalha na fazenda e cuida dos gatos (atualização 19) ====================
   Ele usa o estoque da vila e as mesmas regras da personagem. Cuidar dos gatos não conta para os objetivos do livro.
   O salário é um abraço por dia: com o abraço dado, ele anda e trabalha mais rápido. */
const TAR19={ comida:['racao_a','Comida','Enche o comedouro, dá ração a quem tem fome e faz mais no Moinho.'], banho:['banho','Banho e escova','Cuida de quem está sujinho, embolado ou de unha comprida.'], mimo:['amor','Carinho e brincadeira','Faz companhia para quem está carente ou entediado.'], horta:['cesta','Colher e regar','Molha os canteiros e colhe o que amadureceu.'], planta:['trigo','Plantar de novo','Replanta o que colheu. As sementes saem das suas moedas.'], prod:['mochila','Recolher produtos','Guarda no Inventário o que as construções terminaram.'], casa:['estrela','Limpar a casa','Passa pano nas pegadas de lama.'] };
const D19={t:null,ini:0,fora:10,nao:{},falta:0}; let tPres19=520;
const t19=()=>S.z&&S.z.v13&&S.z.v13.trab, emp19=()=>{ const t=t19(); return !!(t&&t.on&&S.criado&&!tutOn()); }, pago19=()=>S.z.dg.ab===S.dia;
LIGA13.prep.push(z=>{ falta13(z,{trab:{on:0,q:{},h:{},hd:0,tot:0}}); for(const k in TAR19) if(z.trab.q[k]===undefined) z.trab.q[k]=k==='planta'?0:1; });
const noLar19=()=>LUGAR==='fazenda'||LUGAR==='casa'&&!naCas();
function fez19(k){ const t=t19(); if(t.hd!==S.dia){ t.hd=S.dia; t.h={}; } t.h[k]=(t.h[k]||0)+1; t.tot++; }
const racao19=c=>{ const l=['racao_a','racao_f','racao_s'].filter(k=>tem(k)); return c&&l.find(k=>IT[k].para===estagio(c))||l[0]; };

/* ---------- o que há para fazer, com a prioridade de cada coisa ---------- */
function lista19(os,gs,perto){ const q=t19().q,l=[],agora=Date.now(),add=(p,k,e,o)=>{ const id=k+(e.id||''); if((D19.nao[id]||0)>AGORA) return; l.push({p:p-(perto?longe(DG,e)*.9:0),k,id,...o}); }, meio=o=>({id:o.id,x:o.x+larg(o)/2,y:o.y+fund(o)}); let falta=0;
  for(const c of gs){ if(c.hosp||c.fome===undefined) continue; const s=c.st_||{}; if(perto&&(!(s.m==='senta'||s.m==='dorme'&&s.sol18===undefined||s.m==='anda'&&(!s.depois||s.depois==='canto18'))||typeof POP!=='undefined'&&POP&&POP.c===c)) continue; const dor=perto&&s.m==='dorme';
    if(q.comida&&c.fome<(dor?22:46)){ const k=racao19(c); if(k) add(120-c.fome,'comer',c,{c,item:k}); else falta=1; }
    if(dor||c.idade<1) continue; if(q.banho&&!c.doente){ if(c.hig<50||c.lama>35) add(88-Math.min(c.hig,60),'banho',c,{c}); if(RACAS[c.raca].pelo&&c.emb>55) add(c.emb*.55,'escovar',c,{c}); if(c.unha>78) add(38,'unhas',c,{c}); }
    if(q.mimo){ if(c.car<50) add(84-c.car,'carinho',c,{c}); if(c.div<48&&!c.doente) add(82-c.div,'brincar',c,{c,item:sorteia(['varinha','bolinha','ratinho'])}); } }
  for(const o of os){ if(o.t==='comedouro'&&q.comida&&(o.por||0)<=2){ if(racao19()) add(66-(o.por||0)*6,'enche',meio(o),{o}); else falta=1; }
    if(q.comida&&o.t==='moinho'&&(S.inv.racao_a||0)+(S.inv.racao_f||0)+(S.inv.racao_s||0)<4&&(o.fila||[]).length<2){ const k=['racao_a','racao_f','racao_s'].find(k=>IT[k].nv<=S.nv&&Object.entries(IT[k].r).every(([r,n])=>tem(r,n))); if(k) add(60,'moer',meio(o),{o,item:k}); }
    if(q.prod&&o.fila&&prontoDe(o)) add(50,'recolhe',meio(o),{o});
    if(o.t==='canteiro'){ const f=fase(o); if(q.horta&&f===2) add(48,'colhe',meio(o),{o}); else if(q.horta&&f>=0&&f<2&&o.reg!==o.ini) add(40,'rega',meio(o),{o}); else if(q.planta&&f<0&&o.u19&&IT[o.u19]&&naEpoca(o.u19)&&S.coins>=IT[o.u19].custo+30) add(36,'planta',meio(o),{o,item:o.u19}); } }
  if(perto&&q.casa&&LUGAR==='casa') for(const p of (S.casa.peg||[]).slice(0,12)) add(44,'limpa',{x:p[0],y:p[1],id:Math.round(p[0]*9)+'_'+Math.round(p[1]*9)},{g:{x:p[0],y:p[1]}});
  D19.falta=falta; return l.sort((a,b)=>b.p-a.p); }

/* ---------- o efeito de cada tarefa. ve: está acontecendo na tela ---------- */
function efeito19(j,ve){ const {k,c,o,item}=j,pos=o&&{x:o.x+larg(o)/2,y:o.y+fund(o)-.4};
  if(c&&!S.gatos.includes(c)||o&&!(ve?L[LUGAR].objs():S.objs).includes(o)) return false;
  if(k==='comer'){ if(!tem(item)) return false; tira(item); come(c,item); if(ve) flut(c,'',item); fez19('comida'); }
  else if(k==='banho'){ c.hig=100; aguaT(c); if(ve) flut(c,'','banho'); fez19('banho'); }
  else if(k==='escovar'){ c.emb=lim(c.emb-60); c.hig=lim(c.hig+8); c.car=lim(c.car+6); if(c.emb<=26) c.bri=BRILHO; if(Date.now()>(c.escT||0)){ poe('la',1); c.escT=Date.now()+45000; if(ve) flut(c,'+1','la'); } fez19('banho'); }
  else if(k==='unhas'){ c.unha=0; if(ve) flut(c,'','unha'); fez19('banho'); }
  else if(k==='carinho'){ c.car=lim(c.car+30); c.temp=lim(c.temp+(c.temp<0?14:0),-100,100); if(ve) flut(c,'','amor'); fez19('mimo'); }
  else if(k==='brincar'){ c.div=lim(c.div+32); musculo(c,3); if(ve) flut(c,'',item||'bolinha'); fez19('mimo'); }
  else if(k==='enche'){ const r=racao19(); if(!r||o.por>=9) return false; tira(r); o.r_=r; o.por=Math.min(9,(o.por||0)+3); if(ve) flut(pos,'',r); fez19('comida'); }
  else if(k==='moer'){ if((o.fila||[]).length>3||!Object.entries(IT[item].r).every(([r,n])=>tem(r,n))) return false; for(const r in IT[item].r) tira(r,IT[item].r[r]); o.fila=o.fila||[]; const i=Math.max(Date.now(),o.fila.length?o.fila[o.fila.length-1].fim:0); o.fila.push({i:item,fim:i+tFaz(item)*1000}); if(ve) flut(pos,'',item); fez19('comida'); }
  else if(k==='colhe'){ if(fase(o)!==2) return false; o.u19=o.cult; if(ve) colhe(o); else { const q=o.cult; o.cult=null; poe(q,2+(Math.random()<.25?1:0)+(esp('plantio','e1')?1:0)); ganha({xp:1}); conta('colher'); } fez19('horta'); }
  else if(k==='rega'){ if(!o.cult||fase(o)>1||o.reg===o.ini) return false; o.ini-=tPlanta(o.cult)*250; o.reg=o.ini; if(ve) flut(pos,'','regador'); fez19('horta'); }
  else if(k==='planta'){ const i=IT[item]; if(o.cult||!naEpoca(item)||S.coins<i.custo) return false; S.coins-=i.custo; o.cult=item; o.ini=Date.now(); if(ve) nasce17(o,'brota'); hud(); fez19('planta'); }
  else if(k==='recolhe'){ if(!prontoDe(o)) return false; if(ve) recolhe(o); else { const p=o.fila.filter(f=>f.fim<=Date.now()); o.fila=o.fila.filter(f=>f.fim>Date.now()); for(const f of p){ poe(f.i,1); conta('fez_'+o.t); } ganha({xp:p.length*3}); } fez19('prod'); }
  else if(k==='limpa'){ const g=j.g,n=(S.casa.peg||[]).length; S.casa.peg=(S.casa.peg||[]).filter(p=>Math.hypot(p[0]-g.x,p[1]-g.y)>1.35); if(S.casa.peg.length===n) return false; PANO.push({x:g.x,y:g.y,t:.7}); fez19('casa'); }
  return true; }

/* ---------- ele anda até lá e trabalha ---------- */
const CENA19={comer:1,banho:1,escovar:1,unhas:1,carinho:1,brincar:1}, SEG19={enche:1.3,moer:1.4,colhe:.7,rega:1,planta:.8,recolhe:1,limpa:.9};
const MAO19={comer:j=>j.item,enche:()=>racao19(),moer:()=>'trigo',colhe:()=>'cesta',rega:()=>'regador',planta:j=>j.item,recolhe:()=>'cesta',escovar:()=>'escova',brincar:j=>j.item};
/* onde ele fica para fazer a tarefa */
function lado19(j){ let l=[]; if(j.c) l=[[1,0],[-1,0],[1,1],[-1,1],[0,1],[0,-1]].map(([a,b])=>[Math.floor(j.c.x)+a,Math.floor(j.c.y)+b]); else if(j.g) l=[[Math.floor(j.g.x),Math.floor(j.g.y)],[Math.floor(j.g.x)+1,Math.floor(j.g.y)],[Math.floor(j.g.x)-1,Math.floor(j.g.y)]]; else { const o=j.o,w=larg(o),h=fund(o); for(let i=0;i<w;i++) l.push([o.x+i,o.y+h]); for(let i=0;i<h;i++) l.push([o.x-1,o.y+i],[o.x+w,o.y+i]); if(o.t==='canteiro') l.push([o.x,o.y]); }
  l=l.filter(([x,y])=>livre(x,y)).map(([x,y])=>[x+.5,y+.5]); if(!j.o) l.sort((a,b)=>Math.hypot(a[0]-DG.x,a[1]-DG.y)-Math.hypot(b[0]-DG.x,b[1]-DG.y)); for(const [x,y] of l.slice(0,4)){ if(Math.hypot(x-DG.x,y-DG.y)<.4) return [[x,y]]; const p=rota(DG.x,DG.y,x,y),f=p[p.length-1]; if(f&&Math.hypot(f[0]-x,f[1]-y)<.8) return p; } return null; }
function comeca19(){ const l=lista19(L[LUGAR].objs(),aqui(),true); for(const j of l.slice(0,5)){ const p=lado19(j); if(!p){ D19.nao[j.id]=AGORA+25; continue; } D19.t=j; DG.path=p; DG.fase='trab'; DG.pose=''; DG.t=24; if(j.c){ larga(j.c); j.c.path=[]; j.c.st_={m:'espera',t:24}; } return true; } return false; }
function para19(){ const j=D19.t; D19.t=null; if(j&&j.c&&j.c.st_&&(j.c.st_.dg||j.c.st_.m==='espera'&&DG.fase==='trab')) j.c.st_={m:'senta',t:2}; if(DG.fase==='trab'||DG.fase==='faz'){ DG.fase='fica'; DG.pose=''; DG.t=rnd(1,2); DG.path=[]; } }
function chegou19(){ const j=D19.t,c=j.c; if(c){ const s=c.st_||{}; if(!S.gatos.includes(c)||s.m!=='espera'||longe(c,DG)>2.2) return para19(); viraD(c); c.vira=fr(DG.x,DG.y)[0]<fr(c.x,c.y)[0]; const seg=CENA[j.k].seg; c.st_={m:'cena',k:j.k,item:j.item,t:seg+1.2,t0:AGORA,lado:c.vira?-1:1,dg:1}; DG.pose='cuida'; DG.t=seg; } else { viraD(j.g||{x:j.o.x+larg(j.o)/2,y:j.o.y+fund(j.o)/2}); DG.pose='planta'; DG.t=SEG19[j.k]*(pago19()?.75:1); } DG.fase='faz'; }
function acaba19(){ const j=D19.t,c=j.c; if(c&&!(c.st_&&c.st_.dg)) return para19(); if(c){ c.mimado=2.4; c.st_=j.k==='brincar'?{m:'brinca',t:4}:{m:'senta',t:rnd(3,6)}; } if(!efeito19(j,true)) D19.nao[j.id]=AGORA+20; D19.t=null; DG.pose=''; DG.fase='fica'; DG.t=['colhe','rega','planta','limpa'].includes(j.k)?.15:pago19()?rnd(.6,1.6):rnd(2,4.5); }

/* chamado a cada quadro, antes da visita normal do Diego. true: já cuidou deste quadro */
function trab19(dt){ if(!S.z||!S.z.v13) return false; if(!emp19()){ if(D19.t) para19(); D19.ini=1; return false; }
  if(!D19.ini){ D19.ini=1; if(FORA12>600) volta19(); }
  if((!noLar19()||LUGAR==='casa')&&!naCas()&&!DG.enc&&(D19.fora-=dt)<=0){ D19.fora=pago19()?9:14; const l=lista19(S.objs,LUGAR==='casa'?[]:S.gatos.filter(c=>!sumiu(c)&&!S.leva.includes(c.id)),false); if(l[0]&&!efeito19(l[0],false)) D19.nao[l[0].id]=AGORA+20; }
  if(!noLar19()){ if(DG.tr){ DG.tr=0; D19.t=null; if(!naCas()) DG.on=false; } return false; }
  if(!DG.on||DG.l!==LUGAR){ D19.t=null; const v=vaga(EU.x,EU.y,2,5)||vaga(EU.x,EU.y,1,9); if(!v) return true; Object.assign(DG,{on:true,x:v[0],y:v[1],path:[],fase:'fica',pose:'',t:1.5,fala:0,pres:DG.on?DG.pres:0,n:0,l:LUGAR}); }
  DG.tr=1; DG.fim=AGORA+100; if(!DG.pres&&calmo()&&(tPres19-=dt)<=0){ tPres19=rnd(520,760); DG.pres=1; S.z.dg.n++; }
  if(DG.fase==='tchau'){ DG.fase='fica'; DG.pose=''; DG.path=[]; DG.t=.5; }
  if(!['fica','trab','faz'].includes(DG.fase)){ if(D19.t) D19.t=null; D19.oi=1; return false; } if(D19.oi){ D19.oi=0; if(DG.fase==='fica') DG.t=Math.max(DG.t,3); }
  if(MODO&&MODO.t!=='laser'&&D19.t) para19();
  const cheg=segueRota(DG,pago19()?4.1:3.2,dt); DG.faz=cheg?DG.pose:'anda'; if(DG.fala>0) DG.fala-=dt; DG.t-=dt;
  if(DG.fase==='trab'){ if(cheg) chegou19(); else if(DG.t<0){ D19.nao[D19.t.id]=AGORA+20; para19(); } else if(D19.t.c&&(!D19.t.c.st_||D19.t.c.st_.m!=='espera')) para19(); }
  else if(DG.fase==='faz'){ if(D19.t.c&&!(D19.t.c.st_&&D19.t.c.st_.dg)) para19(); else if(DG.t<=0) acaba19(); }
  else if(DG.t<=0){ DG.pose=''; if(MODO&&MODO.t!=='laser'||CN||PALCO||TRE||ABERTO) DG.t=.6; else if(!comeca19()){ DG.t=rnd(3,6); if(Math.random()<.5){ const v=vaga(DG.x,DG.y,1.5,5); if(v&&longe({x:v[0],y:v[1]},EU)<14) DG.path=rota(DG.x,DG.y,...v); } } }
  return true; }
/* com o jogo fechado ele também cuidou da vila, com a ração que havia */
function volta19(){ const q=t19().q; let n=0; for(const c of S.gatos){ if(sumiu(c)) continue; if(q.comida&&c.fome<72){ const k=racao19(c); if(k){ tira(k); c.fome=78; n++; } } if(q.banho){ c.hig=Math.max(c.hig,80); if(c.emb>40) c.emb=30; if(c.unha>60) c.unha=20; c.lama=0; n++; } if(q.mimo){ c.car=Math.max(c.car,72); c.div=Math.max(c.div,70); n++; } } for(const o of S.objs) for(const k of ['colhe','recolhe','enche']) if(q[{colhe:'horta',recolhe:'prod',enche:'comida'}[k]]&&(k==='colhe'?o.t==='canteiro'&&fase(o)===2:k==='recolhe'?o.fila&&prontoDe(o):o.t==='comedouro'&&(o.por||0)<4)&&efeito19({k,o},false)) n++; if(n) setTimeout(()=>{ if(!CN&&!ABERTO) aviso('O Diego cuidou da vila enquanto você esteve fora.','amor'); },5200); }

/* ---------- desenho: chapéu de palha e a ferramenta na mão ---------- */
function chapeu19(q,x,y,u,vira){ const m=ARTE.MDI,li=Math.floor(q/4),v=li===2?'b':li===1||q===13||q===14?'s':'f',i=img('x_palha'+v); if(!i) return; const [cx,cy]=m.cab[q],e=u/T*1.06,W=v==='s'?98:96,H=W*i.height/i.width; G.save(); G.translate(x,y); G.scale(vira?-e:e,e); G.drawImage(i,-m.w/2+cx-W/2,-m.pes[q]+cy+7-H*.42,W,H); G.restore(); }
/* na câmera inclinada ele fica ao lado do gato na tela, e não no quadrado vizinho */
function pos19(){ const c=DG.fase==='faz'&&D19.t&&D19.t.c; if(!c||!diag()||c._x===undefined) return [DG.x,DG.y]; const [a,b]=DT((c.st_&&c.st_.lado||1)*.92,-.03); return [c._x+a,c._y+b]; }
function desDiego19(D,ve){ if(!DG.on||!ve(DG.x,DG.y,1.5)) return; const j=D19.t,c=DG.fase==='faz'&&j&&j.c,[ux,uy]=pos19();
  D.push([DG.y+.01,()=>{ sombra(DG.x,DG.y-.03,.36,.36); let [q,v]=quadroPessoa(DG,DG.faz); if(c&&diag()) v=(c.st_&&c.st_.lado||1)>0; const b=c?Math.sin(AGORA*6)*.018:0; desenhaDiego(G,q,(DG.x+b)*U,DG.y*U,U,v); if(!DG.tr) return; if(LUGAR==='fazenda') chapeu19(q,(DG.x+b)*U,DG.y*U,U,v);
    if(j&&!c&&MAO19[j.k]){ const k=MAO19[j.k](j),l=Math.floor(q/4),d=v?-1:1,w=DG.fase==='faz'?Math.sin(AGORA*9)*.12:0; if(k&&l!==2) icone(k,DG.x+d*(l===1||q>12?.3:.27),DG.y-(q===14?.42:.55),.42,{gira:w,vira:d<0}); if(j.k==='rega'&&DG.fase==='faz') for(let i=0;i<5;i++){ const t=(AGORA*1.8+i*.2)%1; gota(DG.x+d*(.45+acaso(i,3)*.25),DG.y-.35+t*.4,.05,1-t); } } },ux,uy,[DG.x,DG.y]]); }

/* ---------- telas ---------- */
const FAZ19={comer:'Dando comida para',banho:'Dando banho em',escovar:'Escovando',unhas:'Cortando as unhas de',carinho:'Fazendo carinho em',brincar:'Brincando com',enche:'Enchendo o comedouro',moer:'Fazendo ração no Moinho',colhe:'Colhendo',rega:'Regando a plantação',planta:'Plantando',recolhe:'Recolhendo produtos',limpa:'Limpando o chão da casa'};
const agora19=()=>{ const j=D19.t; return D19.falta&&!j?'Acabou a ração. Colha trigo e milho para ele fazer mais.':j?FAZ19[j.k]+(j.c?' '+esc(j.c.nome):''):'Procurando o que fazer'; };
function telaAjuda19(){ abre(()=>{ const t=t19(),h=t.hd===S.dia?t.h:{}; if(!t.on) return {t:'Diego ajudante',c:`<div class="heroi"><img class="ret xg" src="${rostoD()}" alt="Diego"></div><p class="c">Contrate o Diego para trabalhar na fazenda. Ele cuida dos gatos, da horta e da casa com você.</p><div class="mini brin">${['comida','banho','mimo','horta','prod','casa'].map(k=>`<div class="ac">${im(TAR19[k][0],'g')}<span>${TAR19[k][1]}</span></div>`).join('')}</div><p class="c"><b>Salário:</b> um abraço por dia.</p><div class="lin c">${bt('aj19c','','Contratar')}</div>`};
    return {t:'Diego ajudante',c:`<div class="item">${`<img class="ret" src="${rostoD()}" alt="Diego">`}<div><b>${agora19()}</b><small>${pago19()?'Abraço de hoje recebido: está trabalhando mais rápido.':'Um abraço hoje deixa ele mais rápido.'}</small></div>${pago19()||!DG.on?'':bt('dgAbraco','','Abraçar')}</div><div class="lista">${Object.entries(TAR19).map(([k,[i,n,d]])=>`<div class="item">${im(i,'g')}<div><b>${n}</b><small>${d}${h[k]?` <b>Hoje: ${h[k]}</b>`:''}</small></div>${bt('aj19q',k,t.q[k]?'Sim':'Não',t.q[k]?'':'cl')}</div>`).join('')}</div><p class="c dica">Ele usa a ração do seu Inventário. Os objetivos do Livro dos Gatos continuam sendo só seus.</p><div class="lin c">${bt('aj19f','','Dar folga','cl')}${bt('fecha','','Pronto')}</div>`}; }); }
Object.assign(A2,{ ajuda19:()=>telaAjuda19(), aj19q:k=>{ const q=t19().q; q[k]=q[k]?0:1; FX.toque(); if(!q[k]) para19(); salva(); redesenha(); },
  aj19c:()=>{ if(tutOn()) return; t19().on=1; D19.nao={}; tPres19=rnd(520,760); fecha(); FX.nivel(); if(noLar19()){ if(!DG.on){ vemDiego(); DG.pres=0; } else if(DG.fase!=='vem') oiDiego(); DG.fala=3.4; } aviso('O Diego começou a trabalhar na fazenda!','amor'); salva(); },
  aj19f:()=>{ para19(); t19().on=0; DG.tr=0; DG.fim=AGORA+20; DG.t=2; FX.toque(); fecha(); aviso('O Diego está de folga. Ele continua vindo te visitar.','amor'); salva(); } });
MAIS13.juntos.push(()=>{ const t=t19(); return ['ajuda19','','regador','Diego ajudante',t.on?agora19():'Contrate para cuidar da fazenda',!t.on]; });
