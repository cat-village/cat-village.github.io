'use strict';
/* Livro dos Gatos: todos os gatos do jogo. Quem ainda não foi encontrado fica em silhueta preta e, ao toque, mostra o objetivo.
   Inventário: ferramentas e tudo o que está guardado. */
M.itens4='regador enxada cesta vara mochila livro maleta camera xampu martelo costura guia'.split(' ');

/* ==================== objetivos ==================== */
/* t: o que fazer, q: quantas vezes, v: contador de S.st ou uma conta própria, noite: só aparece no escuro */
const OBJ={
  srd:{t:'Faça carinho em um gato.',q:1,v:'carinho'}, brasileiro:{t:'Dê 8 refeições aos seus gatos.',q:8,v:'alimentar'}, siames:{t:'Faça carinho 15 vezes.',q:15,v:'carinho'},
  persa:{t:'Escove os gatos 10 vezes.',q:10,v:'escovar'}, british:{t:'Dê 25 refeições aos seus gatos.',q:25,v:'alimentar'}, mainecoon:{t:'Colha 80 canteiros.',q:80,v:'colher'},
  sphynx:{t:'Faça 4 tosas.',q:4,v:'tosar'}, bengal:{t:'Ensine 4 truques aos seus gatos.',q:4,v:'truque'}, fold:{t:'Compre 15 móveis ou enfeites.',q:15,v:()=>cta('comprar')+cta('movel')},
  ragdoll:{t:'Faça carinho 40 vezes.',q:40,v:'carinho'}, abissinio:{t:'Brinque com os gatos 12 vezes.',q:12,v:'brincar'}, angora:{t:'Dê 8 banhos.',q:8,v:'banho'},
  van:{t:'Pesque 10 vezes no laguinho.',q:10,v:'pesca'}, munchkin:{t:'Receba 2 ninhadas de filhotes.',q:2,v:'nascer'}, russo:{t:'Ponha os gatos para dormir 6 vezes.',q:6,v:'ninar'},
  bombaim:{t:'Brinque com a caneta laser 10 vezes.',q:10,v:'laser'}, curl:{t:'Corte as unhas dos gatos 8 vezes.',q:8,v:'unhas'}, devon:{t:'Faça 8 brinquedos no Ateliê.',q:8,v:'fez_atelie'},
  noruegues:{t:'Entregue 15 pedidos do caminhão.',q:15,v:'pedido'},
  exotico:{t:'Faça 8 petiscos na Cozinha de Petiscos.',q:8,v:'fez_cozinha'}, himalaio:{t:'Encontre o Persa e o Siamês.',q:2,v:()=>['persa','siames'].filter(k=>S.album[k]).length}, manx:{t:'Dê 6 aulas de truques com o apito.',q:6,v:'treino'},
  bobtail:{t:'Vá 8 vezes à cidade.',q:8,v:'cidade'}, selkirk:{t:'Faça 12 rações no Moinho.',q:12,v:'fez_moinho'}, siberiano:{t:'Regue a plantação 10 vezes.',q:10,v:'regar'}, toyger:{t:'Faça dois gatos brincarem juntos 5 vezes.',q:5,v:'juntos'},
  savannah:{t:'Tenha 4 cômodos na Casa dos Gatos.',q:4,v:()=>S.casa.com.length}, lykoi:{t:'Cure 5 gatos no veterinário.',q:5,v:'curar'}, khao:{t:'Participe 3 vezes do concurso no Café.',q:3,v:'concurso'},
  estelar:{t:'Encontre 15 raças diferentes.',q:15,v:()=>nRacas()},
  jinu:{t:'Faça carinho 10 vezes.',q:10,v:'carinho'}, elvis:{t:'Brinque com a caneta laser 5 vezes.',q:5,v:'laser',noite:1}, cellive:{t:'Tenha 12 flores ou margaridas plantadas na fazenda.',q:12,v:()=>noJardim('flores','margarida')},
  corina:{t:'Participe do concurso no Café da cidade.',q:1,v:'concurso'}, lumi:{t:'Tenha 4 postes de luz na fazenda.',q:4,v:()=>noJardim('poste'),noite:1}, bigode:{t:'Entregue 8 pedidos do caminhão.',q:8,v:'pedido'},
  pantera:{t:'Pesque 5 vezes no laguinho.',q:5,v:'pesca',noite:1}, violetta:{t:'Conheça os outros sete gatos secretos.',q:7,v:()=>SECRETOS.filter(k=>k!=='violetta'&&S.album[k]).length}
};
const valObj=k=>{ const o=OBJ[k]; return Math.min(o.q,typeof o.v==='function'?o.v():cta(o.v)); }, feito=k=>valObj(k)>=OBJ[k].q, podeVir=k=>feito(k)&&(!OBJ[k].noite||NOITE());

/* ==================== capítulos ==================== */
/* c: colunas, pp: gatos por página (sem pp, o capítulo cabe em uma só) */
const CAPS={ raca:{t:'Raças',c:4,pp:16,l:()=>NORMAIS}, vira:{t:'Vira-latas',c:3,l:()=>RACAS.srd.pel}, cor:{t:'Cores raras',c:3,l:()=>Object.keys(RARAS)}, secreto:{t:'Secretos',c:3,l:()=>SECRETOS} };
const maiusc=s=>s[0].toUpperCase()+s.slice(1), temL=(cap,k)=>!!(cap==='vira'?S.livro.p[k]:cap==='cor'?S.cores[k]:S.album[k]), idL=(cap,k)=>cap+'|'+k;
const nomeL=(cap,k)=>cap==='vira'?maiusc(PEL[k]):cap==='cor'?RARAS[k].t:RACAS[k].n, novoL=(cap,k)=>temL(cap,k)&&!S.livro.v[idL(cap,k)];
const gatoL=(cap,k,idade=10)=>({id:-9,nome:temL(cap,k)?nomeL(cap,k):'Gato misterioso',raca:cap==='raca'||cap==='secreto'?k:'srd',pel:cap==='raca'?RACAS[k].pel[0]:cap==='secreto'?RACAS[k].pel[0]:k,idade,acc:[]});
const moraL=(cap,k)=>S.gatos.filter(c=>cap==='raca'||cap==='secreto'?c.raca===k:c.pel===k&&(cap==='cor'||c.raca==='srd')), esperaL=()=>S.abrigo.gatos.find(c=>c.livro);
const novosL=()=>Object.keys(CAPS).reduce((n,cap)=>n+CAPS[cap].l().filter(k=>novoL(cap,k)).length,0);
/* onde encontrar o gato de uma pelagem, para mostrar os pais das cores raras */
const paiL=p=>RARAS[p]?['cor',p]:RACAS.srd.pel.includes(p)?['vira',p]:['raca',Object.keys(RACAS).find(r=>RACAS[r].pel[0]===p)];

/* ==================== o livro ==================== */
let LIV={cap:'raca',k:null,vira:0};
function telaLivro(cap,k){ if(cap){ LIV.cap=cap; LIV.k=k; } else { const a=Object.keys(CAPS).find(c=>CAPS[c].l().some(k=>novoL(c,k))); if(a){ LIV.cap=a; LIV.k=CAPS[a].l().find(k=>novoL(a,k)); } else if(esperaL()) LIV={cap:'raca',k:esperaL().raca,vira:0}; } if(!CAPS[LIV.cap].l().includes(LIV.k)) LIV.k=CAPS[LIV.cap].l()[0]; $('#aviso').classList.remove('on');
  abre(()=>{ const cap=LIV.cap,L=CAPS[cap].l(),pp=CAPS[cap].pp||L.length,np=Math.ceil(L.length/pp),pg=Math.floor(L.indexOf(LIV.k)/pp),l=L.slice(pg*pp,pg*pp+pp),tot=Object.keys(CAPS).map(c=>[c,CAPS[c].l().filter(k=>temL(c,k)).length,CAPS[c].l().length]),v=LIV.vira; LIV.vira=0; if(temL(cap,LIV.k)) S.livro.v[idL(cap,LIV.k)]=1;
    return {t:'Livro dos Gatos',h:`Livro dos Gatos <small>${tot.reduce((n,t)=>n+t[1],0)} de ${tot.reduce((n,t)=>n+t[2],0)} encontrados</small>`,cls:'livro',abas:tot.map(([c,n,m])=>[c,`${CAPS[c].t} <i>${n}/${m}</i>${CAPS[c].l().some(k=>novoL(c,k))?'<u></u>':''}`]),aba:cap,
      c:`<div class="aberto"><div class="pag esq ${np>1?'folhas':''}" style="--c:${CAPS[cap].c}">${l.map(k=>{ const t=temL(cap,k),p=!t&&OBJ[k]&&cap!=='vira'&&feito(k); return `<button class="gl ${t?'':'bloq'} ${k===LIV.k?'on':''}" data-a="livSel" data-v="${k}" aria-label="${t?esc(nomeL(cap,k)):'Gato misterioso, toque para ver o objetivo'}">${im2(gatoL(cap,k))}<span>${t?esc(nomeL(cap,k)):'???'}</span>${novoL(cap,k)?'<em>Novo</em>':p?'<em class="ok">Pronto</em>':''}</button>`; }).join('')}${np>1?folheiaL(cap,L,pp,np,pg):''}</div><div class="pag dir ${v?'vira':''}">${pagL(cap,LIV.k)}</div></div>`}; });
  ABERTO.muda=c=>{ LIV.cap=c; LIV.k=CAPS[c].l().find(k=>novoL(c,k))||CAPS[c].l()[0]; LIV.vira=1; FX.toque(); const n=$('#painel .corpo'); if(n) n.scrollTop=0; }; ABERTO.ao=()=>{ marcaL(); salva(); }; }
/* setas para virar a página; a bolinha avisa que há novidade do outro lado */
function folheiaL(cap,L,pp,np,pg){ const seta=(p,s,n)=>`<button data-a="livPag" data-v="${p}" aria-label="${n}" ${p<0||p>=np?'disabled':''}>${s}${p>=0&&p<np&&L.slice(p*pp,p*pp+pp).some(k=>novoL(cap,k)||!temL(cap,k)&&OBJ[k]&&feito(k))?'<u></u>':''}</button>`; return `<div class="folheia">${seta(pg-1,'‹','Página anterior')}<span>Página ${pg+1} de ${np}</span>${seta(pg+1,'›','Próxima página')}</div>`; }
function pagL(cap,k){ const R=RACAS[k],t=temL(cap,k),C=cap==='cor'?'#b0487f':cap==='vira'?RAR[0].c:RAR[R.rar].c,etq=`<i class="rar" style="background:${C}">${cap==='cor'?'Cor rara':cap==='vira'?'Vira-lata':RAR[R.rar].n}</i>`;
  if(t){ const m=moraL(cap,k),pelo=(cap==='raca'||cap==='secreto'?R:RACAS.srd).pelo; return `<div class="fotoL">${im2(gatoL(cap,k),'xg')}${im2(gatoL(cap,k,2),'fi')}</div><h3>${esc(nomeL(cap,k))}</h3>${etq}<p>${cap==='cor'?RARAS[k].d:cap==='vira'?RACAS.srd.d:R.d}</p><p class="fatos"><span>Pelo <b>${['nenhum','curto','longo','muito longo'][pelo]}</b></span><span>Tamanho <b>${R&&R.tam?'grande':'médio'}</b></span></p>
    <h4>${m.length?'Na sua vila':'Nenhum mora na vila agora'}</h4>${m.length?`<div class="moram">${m.slice(0,6).map(c=>`<button data-a="vergato" data-v="${c.id}">${im2(c)}<span>${esc(c.nome)}</span></button>`).join('')}</div>`:''}`; }
  return `<div class="fotoL bloq">${im2(gatoL(cap,k),'xg')}</div><h3>???</h3>${etq}${cap==='cor'?objCor(k):cap==='vira'?`<div class="objt"><b>Objetivo</b><p>Acolha no Abrigo um vira-lata ${esc(PEL[k])}, ou espere um filhote assim nascer na sua vila.</p></div><p class="dica">Os filhotes puxam a cor da mãe ou do pai, e às vezes vêm de surpresa.</p>`:objRaca(cap,k)}`; }
function objRaca(cap,k){ const o=OBJ[k],v=valObj(k),ok=v>=o.q; let d,b='';
  if(cap==='secreto'){ d=VIS&&VIS.raca===k?'Está na fazenda agora! Procure o balão com um ponto de interrogação.':!ok?`${RACAS[k].pista} Quando o objetivo estiver cumprido, vem visitar a fazenda${o.noite?' à noite':''}.`:S.miss<5?'Falta pouco: cumpra as primeiras missões da vila para receber visitas.':`Fique na fazenda${o.noite?' à noite':''}: logo aparece uma visita com um ponto de interrogação. Toque nela!`; }
  else if(!ok) d='Quando você cumprir, este gato vem esperar por você no Abrigo, de graça. Com sorte, ele aparece lá antes disso.'; else if(esperaL()&&esperaL().raca===k){ d='Está no Abrigo, esperando por você!'; b=`<div class="lin c">${bt('livAbrigo','','Ir ao Abrigo')}</div>`; } else d=esperaL()?'Este gato vem assim que você acolher quem já está esperando no Abrigo.':'Este gato está a caminho do Abrigo. Chega já, já!';
  return `<div class="objt ${ok?'ok':''}"><b>${ok?'Objetivo cumprido!':'Objetivo'}</b><p>${o.t}</p><div class="bar"><i style="width:${v/o.q*100}%"></i></div><small>${v} de ${o.q}</small></div><p class="dica">${d}</p>${b}`; }
function objCor(k){ const r=RARAS[k],lado=l=>l.filter(p=>!RACAS[p]||RACAS[p].rar<4).slice(0,2).map(p=>{ const [c,q]=paiL(p),t=temL(c,q); return `<button class="paiL ${t?'':'bloq'}" data-a="livVai" data-v="${c}|${q}">${im2({...gatoL(c,q),pel:p})}<span>${esc(maiusc(PEL[p]))}</span></button>`; }).join('<i>ou</i>');
  return `<div class="objt"><b>Objetivo</b><p>Junte um casal com estas cores e espere a ninhada:</p><div class="casalL">${lado(r.a)}<b>com</b>${lado(r.b)}</div></div><p class="dica">Cada filhote tem ${Math.min(100,Math.round((CH_RARA+CH_MAIS*(S.tent[k]||0))*100))}% de chance. Sem sorte numa ninhada, a chance aumenta na próxima.</p>`; }

/* quem cumpre o objetivo ganha a raça: o gato espera no Abrigo até ser acolhido, um de cada vez */
let tLiv=5; function livroQuadro(dt){ if((tLiv-=dt)>0) return; tLiv=4; if(!S.criado||S.tut==='gato') return; for(const c of S.gatos) if(c.raca==='srd'&&RACAS.srd.pel.includes(c.pel)) S.livro.p[c.pel]=1; marcaL(); if(tutOn()||ABERTO||MODO||PALCO||TRE||esperaL()||Date.now()<S.livro.prox) return;
  const k=NORMAIS.find(k=>!S.album[k]&&feito(k)); if(!k) return; const c=novoGato(k); c.livro=1; S.abrigo.gatos.unshift(c); S.abrigo.gatos.length=Math.min(3,S.abrigo.gatos.length); S.livro.prox=Date.now()+120000; FX.nivel(); aviso(`Objetivo cumprido! Uma raça nova espera por você no Abrigo: ${RACAS[k].n}.`,'livro'); marcaL(); salva(); }
function marcaL(){ const b=$('nav.baixo [data-a="livro"]'); if(b) b.classList.toggle('tem',novosL()>0||!!esperaL()); }
function preparaLivro(){ if(!S.livro){ S.livro={v:{},p:{},prox:0}; for(const c of [...S.gatos,...Object.values(S.arv)]) if((c.raca||'srd')==='srd'&&RACAS.srd.pel.includes(c.pel)) S.livro.p[c.pel]=1; for(const cap in CAPS) for(const k of CAPS[cap].l()) if(temL(cap,k)) S.livro.v[idL(cap,k)]=1; } marcaL(); }

/* ==================== ferramentas ==================== */
/* gato: ação feita em um gato escolhido; ok: em quem serve; al: avisos que ela resolve; faz: ação sem gato; em: lugar onde se usa */
const FERR={
  escova:{i:'pente',n:'Escova',d:'Tira os nós, junta pelinho e deixa o gato brilhando.',gato:'escovar',st:'escovar',ok:c=>RACAS[c.raca].pelo,al:['no']},
  xampu:{i:'xampu',n:'Xampu',d:'Banho quentinho com espuma e patinho. Tira a lama e refresca.',gato:'banho',st:'banho',al:['lama','calor']},
  cortador:{i:'cortador',n:'Cortador de unhas',d:'Unhas curtinhas poupam o sofá da casa.',gato:'unhas',st:'unhas',al:['unha']},
  tesoura:{i:'tesoura',n:'Tesoura de tosa',d:'Para pelo comprido demais. O pelinho que sai vira brinquedo.',gato:'tosar',st:'tosar',ok:c=>RACAS[c.raca].pelo,al:['no']},
  coberta:{i:'k_cobertor',n:'Cobertor de estrelas',d:'Com uma musiquinha, põe qualquer gato para dormir.',gato:'ninar',st:'ninar',al:['sono']},
  laser:{i:'laser',n:'Caneta laser',d:'Arraste a luzinha pela tela e o gato corre atrás.',gato:'laser',st:'laser'},
  apito:{i:'apito',n:'Apito de treino',d:'Ensina truques: sentar, dar a patinha, rolar e muito mais.',gato:'truques',st:'treino'},
  guia:{i:'guia',n:'Guia de passeio',d:'Escolha até 3 gatos para ir com você à cidade.',gato:'leva',st:'cidade'},
  maleta:{i:'maleta',n:'Maleta de veterinária',d:'Examina, cura e vacina os gatos.',st:'curar',em:'fazenda',b:'Abrir o veterinário',faz:()=>telaVet()},
  regador:{i:'regador',n:'Regador',d:'Molha os canteiros. Cada plantação regada fica pronta mais cedo.',st:'regar',em:'fazenda',b:'Regar a plantação',faz:()=>rega()},
  enxada:{i:'enxada',n:'Enxada',d:'Prepara a terra vazia para plantar.',st:'plantar',em:'fazenda',b:'Escolher a semente',faz:()=>S.objs.some(o=>o.t==='canteiro'&&!o.cult)?telaPlantar():aviso('Todos os canteiros já estão plantados.','enxada')},
  cesta:{i:'cesta',n:'Cesta de colheita',d:'Recolhe de uma vez tudo o que já está maduro.',st:'colher',em:'fazenda',b:'Colher tudo',faz:()=>colheita()},
  vara:{i:'vara',n:'Vara de pesca',d:'Pega os peixes do laguinho. Eles voltam sozinhos.',st:'pesca',em:'fazenda',b:'Ir pescar',faz:()=>pesca()},
  martelo:{i:'martelo',n:'Martelo',d:'Constrói, muda de lugar e decora.',b:'Decorar',faz:()=>LUGAR==='cidade'?vaiCom_('fazenda',telaDecorar):telaDecorar()},
  costura:{i:'costura',n:'Kit de costura',d:'Conserta os móveis que os gatos arranharam.',em:'casa'},
  camera:{i:'camera',n:'Câmera',d:'Fotografa o que está na tela, para guardar ou mandar para alguém.',b:'Tirar foto',faz:()=>A.foto()}
};
function vaiCom_(l,f){ if(LUGAR===l){ f(); return; } vaiLugar(l); setTimeout(f,700); }
function rega(){ const l=S.objs.filter(o=>o.t==='canteiro'&&o.cult&&fase(o)<2&&o.reg!==o.ini).sort((a,b)=>Math.hypot(a.x-EU.x,a.y-EU.y)-Math.hypot(b.x-EU.x,b.y-EU.y)); if(!l.length) return aviso(S.objs.some(o=>o.cult&&fase(o)<2)?'A plantação já está regada.':'Não há nada crescendo para regar.','regador'); CAM.segue=true; irPara(l[0].x+.5,l[0].y+1,()=>trabalha('planta',1.1,()=>{ l.forEach((o,i)=>{ if(!o.cult) return; o.ini-=tPlanta(o.cult)*250; o.reg=o.ini; if(i<8) flut({x:o.x+.5,y:o.y+.6},'','regador',i*.5); }); FX.agua(); ganha({xp:Math.min(6,l.length)},{x:EU.x,y:EU.y}); conta('regar'); aviso('Tudo regado! As plantas vão ficar prontas mais cedo.','regador'); })); }
function colheita(){ const l=S.objs.filter(o=>o.t==='canteiro'&&fase(o)===2); if(!l.length) return aviso('Nada maduro ainda.','cesta'); l.sort((a,b)=>Math.hypot(a.x-EU.x,a.y-EU.y)-Math.hypot(b.x-EU.x,b.y-EU.y)); CAM.segue=true; irPara(l[0].x+.5,l[0].y+1,()=>trabalha('planta',.7,()=>l.forEach((o,i)=>setTimeout(()=>colhe(o),i*110)))); }

/* ==================== inventário ==================== */
const INVC={ ferr:'Ferramentas', comida:'Comidas', brinq:'Brinquedos', remed:'Remédios', colh:'Colheita', roupa:'Roupinhas', mov:'Móveis' }, tipoI=k=>IT[k].fome?'comida':IT[k].div?'brinq':IT[k].em==='vet'?'remed':'colh';
let INV={aba:'ferr',k:null}; const nAcc=a=>S.guard['acc:'+a]||0, usaAcc=a=>S.gatos.filter(c=>c.acc.includes(a));
function itensI(aba){ if(aba==='ferr') return Object.keys(FERR).map(k=>({k,i:FERR[k].i,n:FERR[k].n})); if(aba==='roupa') return Object.keys(ACC).filter(a=>nAcc(a)||usaAcc(a).length).map(a=>({k:a,i:'acc:'+a,n:ACC[a].n,q:nAcc(a)})); if(aba==='mov') return Object.entries(S.guard).filter(([k,n])=>n>0&&OB[k.split('|')[0]]).map(([k,q])=>({k,i:k,n:OB[k.split('|')[0]].n,q}));
  return Object.keys(IT).filter(k=>tipoI(k)===aba&&(tem(k)||(IT[k].nv||1)<=S.nv&&naEpoca(k))).map(k=>({k,i:k,n:IT[k].n,q:S.inv[k]||0})).sort((a,b)=>(b.q>0)-(a.q>0)); }
function telaInv(){ abre(()=>{ const l=itensI(INV.aba); if(!l.some(i=>i.k===INV.k)) INV.k=l.length?l[0].k:null; const vaz=Math.max(0,20-l.length);
    return {t:'Inventário',cls:'invent',abas:Object.entries(INVC),aba:INV.aba,c:`<div class="duas"><div class="bolsa">${l.map(i=>`<button class="esp1_ ${i.k===INV.k?'on':''} ${i.q===0&&INV.aba!=='roupa'?'zero':''}" data-a="invSel" data-v="${esc(i.k)}" aria-label="${esc(i.n)}">${im(i.i,'g')}${i.q===undefined?'':`<em>${i.q}</em>`}</button>`).join('')}${'<span class="esp1_"></span>'.repeat(vaz)}</div><div class="det">${INV.k?detI(INV.aba,INV.k):`<p class="c">${INV.aba==='roupa'?'Nenhuma roupinha guardada. O Pet Shop e a aba Enfeites dos gatos têm várias.':'Nenhum móvel guardado. O que você guardar ao decorar aparece aqui.'}</p>`}</div></div>`}; }); ABERTO.muda=v=>{ INV.aba=v; INV.k=null; const n=$('#painel .corpo'); if(n) n.scrollTop=0; }; }
/* gatos para escolher: quem mais precisa vem primeiro */
function quemI(l,a,k,marca){ return l.length?`<div class="quemI">${l.map(c=>[c,marca(c)]).sort((x,y)=>(y[1]?1:0)-(x[1]?1:0)).map(([c,m])=>`<button class="${m?'on':''}" data-a="${a}" data-v="${esc(k)}|${c.id}">${im2(c)}<span>${esc(c.nome)}</span></button>`).join('')}</div>`:`<p class="dica c">${LUGAR==='cidade'?'Nenhum gato veio com você à cidade.':'Nenhum gato por perto.'}</p>`; }
function detI(aba,k){ const cab=(i,n,q)=>`<div class="topoI">${im(i,'g')}<div><b>${esc(n)}</b>${q?`<small>${q}</small>`:''}</div></div>`;
  if(aba==='ferr'){ const f=FERR[k],n=cta(f.st); let c=cab(f.i,f.n,f.st&&n?`${n} uso${n>1?'s':''}`:'')+`<p>${f.d}</p>`; if(f.gato){ const l=(f.gato==='leva'?S.gatos:aqui()).filter(c=>!f.ok||f.ok(c)); c+=`<h3>${f.gato==='leva'?`Quem vai passear (${S.leva.length}/3)`:'Usar em quem?'}</h3>`+quemI(l,'invFerr',k,c=>f.gato==='leva'?S.leva.includes(c.id):alertas(c).some(a=>(f.al||[]).includes(a.k)))+(f.gato==='leva'&&S.leva.length&&LUGAR!=='cidade'?`<div class="lin c">${bt('ir','cidade','Ir à cidade')}</div>`:''); }
    else if(k==='costura'){ const l=S.casa.objs.filter(o=>o.arr); c+=l.length?`<div class="lista">${l.map(o=>`<div class="item">${im(gkey(o.t,o.cor),'g')}<div><b>${OB[o.t].n}</b></div>${bt('conserta',o.id,'Consertar '+(tem('la',2)?cus(2,'la'):cus(30)),'p')}</div>`).join('')}</div>`:'<p class="dica c">Nenhum móvel arranhado. Que gatos educados!</p>'; } else c+=`<div class="lin c">${bt('invFaz',k,f.b)}</div>`; return c; }
  if(aba==='roupa'){ const u=usaAcc(k),n=nAcc(k); return cab('acc:'+k,ACC[k].n,`${n} guardad${n===1?'a':'as'}`)+`<h3>${n?'Vestir em quem?':'Está com'}</h3>`+quemI(n?S.gatos:u,'invRoupa',k,c=>c.acc.includes(k))+`<p class="dica">Toque em quem já está usando para guardar de volta.</p>`; }
  if(aba==='mov'){ const o=OB[k.split('|')[0]],d=o.cat==='moveis'||o.dentro; return cab(k,o.n,`${S.guard[k]} guardado${S.guard[k]>1?'s':''}`)+`<p>${o.d||(o.uso?'Os gatos adoram usar.':'Deixa tudo mais bonito.')}</p><div class="lin c">${bt('invPoe',k,d?'Colocar na casa':LUGAR==='casa'&&o.cat==='gatos'?'Colocar aqui':'Colocar na fazenda')}</div>`; }
  const i=IT[k],n=S.inv[k]||0,us=Object.keys(IT).filter(q=>IT[q].r&&IT[q].r[k]&&(IT[q].nv||1)<=S.nv),on={moinho:'no Moinho',cozinha:'na Cozinha de Petiscos',atelie:'no Ateliê',vet:'na farmácia do Veterinário'}[i.em],cura=Object.values(DOENCA).filter(d=>d.cura===k).map(d=>d.n.toLowerCase());
  let c=cab(k,i.n,n?`Você tem ${n}`:'Você não tem nenhum'); c+=`<p>${i.fome?(i.para?`A preferida de quem é ${i.para}. `:'')+(i.fome>60?'Mata até fome grande.':i.fome>30?'Uma refeição completa.':'Um petisco leve.'):i.div?(i.div>=70?'Diversão das grandes!':'Para brincar bastante.'):cura.length?`Cura ${cura.join(' e ')}.`:k==='la'?'Sai quando você escova ou tosa os gatos.':k==='peixe'?'Vem do laguinho e da Peixaria.':i.t&&!i.em?`Nasce nos canteiros em ${tempo(Date.now()+tPlanta(k)*1000)}.`:''}</p>`;
  if(on) c+=`<p class="dica">Você faz ${on}${i.r?`: <span class="ings">${receita(i.r)}</span>`:'.'}</p>`; if(us.length) c+=`<h3>Serve para fazer</h3><div class="usosI">${us.map(q=>`<span>${im(q)}${IT[q].n}</span>`).join('')}</div>`;
  if(n&&(i.fome||i.div)) c+=`<h3>${i.fome?'Dar para quem?':'Brincar com quem?'}</h3>`+quemI(aqui(),'invItem',k,c=>i.fome?c.fome<50||i.para===estagio(c)&&c.fome<80:c.div<50); if(n&&cura.length&&S.gatos.some(c=>c.doente)) c+=`<div class="lin c">${bt('invFaz','maleta','Abrir o veterinário')}</div>`;
  if(n) c+=`<div class="lin c vendeI">${bt('vende',k,'Vender 1 '+cus(i.v),'cl')}${n>=5?bt('vende5',k,'Vender 5 '+cus(i.v*5),'cl'):''}</div>`; return c; }
const usaEm=(id,a,v)=>{ const c=gt(id); abaG=a==='truques'?'truques':'cuidar'; telaGato(c); if(a!=='truques') A[a](v||id); };
Object.assign(A2,{ livro:()=>telaLivro(), livSel:v=>{ LIV.k=v; LIV.vira=1; FX.toque(); redesenha(); }, livPag:v=>{ const pp=CAPS[LIV.cap].pp,l=CAPS[LIV.cap].l().slice(v*pp,v*pp+pp); if(!l.length) return; LIV.k=l.find(k=>novoL(LIV.cap,k))||l[0]; LIV.vira=1; FX.toque(); redesenha(); }, livVai:v=>{ const [c,k]=v.split('|'); LIV={cap:c,k,vira:1}; FX.toque(); redesenha(); }, livAbrigo:()=>{ fecha(); vaiCom_('fazenda',()=>{ perto(S.objs.find(o=>o.t==='abrigo')); telaAbrigo(); }); },
  invSel:v=>{ INV.k=v; FX.toque(); redesenha(); }, invFaz:v=>{ const f=FERR[v]; fecha(); f.em?vaiCom_(f.em,f.faz):f.faz(); }, invFerr:v=>{ const [k,i]=v.split('|'),f=FERR[k]; f.gato==='leva'?A.leva(i):usaEm(i,f.gato); }, invItem:v=>{ const [k,i]=v.split('|'); usaEm(i,IT[k].fome?'come':'brinca',i+'|'+k); }, invRoupa:v=>{ const [k,i]=v.split('|'); A.acc(i+'|'+k); FX.pronto(); },
  invPoe:v=>{ const o=OB[v.split('|')[0]],l=o.cat==='moveis'||o.dentro?'casa':LUGAR==='casa'&&o.cat==='gatos'?'casa':'fazenda'; fecha(); vaiCom_(l,()=>A.poe(v)); }, vende5:v=>{ if(!tem(v,5)) return; tira(v,5); S.coins+=IT[v].v*5; FX.moeda(); hud(); redesenha(); } });
HAB_XP.regar=['plantio',2];
MISSOES.push({t:'Trazer uma raça pelo Livro dos Gatos',st:'livro',q:1,alvo:'abrigo',d:'Cumpra o objetivo de um gato do livro. Ele espera por você no Abrigo.'},{t:'Regar a plantação 3 vezes',st:'regar',q:3,d:'O regador está no Inventário, em Ferramentas.'},{t:'Descubra as 30 raças',st:'racas',q:30,alvo:'abrigo',d:'Até a que caiu de uma estrela.'});
