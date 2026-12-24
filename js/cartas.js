'use strict';
/* Caixa de correio e cartas.
   Para escrever uma carta nova, acrescente um item em CARTAS:
     id: nome único, de: quem assina, t: título, x: texto (linha em branco separa parágrafos)
     quando: o que precisa acontecer. nv = nível, dia = dia da vila, gatos = quantos gatos, st = [contador, quantidade],
             data = 'AAAA-MM-DD' (a partir dessa data) ou 'MM-DD' (só naquele dia, todo ano). Carta com data chega na hora.
     p: o que vem junto. coins, amor, inv = {item:quantidade}, guard = {móvel ou 'acc:enfeite':quantidade} */
const GENTE={
  'Dona Lúcia':{estilo:'coque',pele:1,corCab:6,olhos:0,topo:'vestido',baixo:'saia',corTopo:7,corBaixo:7,sapato:8,extra:'flor'},
  'Seu Osvaldo':{estilo:'curto',pele:4,corCab:6,olhos:0,topo:'jardineira',baixo:'calca',corTopo:3,corBaixo:6,sapato:8,extra:'palha'},
  'Bia':{estilo:'trancas',pele:6,corCab:0,olhos:0,topo:'camiseta',baixo:'short',corTopo:1,corBaixo:6,sapato:0,extra:'laco'},
  'Tio Nando':{estilo:'curto',pele:2,corCab:1,olhos:2,topo:'moletom',baixo:'calca',corTopo:5,corBaixo:8,sapato:9,extra:'bone'},
  'Professora Ivone':{estilo:'chanel',pele:5,corCab:0,olhos:0,topo:'vestido',baixo:'saia',corTopo:4,corBaixo:4,sapato:9,extra:'oculos'},
  'Dr. Caio':{estilo:'curto',pele:3,corCab:1,olhos:0,topo:'jaleco',baixo:'calca',corTopo:0,corBaixo:6,sapato:0,extra:'oculos'},
  'Vó Cida':{estilo:'coque',pele:2,corCab:7,olhos:1,topo:'vestido',baixo:'saia',corTopo:5,corBaixo:5,sapato:8,extra:'nada'}
};
const CARTAS=[
  {id:'oi',de:'Dona Lúcia',t:'Boas-vindas',quando:{},x:'Que bom ter gente nova na fazenda! Os gatos passaram a semana olhando para a estrada, esperando.\n\nMandei uns sachês para o primeiro jantar deles. Qualquer coisa, moro logo depois da cerca.',p:{inv:{sache:2},coins:30}},
  {id:'osvaldo',de:'Seu Osvaldo',t:'Um tapete sobrando',quando:{nv:2},x:'Fiz um tapete a mais aqui na loja e lembrei da sua casa. Gato nenhum resiste a um tapete no sol.\n\nE a casa cresce junto com a família: lá dentro, em Decorar, dá para construir cozinha, banheiro e até varanda.',p:{guard:{'tapete|#c96f5a':1}}},
  {id:'nando',de:'Tio Nando',t:'Segredo de pescador',quando:{nv:3},x:'O laguinho enche sozinho, é só ter paciência. Eu passo por lá de tempos em tempos e sempre tem peixe novo.\n\nHoje pesquei demais, então fica com estes. Peixe fresco deixa qualquer gato de bem com a vida.',p:{inv:{peixe:3}}},
  {id:'caio',de:'Dr. Caio',t:'Conselho de veterinário',quando:{gatos:5},x:'Com cinco gatos em casa, vale manter as vacinas em dia: quem é vacinado adoece bem menos. E fique de olho em quem anda sujinho ou magrinho.\n\nSeparei um xarope e um curativo para a sua farmacinha.',p:{inv:{xarope:1,curativo:1}}},
  {id:'ivone',de:'Professora Ivone',t:'Sobre as cores raras',quando:{nv:4},x:'Andei estudando os bigodes da vila. Algumas cores só aparecem quando um certo par tem filhotes, e quem insiste acaba tendo sorte.\n\nOs casais certos estão no Livro dos Gatos, no capítulo das cores raras. Boa pesquisa!',p:{coins:60,amor:1}},
  {id:'bia',de:'Bia',t:'Para brincar',quando:{st:['brincar',8]},x:'Oi! Eu vi os seus gatos brincando quando passei com a escola. O mais rápido pulou mais alto que a cerca!\n\nFiz uma varinha com uma pena que achei no recreio. Pode dar para ele?',p:{inv:{varinha:1,bolinha:1}}},
  {id:'ninhada',de:'Vó Cida',t:'Soube dos filhotes',quando:{st:['nascer',1]},x:'Filhote em casa é a melhor notícia que tem! Nos primeiros dias eles só querem colo, sono e comida de filhote na hora certa.\n\nTricotei um cachecol. Se ficar grande agora, não faz mal: eles crescem rápido.',p:{guard:{'acc:cachecol':1},inv:{racao_f:2}}},
  {id:'semana',de:'Dona Lúcia',t:'Uma semana de vila',quando:{dia:8},x:'Já faz uma semana que a luz da sua janela acende toda noite. A rua ficou mais bonita assim.\n\nGuardei umas moedinhas para você comprar alguma coisa bem inútil e bem bonita para a fazenda.',p:{coins:80}},
  {id:'escola',de:'Escola do Bairro',t:'Desenhos da turma',quando:{nv:6},x:'A turma desenhou os seus gatos na aula de hoje. Saiu um gato azul, um gato com asas e um que parece um pão.\n\nEstá todo mundo mandando um abraço. Um abraço de vinte e três crianças é bem apertado!',p:{amor:5}},
  {id:'segredo',de:'Alguém de quatro patas',t:'Sem remetente',quando:{st:['secreto',1]},x:'Miau. Miau miau, miau.\n\nMiau!',p:{inv:{peixe:2},amor:2}},
  {id:'nando2',de:'Tio Nando',t:'O tamanho do peixe',quando:{st:['pesca',12]},x:'Me contaram que você já pesca melhor do que eu. Mentira deles, claro. Mas, por via das dúvidas, vou treinar.\n\nQuando a noite cai, tem um par de olhos amarelos que fica olhando a gente pescar. Já reparou?',p:{inv:{peixe:2},coins:40}},
  {id:'mes',de:'Vó Cida',t:'Um mês inteiro',quando:{dia:31},x:'Um mês! Parece que foi ontem que essa casa estava vazia, com as janelas fechadas.\n\nAgora tem barulho de patinha no corredor. Casa boa é assim, com barulho de patinha.',p:{coins:120,amor:3}},
  {id:'todos',de:'Toda a vizinhança',t:'De todos nós',quando:{nv:10},x:'Fizemos uma votação na praça e deu empate entre todos os seus gatos. Então o prêmio vai para quem cuida deles.\n\nA vila nunca esteve tão viva. Assinado: Lúcia, Osvaldo, Bia, Nando, Ivone, Caio e Cida.',p:{coins:300,amor:10}}
];
/* cartas ditadas pelos gatos, com 5 e com 10 corações de amizade */
const DITADO={
  dorminhoco:['Hoje eu dormi em cima da sua blusa. Ela tem o seu cheiro e é melhor do que qualquer caminha.','Sonhei que a gente dormia a tarde toda no sol. Quando acordei, era verdade.'],
  brincalhao:['Escondi a bolinha embaixo do sofá para a gente procurar amanhã. Finge que não sabe, tá?','Eu corro atrás de tudo que se mexe, mas é para você que eu sempre volto correndo.'],
  guloso:['Gosto de você até quando o pote está vazio. Quando está cheio, gosto um pouquinho mais.','Se eu tivesse um último sachê no mundo, eu dividia com você. Bom, uma lambidinha.'],
  manhoso:['Quando você faz cafuné, eu esqueço até de miar. Dá para fazer mais? E mais um pouco?','O seu colo é o meu lugar preferido. Já marquei com a patinha para ninguém pegar.'],
  curioso:['Andei a vila inteira, de ponta a ponta, e contei tudo. O lugar mais interessante é onde você está.','Já olhei dentro de todas as caixas da vila. O melhor segredo que encontrei foi a sua risada.'],
  limpinho:['Tomei um banho caprichado só para sentar no seu colo sem deixar pelo. Deixei um pouquinho, de lembrança.','Lambi a sua mão hoje. Não estava suja, não. É que eu cuido de quem é meu.']
};
const FECHO=['Com um ronrom,','Para sempre,'];

/* ==================== entrega ==================== */
const naoLidas=()=>S.cartas?S.cartas.rec.filter(c=>!c.l):[], diaHoje=()=>{ const d=new Date(),z=n=>String(n).padStart(2,'0'); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`; };
const naData=q=>q.length===5?diaHoje().slice(5)===q:diaHoje()>=q;
function podeCarta(c){ const q=c.quando||{}; return (!q.data||naData(q.data))&&(!q.nv||S.nv>=q.nv)&&(!q.dia||S.dia>=q.dia)&&(!q.gatos||S.gatos.length>=q.gatos)&&(!q.st||(S.st[q.st[0]]||0)>=q.st[1]); }
/* carta que se repete todo ano guarda o ano no registro */
const chaveCarta=c=>c.quando&&c.quando.data&&c.quando.data.length===5?c.id+'@'+diaHoje().slice(0,4):c.id;
function chegaCarta(){ const R=S.cartas.rec,ja=new Set(R.map(c=>c.k)),nova=c=>podeCarta(c)&&!ja.has(chaveCarta(c)); let c=CARTAS.find(c=>c.quando&&c.quando.data&&nova(c)); if(!c){ if(naoLidas().length||Date.now()<S.cartas.prox) return; c=CARTAS.find(nova); } let r;
  if(c) r={k:chaveCarta(c),id:c.id,l:0}; else for(const g of S.gatos){ const h=coracoes(g),e=h>=10&&!ja.has('g10:'+g.id)?1:h>=5&&!ja.has('g5:'+g.id)?0:-1; if(e>=0){ r={k:(e?'g10:':'g5:')+g.id,g:g.id,n:g.nome,pe:g.pers,e,l:0}; if(e) ja.add('g5:'+g.id); break; } }
  if(!r) return; r.d=S.dia; R.unshift(r); FX.pronto(); aviso(`Chegou carta de ${carta(r).de}! Está na caixa de correio.`,'carta'); salva(); }
function carta(r){ if(r.g!==undefined){ const c=S.gatos.find(c=>c.id===r.g),n=c?c.nome:r.n; return {de:n,t:r.e?'Minha pessoa preferida':'Um bilhete de patinha',x:DITADO[r.pe][r.e],p:{inv:{la:r.e?4:2}},gato:c,fecho:FECHO[r.e]}; } return CARTAS.find(c=>c.id===r.id)||{de:'Alguém',t:'Carta',x:'',p:{}}; }
let tCar=6; function correioQuadro(dt){ if((tCar-=dt)>0) return; tCar=4; if(S.criado&&S.tut!=='gato'&&!(tutOn()&&S.tut<6)&&!PALCO&&!TRE) chegaCarta(); }

/* ==================== telas ==================== */
const ROSTOS={}; function rosto(n){ if(ROSTOS[n]) return ROSTOS[n]; const l=GENTE[n]; if(!l) return ico(n==='Escola do Bairro'?'maoz':n==='Toda a vizinhança'?'casa':'apalpar'); const a=img(ROUPA(l)),b=img('h_'+l.estilo); if(!a||!b||!folhaPessoa(l)){ pendF=true; return ico('carta'); } const c=tela2(170,170),g=c.getContext('2d'),e=1.5,[x,y]=MP.cab[12]; g.imageSmoothingQuality='high'; desenhaPessoa(g,l,12,85-e*(x-MP.w/2),32-e*(y-MP.pes[12]),e*T/.98); return ROSTOS[n]=c.toDataURL(); }
const fotoDe=c=>`<img class="ret" src="${c.gato?fotoGato(c.gato):rosto(c.de)}" alt="">`;
const brindes=p=>[...(p.coins?[['moeda',p.coins+' moedas']]:[]),...(p.amor?[['amor',p.amor+(p.amor>1?' corações':' coração')]]:[]),...Object.entries(p.inv||{}).map(([k,n])=>[k,(n>1?n+' × ':'')+IT[k].n]),...Object.entries(p.guard||{}).map(([k,n])=>[k,(n>1?n+' × ':'')+(k.startsWith('acc:')?ACC[k.slice(4)].n:OB[k.split('|')[0]].n)])];
function vaiCorreio(o){ FX.toque(); perto(o); telaCorreio(); }
function telaCorreio(){ abre(()=>{ const R=S.cartas.rec,o=S.objs.find(o=>o.t==='correio'); return {t:'Caixa de correio',c:`${R.length?`<div class="lista cartas">${R.map((r,i)=>{ const c=carta(r); return `<div class="item ${r.l?'':'nova'}">${im(r.l?'cartaA':'carta','g')}<div><b>${esc(c.t)}</b><small>De ${esc(c.de)}, dia ${r.d} da vila</small></div>${bt('carta',i,r.l?'Reler':'Abrir',r.l?'cl':'')}</div>`; }).join('')}</div>`:'<p class="c">Nenhuma carta por enquanto. Quando chegar, a bandeirinha vermelha sobe.</p>'}${o?`<div class="lin c">${bt('moveobj',o.id,'Mudar a caixa de lugar','cl')}</div>`:''}`}; }); }
function telaCarta(i){ const r=S.cartas.rec[i]; if(!r) return; const c=carta(r),p=c.p||{},b=brindes(p),novo=!r.l; if(novo){ r.l=1; S.cartas.prox=Date.now()+150000; for(const k in p.inv||{}) poe(k,p.inv[k]); for(const k in p.guard||{}) S.guard[k]=(S.guard[k]||0)+p.guard[k]; FX.pronto(); if(c.gato) miau(c.gato); }
  abre(()=>({t:c.t,c:`<div class="papel"><div class="quem">${fotoDe(c)}<b>${esc(c.de)}</b></div><div class="txt"><p>${S.eu.look.nome&&r.id!=='segredo'?esc(S.eu.look.nome)+',':r.id==='segredo'?'':'Olá!'}</p>${c.x.split('\n\n').map(t=>`<p>${esc(t)}</p>`).join('')}<p class="ass">${c.fecho?esc(c.fecho)+'<br>':''}${r.id==='segredo'?im('apalpar'):esc(c.de)}</p></div></div>${b.length?`<h3 class="c">Veio junto</h3><div class="mini brin">${b.map(([k,n])=>`<div class="ac">${im(k,'g')}<span>${esc(n)}</span></div>`).join('')}</div>${p.guard?`<p class="dica c">${Object.keys(p.guard).some(k=>k.startsWith('acc:'))?'Para vestir um gato, abra o painel dele na aba Enfeites.':'O móvel está nos Guardados: entre na casa e toque em Decorar.'}</p>`:''}`:''}<div class="lin c">${bt('correio','','Ver todas as cartas','cl')}${bt('fecha','','Guardar')}</div>`}));
  if(novo){ ganha({coins:p.coins||0,amor:p.amor||0,xp:5}); conta('carta'); salva(); } }
Object.assign(A2,{ carta:v=>{ FX.toque(); telaCarta(+v); }, correio:()=>telaCorreio() });
Object.assign(OB,{correio:{n:'Caixa de correio',w:1,unico:1,d:'A bandeirinha sobe quando chega carta.'}});
MISSOES.push({t:'Ler 5 cartas',st:'carta',q:5,alvo:'correio',d:'Quando a bandeirinha da caixa de correio subir, tem carta nova.'});
for(const n of NPC) if(GENTE[n.n]) n.look=GENTE[n.n];

/* a caixa entra na vila perto da casa, no primeiro lugar livre */
function preparaCorreio(){ S.cartas=S.cartas||{rec:[],prox:0}; S.cartas.rec=S.cartas.rec.filter(r=>r.g!==undefined||CARTAS.some(c=>c.id===r.id)); if(S.objs.some(o=>o.t==='correio')) return; const c=S.objs.find(o=>o.t==='casa')||{x:15,y:4},x0=c.x+5,y0=c.y+3,L0=LUGAR; LUGAR='fazenda'; const ruim=(x,y)=>y===Math.floor(S.eu.y)&&x===Math.floor(S.eu.x)||x>=c.x+1&&x<=c.x+3&&y>=c.y+3&&y<=c.y+4; acha:for(let R=0;R<30;R++) for(let j=0;j<=R;j++) for(const s of [1,-1]) for(let i=0;i<=R;i++) for(const q of [1,-1]){ if(Math.max(i,j)!==R) continue; const x=x0+i*q,y=y0+j*s; if(ruim(x,y)||!cabe('correio',x,y)) continue; S.objs.push({id:novoId(),t:'correio',x,y,r:0}); break acha; } LUGAR=L0; }
