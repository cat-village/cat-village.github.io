'use strict';
/* A casa por dentro: cômodos, paredes, janelas, vista lá fora e os móveis novos.
   Cada cômodo tem 10 x 8 quadrados. A lista fica em COMODO; cada vila guarda em S.casa.com a ordem em que foram construídos. */
Object.assign(M.O,ARTE.O4);

/* n: nome, p: preço, i: ícone, d: descrição, piso/par: como vem, vem: móveis que já chegam no lugar, livre: parede de vidro ou aberta, sem papel de parede */
const COMODO={
  sala:{n:'Sala',p:0,i:'sofa|#5a97a8',piso:0,par:0},
  quarto:{n:'Quarto',p:400,i:'cama|#7d74b0',piso:0,par:0,d:'Um cantinho para dormir junto.'},
  brincar:{n:'Sala de brincar',p:900,i:'torre|#7ea66a',piso:0,par:4,d:'Espaço livre para correr e escalar.'},
  banheiro:{n:'Banheiro',p:600,i:'banheira',piso:6,par:6,d:'Azulejo e janela redonda. Já vem com banheira e pia.',vem:[['pia',1,0],['banheira',5,0]]},
  cozinha:{n:'Cozinha',p:700,i:'fogao',piso:2,par:0,d:'Panelas na parede. Já vem com fogão e mesa.',vem:[['fogao',2,0],['mesa',4,4,'#c96f5a']]},
  jardim:{n:'Jardim de inverno',p:1200,i:'monstera',piso:5,par:0,livre:1,d:'Parede de vidro cheia de verde. Já vem com duas plantas.',vem:[['monstera',1,0],['estanteP',7,0]]},
  varanda:{n:'Varanda',p:1500,i:'balanco',piso:7,par:0,livre:1,d:'Aberta para a paisagem, com luzinhas à noite. Já vem com balanço.',vem:[['balanco',7,1],['mesaJ',2,3]]}
};
Object.assign(OB,{
  pia:{n:'Pia com espelho',w:1,p:90,nv:1,cat:'moveis',d:'Todo gato acha que é cama.',uso:{t:'div',g:15,pose:'senta',y:.94}},
  privada:{n:'Vaso sanitário',w:1,p:80,nv:1,cat:'moveis',d:'Tampa fechada, por favor.',uso:{t:'div',g:12,pose:'senta',y:.6,dx:.16}},
  banheira:{n:'Banheira',w:2,h:1,s:'k_banheira',p:180,nv:2,cat:'moveis',d:'Vazia, é o melhor esconderijo da casa.',uso:{t:'div',g:25,pose:'senta',y:.3,corta:.3}},
  toalheiro:{n:'Armário de toalhas',w:1,p:95,nv:1,cat:'moveis',d:'Toalhas quentinhas e enroladas.'},
  fogao:{n:'Fogão com chaleira',w:1,p:190,nv:2,cat:'moveis',d:'Cheirinho de chá a tarde toda.'},
  mesaJ:{n:'Mesinha de ferro',w:1,p:85,nv:1,cat:'moveis',d:'Com um vaso de flores no meio.'},
  balanco:{n:'Balanço de vime',w:1,p:240,nv:3,cat:'moveis',d:'Balança bem devagar com quem subir.',uso:{t:'car',g:35,pose:'dorme',y:.62,dx:.1}},
  monstera:{n:'Costela-de-adão',w:1,p:70,nv:2,cat:'moveis',d:'Folhas grandes que gostam de luz.'},
  estanteP:{n:'Estante de plantas',w:1,p:130,nv:2,cat:'moveis',d:'Nove vasinhos em três andares.'}
});
PISOS.push({n:'Azulejo',t:'azulejo',p:90},{n:'Deque',t:'deque',p:100});
PAREDES.push({n:'Azulejo azul',c:'#e7f2f3',d:'#a9d0d8',t:'azulejo',p:90},{n:'Azulejo rosa',c:'#fbeef0',d:'#edbcc8',t:'azulejo',p:90},{n:'Folhagem',c:'#e4efdd',d:'#9cc194',t:'folhas',p:110});

/* pisos desenhados aqui: azulejo com florzinha e deque de madeira */
{ const px=(n,f)=>{ const c=tela2(256,256),g=c.getContext('2d'); f(g,(k,x,y,w,h)=>{ g.fillStyle=k; g.fillRect(x,y,w,h); }); ARTE['t_'+n]=c.toDataURL(); };
  px('azulejo',(g,r)=>{ for(let y=0;y<4;y++) for(let x=0;x<4;x++){ const X=x*64,Y=y*64,a=acaso(x,y,3); r('#b9c9cc',X,Y,64,64); r(a<.5?'#f3f5f1':'#eceff0',X+2,Y+2,60,60); r('rgba(255,255,255,.8)',X+2,Y+2,60,4); r('rgba(120,150,160,.22)',X+2,Y+58,60,4); if((x+y)%2){ for(const [i,j] of [[28,18],[28,38],[18,28],[38,28]]) r('#7fb3c4',X+i,Y+j,8,8); r('#e8b64c',X+28,Y+28,8,8); } } });
  px('deque',(g,r)=>{ for(let y=0;y<8;y++){ const Y=y*32,b=['#c39a6b','#b98f61','#cba476','#bd9466'][Math.floor(acaso(y,2,5)*4)]; r('#7d5a3a',0,Y,256,32); r(b,0,Y+2,256,28); r('rgba(255,235,200,.35)',0,Y+2,256,4); r('rgba(80,50,30,.2)',0,Y+26,256,4); for(let i=0;i<9;i++) r('rgba(90,58,34,.22)',Math.floor(acaso(i,y,7)*220),Y+8+Math.floor(acaso(y,i,4)*4)*4,20+acaso(i,y,2)*36,3); const j=Math.floor(acaso(y,9)*3)*64+32; r('#7d5a3a',j,Y,4,32); r('#5e4128',j-8,Y+12,4,4); r('#5e4128',j+10,Y+12,4,4); } }); }

/* ==================== o que se vê pelas janelas ==================== */
const mescla=(a,b,k)=>{ const A=hex(a),B=hex(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join()})`; };
const PAISAGEM={ morro:['#a4d08c','#93c777','#d6b06a','#dbe6f1'], longe:['#7fb877','#6caa5f','#c98a45','#bccde0'], copa:[['#6fae5d','#f1a9c5','#7dba68'],['#5c9f4c','#6bae58','#4f9145'],['#cf7a30','#dea03f','#b9602a'],['#e9f1f9','#d3e0ee','#f7fbff']], grama:['#93cc72','#84c161','#cbaa5c','#f1f6fb'], tufo:['#f7a3c0','#f7d04e','#b5562c','#ffffff'] };
function vista(g,x,y,w,h,no,s=0){ const e=estN(),cor=c=>no?mescla(c,'#141c46',.7):c,r=(c,a,b,l,t)=>{ g.fillStyle=c; g.fillRect(Math.round(a),Math.round(b),Math.ceil(l),Math.ceil(t)); }; g.save(); g.beginPath(); g.rect(x,y,w,h); g.clip();
  (no?['#111741','#1b2458','#2a3673','#3d4a8c']:['#8ccdea','#a6daee','#c3e7f1','#e0f3f1']).forEach((c,i)=>r(c,x,y+h*.17*i,w,h));
  if(no){ for(let i=0;i<w*h/900;i++) r(i%5?'rgba(255,250,220,.75)':'#fffbe0',x+Math.floor(acaso(i,3,s)*w/4)*4,y+Math.floor(acaso(i,8,s)*h*.55/4)*4,i%5?3:5,i%5?3:5); const a=x+w*.78,b=y+h*.2; for(let i=-6;i<=6;i++){ const m=Math.floor(Math.sqrt(38-i*i)); r('#fdf3cf',a-m*4,b+i*4,m*8,4); } r('#ecdcae',a-12,b-8,8,8); r('#ecdcae',a+4,b+8,12,8); }
  else for(let i=0;i<Math.max(1,w/260);i++){ const a=x+(acaso(i,s,5)*.8+i)*260-30,b=y+h*(.1+acaso(s,i,2)*.2); r('#f6fdfd',a,b+12,96,14); r('#f6fdfd',a+16,b+2,56,12); r('#ffffff',a+28,b-6,28,10); r('#cfe9ef',a,b+22,96,4); }
  for(let i=0;i<w;i+=4){ const a=x+i+s*37,q=h*(.4+Math.sin(a*.008)*.07+Math.sin(a*.021)*.025); r(cor(PAISAGEM.morro[e]),x+i,y+h-q,4,q); const z=h*(.29+Math.sin(a*.013+2)*.05); r(cor(PAISAGEM.longe[e]),x+i,y+h-z,4,z); }
  const bola=(a,b,R,c)=>{ for(let j=-R;j<=R;j+=4){ const m=Math.floor(Math.sqrt(R*R-j*j)/4)*4; r(cor(c),a-m,b+j,m*2,4); } }; for(let i=0;i<w/54+1;i++){ const c=PAISAGEM.copa[e][Math.floor(acaso(i,s,9)*3)],a=x+i*54+acaso(i,s)*24-10,R=20+Math.floor(acaso(s,i,3)*4)*4,b=y+h-h*.2-R*.5; r(cor('#7a5233'),a-4,b,8,R+18); bola(a,b,R,c); bola(a-R*.3,b-R*.35,Math.floor(R*.4/4)*4,mescla2(c)); }
  r(cor(PAISAGEM.grama[e]),x,y+h*.84,w,h*.16); for(let i=0;i<w/18;i++) r(cor(i%3?PAISAGEM.longe[e]:PAISAGEM.tufo[e]),x+acaso(i,s,4)*w,y+h*(.86+acaso(s,i,6)*.12),i%3?4:6,6); g.restore(); }
const mescla2=c=>{ const [r,g,b]=hex(c).map(v=>Math.min(255,v+22)); return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''); };

/* ==================== paredes ==================== */
const HP=ALT*96; // altura da parede em pixels da imagem do cômodo
function papel(g,P,W){ const H=HP,r=(c,a,b,l,t)=>{ g.fillStyle=c; g.fillRect(a,b,l,t); }; r(P.c,0,0,W,H);
  if(P.t==='listras') for(let x=0;x<W;x+=48) r(P.d,x,0,24,H);
  if(P.t==='patas') for(let y=0;y<5;y++) for(let x=0;x<16;x++){ const a=x*64+(y%2)*32+14,b=y*46+16; r(P.d,a,b+8,14,10); r(P.d,a-5,b+2,5,6); r(P.d,a+2,b-3,5,6); r(P.d,a+8,b-3,5,6); r(P.d,a+15,b+2,5,6); }
  if(P.t==='liso') for(let y=0;y<9;y++) for(let x=0;x<24;x++) r(P.d,x*42+(y%2)*21+6,y*28+8,4,4);
  if(P.t==='lambri'){ const y=H*.52; r(P.d,0,y,W,H-y); for(let x=0;x<W;x+=32) r('rgba(70,50,80,.14)',x,y,4,H-y); r('#fff',0,y,W,8); r('rgba(70,50,80,.2)',0,y+8,W,4); }
  if(P.t==='azulejo') azulejos(g,P,0,0,W,H);
  if(P.t==='folhas') for(let y=0;y<6;y++) for(let x=0;x<14;x++){ const a=x*76+(y%2)*38,b=y*44+12; r(P.d,a+10,b,4,30); for(const [i,j] of [[0,4],[14,10],[0,16],[14,22]]){ r(P.d,a+i,b+j,10,4); r(P.d,a+i+(i?4:-4),b+j-4,10,4); } } }
function azulejos(g,P,x0,y0,w,h){ for(let y=0;y*40<h;y++) for(let x=-1;x*40<w;x++){ const X=x0+x*40+(y%2?20:0),Y=y0+y*40,l=Math.max(x0,X),q=Math.min(x0+w,X+40)-l,t=Math.min(40,y0+h-Y); if(q<=0) continue; g.fillStyle=P.d; g.fillRect(l,Y,q,t); g.fillStyle=acaso(x,y,2)<.24?mescla(P.c,P.d,.28):P.c; g.fillRect(l+(l===X?2:0),Y+2,q-4,t-4); g.fillStyle='rgba(255,255,255,.75)'; g.fillRect(l+4,Y+4,Math.max(0,q-10),3); } }
/* janela de madeira com cortina; a da cozinha tem cortininha xadrez embaixo */
function janela(g,jx,jy,no,cz){ const r=(c,a,b,l,t)=>{ g.fillStyle=c; g.fillRect(a,b,l,t); }; r('#6d4428',jx,jy,180,120); r('#9a6a45',jx+4,jy+4,172,112); vista(g,jx+14,jy+14,152,92,no,jx); r('#9a6a45',jx+86,jy+14,8,92); if(!no){ g.fillStyle='rgba(255,255,255,.55)'; for(let i=0;i<5;i++){ g.fillRect(jx+22+i*6,jy+44-i*6,12,6); g.fillRect(jx+106+i*6,jy+50-i*6,12,6); } }
  if(cz){ for(let x=0;x<152;x+=12) for(let y=0;y<36;y+=12) r((x+y)/12%2?'#e8839b':'#fdeef0',jx+14+x,jy+70+y,12,12); r('#6d4428',jx+8,jy+66,164,5); r('#7a4f33',jx-10,jy+118,200,10); r('#b07d53',jx-10,jy+118,200,4); }
  else { for(const s of [0,1]){ r('#e8839b',s?jx+158:jx-12,jy-8,34,124); r('#f4a9ba',s?jx+164:jx-6,jy-8,8,124); r('#c9657e',s?jx+184:jx+14,jy-8,4,124); } r('#6d4428',jx-20,jy-14,220,9); } }
/* pinta a parede de um cômodo; no = 1 desenha a versão da noite */
function parede(g,q,n,no){ const k=q.k,W=COM*96,H=HP,P=PAREDES[q.par]||PAREDES[0],r=(c,a,b,l,t)=>{ g.fillStyle=c; g.fillRect(a,b,l,t); }, forro=()=>{ r('#7a4f33',0,0,W,16); r('#9a6a45',0,0,W,6); }, rodape=()=>{ r('#8a5c3b',0,H-18,W,18); r('#b07d53',0,H-18,W,6); };
  let luz={x:W/2,y:H*.4,r:3.4,a:.3};
  if(k==='jardim'){ vista(g,0,0,W,H,no,11); const B='#f4f1ea',S2='#c9c3b6',vao=W/6; for(let i=0;i<6;i++){ g.fillStyle=no?'rgba(190,210,255,.05)':'rgba(255,255,255,.16)'; g.fillRect(i*vao+20,20,34,H-60); g.fillRect(i*vao+64,20,10,H-60); } r(S2,0,78,W,8); r(B,0,76,W,6); for(let i=0;i<=6;i++){ const a=Math.min(W-12,Math.max(0,i*vao-6)); r(S2,a,0,12,H); r(B,a,0,8,H); } for(let i=0;i<6;i++) for(let j=0;j<4;j++){ r(B,i*vao+6+j*5,16+j*10,6,10); r(B,(i+1)*vao-12-j*5,16+j*10,6,10); } r(S2,0,0,W,20); r(B,0,0,W,14); r(S2,0,H-46,W,46); r(B,0,H-46,W,38); for(let i=0;i<12;i++) r(S2,i*80+10,H-38,60,3); vasoPendente(g,W*.25,20,no,0); vasoPendente(g,W*.585,20,no,1); luz={x:W/2,y:H*.5,r:5.6,a:.42}; }
  else if(k==='varanda'){ vista(g,0,0,W,H,no,23); const B='#fbf6ea',S2='#cdbfa6'; for(let x=14;x<W;x+=30){ r(S2,x,H-84,10,76); r(B,x,H-84,7,76); } r(S2,0,H-94,W,14); r(B,0,H-96,W,10); r(S2,0,H-22,W,12); r(B,0,H-24,W,8); for(const x of [0,W/2-9,W-18]){ r(S2,x,0,18,H); r(B,x,0,13,H); } r('#6d4428',0,0,W,18); r('#9a6a45',0,0,W,7); for(let x=0;x<W;x+=24) r('#5a3820',x,12,12,10);
    /* varal de luzinhas */ for(let v=0;v<2;v++) for(let i=0;i<=22;i++){ const t=i/22,a=v*W/2+18+t*(W/2-36),b=24+Math.sin(t*Math.PI)*30; r('#4a3a34',a,b,20,3); if(i%3===1){ if(no){ for(const [R,al] of [[18,.13],[11,.28]]){ g.fillStyle=`rgba(255,214,120,${al})`; g.beginPath(); g.arc(a+4,b+9,R,0,7); g.fill(); } } r(no?'#ffe9a0':'#f6e3b0',a,b+3,8,11); r('#4a3a34',a+1,b+1,6,4); } } luz={x:W/2,y:H*.5,r:6,a:.45,n:1}; }
  else { papel(g,P,W); if(k==='cozinha'){ const A=PAREDES[6],y=H*.56; if(P.t!=='azulejo') azulejos(g,{c:'#f7f4ec',d:'#d9cdb8'},0,y,W,H-y); r('#8a5c3b',0,y-7,W,7); r('#b07d53',0,y-7,W,3);
        /* panelas de cobre no varão e prateleira com potes */ r('#5e4128',70,52,190,6); for(const [i,R] of [[0,18],[1,14],[2,20],[3,13]]){ const a=94+i*46; r('#5e4128',a-2,56,4,14); for(let j=-R;j<=R;j+=4){ const m=Math.floor(Math.sqrt(R*R-j*j)/2)*2; r('#b9673a',a-m,84+j,m*2,4); r('#dd9159',a-m,84+j,Math.max(2,m*.6),4); } r('#8a4826',a-2,84-R-10,4,12); }
        r('#7a4f33',700,88,196,10); r('#b07d53',700,88,196,4); r('#7a4f33',716,98,8,14); r('#7a4f33',872,98,8,14); [['#e8b64c','#fff3cf'],['#c9566a','#fde3ea'],['#7ea66a','#e4efdd'],['#5a97a8','#e2f1f4'],['#a9764a','#f3e4c8']].forEach(([a,b],i)=>{ const x=712+i*36,h=i%2?34:28; r('#6b5a4a',x,88-h-6,26,6); r(b,x,88-h,26,h); r(a,x+2,88-h*.62,22,h*.62); r('rgba(255,255,255,.6)',x+4,88-h+3,4,h-8); }); }
    forro(); rodape(); if(k==='banheiro'){ const X=W/2,Y=H*.42,R=60; g.save(); g.fillStyle='#6d4428'; g.beginPath(); g.arc(X,Y,R+12,0,7); g.fill(); g.fillStyle='#b07d53'; g.beginPath(); g.arc(X,Y,R+7,0,7); g.fill(); g.beginPath(); g.arc(X,Y,R,0,7); g.clip(); vista(g,X-R,Y-R,R*2,R*2,no,5); g.restore(); r('#9a6a45',X-4,Y-R,8,R*2); r('#9a6a45',X-R,Y-4,R*2,8); luz.y=Y;
        /* toalhas penduradas */ r('#8d8a92',720,70,170,6); r('#c9c6cc',720,70,170,2); for(const [x,c,d] of [[738,'#f1a3b6','#fbd3dc'],[816,'#f6efe2','#d8c9ae']]){ r(c,x,66,56,92); r(d,x,130,56,8); r(d,x,144,56,4); r('rgba(80,50,60,.14)',x+48,66,8,92); } }
    else { const jx=k==='cozinha'||n?W/2-90:W*.7-90,jy=H*.16; janela(g,jx,jy,no,k==='cozinha'); luz.x=jx+90; luz.y=jy+60; } }
  r('rgba(50,25,20,.28)',0,H-1,W,1); if(n){ r('#5a3820',0,0,10,H); r('#8a5c3b',0,0,6,H); } return luz; }
function vasoPendente(g,x,y,no,s){ const r=(c,a,b,l,t)=>{ g.fillStyle=no?mescla(c,'#141c46',.35):c; g.fillRect(a,b,l,t); }; r('#6b5a4a',x-1,y-6,3,44); r('#b9673a',x-20,y+36,40,8); r('#cf7f4b',x-16,y+44,32,18); r('#a5562c',x+8,y+44,8,18); for(let i=0;i<7;i++){ const a=x-26+i*8,h=16+Math.floor(acaso(i,s,3)*6)*8; for(let j=0;j<h;j+=8){ r(j%16?'#5c9f4c':'#7dba68',a+(j%16?4:0),y+30+j,8,6); } r(i%2?'#f1a9c5':'#7dba68',a,y+26,8,8); } }

/* monta a imagem de cada cômodo; só refaz o que mudou */
let CASAC=[]; const CASAJ=[], COMG={};
function pintaComodo(q,n,soDia){ const u=96,c=tela2(COM*u,(L.casa.ny+ALT)*u),g=c.getContext('2d'),H=HP,W=c.width,F=img('t_'+(PISOS[q.piso]||PISOS[0]).t)||img('t_'+PISOS[0].t),pt=g.createPattern(F,'repeat'),e=u*2.6/F.width; pt.setTransform(new DOMMatrix([e,0,0,e,0,H])); g.fillStyle=pt; g.fillRect(0,H,W,c.height-H); const j=parede(g,q,n,0); g.fillStyle='rgba(50,25,20,.28)'; g.fillRect(0,H,W,10); g.fillStyle='rgba(50,25,20,.12)'; g.fillRect(0,H+10,W,12); if(n){ g.fillStyle='rgba(50,25,20,.16)'; g.fillRect(0,H,6,c.height); } if(soDia) return {c,j}; const f=tela2(W,H); parede(f.getContext('2d'),q,n,1); return {c,f,j}; }
function montaCasa(){ const usa=new Set(); CASAC=S.casa.com.map((q,n)=>{ const k=[q.k,q.piso,q.par,n?1:0,estN()].join(); usa.add(k); const r=COMG[k]||(COMG[k]=pintaComodo(q,n)); CASAJ[n]={x:n*COM+r.j.x/96,y:-ALT+r.j.y/96,r:r.j.r,a:r.j.a,n:r.j.n}; return r; }); for(const k in COMG) if(!usa.has(k)) delete COMG[k]; }
const PLANTAS={}; function plantaCom(k){ const q=k+estN(); if(PLANTAS[q]) return PLANTAS[q]; const r=pintaComodo({k,piso:COMODO[k].piso,par:COMODO[k].par},1,1),c=tela2(300,200),g=c.getContext('2d'); g.imageSmoothingQuality='high'; g.drawImage(r.c,0,0,960,640,0,0,300,200); for(const [t,x,y,cor] of COMODO[k].vem||[]){ const i=sprite(OB[t].s||t,cor||OB[t].cor); if(i){ const e=30/T*1.04; g.drawImage(i,(x+OB[t].w/2)*30-i.width*e/2,(y+1+ALT)*31.25-i.height*e,i.width*e,i.height*e); } } return PLANTAS[q]=c.toDataURL('image/jpeg',.86); }

/* ==================== andar pelos cômodos e construir ==================== */
let comA=-1, comE=0; // cômodo escolhido no painel e cômodo onde se entra
const comAqui=()=>lim(Math.floor(CAM.ax/COM),0,S.casa.com.length-1);
function vaiCom(i){ const x=i*COM+4.5,y=4.5; if(Math.abs(EU.x-x)>11){ const s=EU.x<x?-1:1; acha:for(let k=4;k>=0;k--) for(const j of [4,5,3,6,7]) if(livre(Math.floor(x)+s*k,j)){ EU.x=Math.floor(x)+s*k+.5; EU.y=j+.5; break acha; } } CAM.segue=true; irPara(x,y); }
function corpoComodos(){ const C=S.casa.com; if(!C[comA]) comA=comAqui(); const m=C[comA],i=comA,Q=COMODO[m.k],falta=Object.keys(COMODO).filter(k=>!C.some(c=>c.k===k)), am=(a,p,j,on,st)=>`<button data-a="${a}" data-v="${i}|${j}" class="amo ${on?'on':''}" style="background:${st}"><span>${p.n}${on||!p.p?'':' '+p.p}</span></button>`;
  const fp=p=>p.t==='listras'?`repeating-linear-gradient(90deg,${p.c} 0 9px,${p.d} 0 18px)`:p.t==='azulejo'?`repeating-linear-gradient(90deg,${p.d} 0 2px,transparent 0 18px),repeating-linear-gradient(0deg,${p.d} 0 2px,${p.c} 0 18px)`:p.t==='lambri'?`linear-gradient(${p.c} 45%,#fff 45% 50%,${p.d} 50%)`:p.t==='liso'?p.c:`radial-gradient(circle at 30% 30%,${p.d} 0 5px,transparent 6px) 0 0/26px 26px,${p.c}`;
  return `${C.length>1?`<div class="coms">${C.map((c,j)=>`<button data-a="comSel" data-v="${j}" class="${j===i?'on':''}">${im(COMODO[c.k].i)}<span>${COMODO[c.k].n}</span></button>`).join('')}</div>`:''}<h3>Piso${C.length>1?': '+Q.n.toLowerCase():''}</h3><div class="amos">${PISOS.map((p,j)=>p.v13!==undefined&&!temAz(p.v13)?'':am('piso',p,j,m.piso===j,`url(${ARTE['t_'+p.t]}) 0/84px`)).join('')}</div>${Q.livre?'':`<h3>Parede</h3><div class="amos">${PAREDES.map((p,j)=>am('parede',p,j,m.par===j,fp(p))).join('')}</div>`}${falta.length?`<h3>Construir outro cômodo</h3><div class="grade tres">${falta.map(k=>`<button class="cart planta" data-a="comodo" data-v="${k}"><img src="${plantaCom(k)}" alt=""><b>${COMODO[k].n}</b><small>${COMODO[k].d}</small>${cus(COMODO[k].p)}</button>`).join('')}</div>`:'<p class="c dica">A casa está completa: todos os cômodos construídos!</p>'}`; }
Object.assign(A2,{
  comSel:v=>{ comA=+v; FX.toque(); vaiCom(comA); redesenha(); },
  irCom:v=>{ v=+v; FX.toque(); if(MODO&&MODO.t==='pos'){ moveFantasma(MODO.x+(v-Math.floor(MODO.x/COM))*COM,MODO.y); CAM.segue=false; CAM.x=v*COM+COM/2; return; } fecha(); vaiCom(v); },
  comodo:k=>{ const Q=COMODO[k],C=S.casa.com; if(!Q||C.some(c=>c.k===k)||!paga(Q.p)) return; const n=C.length; C.push({k,piso:Q.piso,par:Q.par}); for(const [t,x,y,cor] of Q.vem||[]) S.casa.objs.push({id:novoId(),t,x:n*COM+x,y,r:0,cor:cor||OB[t].cor}); FX.nivel(); ganha({xp:30}); conta('comodo'); salva(); comE=n; vaiLugar('casa'); setTimeout(()=>aviso(`${Q.n} pronto! Toque em Decorar para deixar do seu jeito.`.replace(/^(Cozinha|Varanda|Sala de brincar) pronto/,'$1 pronta'),Q.i),700); }
});
/* botões dos cômodos, no alto da tela */
let tCom=0,comK=''; function casaQuadro(dt){ if((tCom-=dt)>0) return; tCom=.15; const C=S.casa.com,on=LUGAR==='casa'&&C.length>1&&S.criado,a=on?comAqui():0,k=on?C.map(c=>c.k).join()+a:''; if(k===comK) return; comK=k; const n=$('#comodos'); n.hidden=!on; if(on) n.innerHTML=C.map((c,i)=>`<button data-a="irCom" data-v="${i}" class="${i===a?'on':''}" aria-label="${COMODO[c.k].n}">${im(COMODO[c.k].i)}${i===a?`<span>${COMODO[c.k].n}</span>`:''}</button>`).join(''); }
MISSOES.push({t:'Construir um cômodo novo',st:'comodo',q:1,d:'Dentro da casa, em Decorar, abra Cômodos.'});
/* vilas antigas: diz qual é cada cômodo já construído */
function preparaCasa(){ S.casa.com.forEach((c,i)=>{ if(!COMODO[c.k]) c.k=['sala','quarto','brincar'][i]||Object.keys(COMODO).find(k=>!S.casa.com.some(x=>x.k===k))||'sala'; }); }
