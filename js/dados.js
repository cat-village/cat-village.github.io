'use strict';
/* Todos os números e textos do jogo ficam aqui. Para ajustar o jogo, comece por este arquivo. */
const NX = 36, NY = 30;       // tamanho da fazenda em quadrados
const IDADE_ADULTO = 5, IDADE_JOVEM = 8, IDADE_IDOSO = 25; // em meses de gato (o ritmo fica em cuidados.js): filhote até 5, jovem até 8, idoso a partir de 25
const GESTACAO = 240;         // segundos de gravidez
/* peso: 0 a 100, com 50 no meio. Sem comida cai, comendo sobe, comendo de barriga cheia engorda */
/* Ritmo dos cuidados: quanto menor, mais tempo sobra para o resto do jogo.
   base: velocidade geral; calmo: extra do modo tranquilo; de `cheio` gatos em diante cada um pede menos, até `piso`.
   Com um menu aberto ou decorando, as necessidades param. */
const FOLGA = {base:.32, calmo:.45, cheio:4, piso:.5};
const folga = () => (typeof ABERTO!=='undefined'&&ABERTO)||MODO&&MODO.t!=='laser' ? 0 : FOLGA.base*(calmo14()?FOLGA.calmo:1)*Math.max(FOLGA.piso,Math.min(1,Math.sqrt(FOLGA.cheio/S.gatos.length)));
const PESO = {fome:.06, volta:.008, refeicao:[2,5,8], petisco:3, brincar:3};
const CORPO = [{ate:14,n:'Muito magro',f:'Muito magra',g:-.24,d:'Precisa comer bem para se recuperar.'},{ate:34,n:'Magro',f:'Magra',g:-.12,d:'Umas refeições a mais resolvem.'},{ate:66,n:'Peso ideal',f:'Peso ideal',g:0,d:'Está em ótima forma.'},{ate:86,n:'Gordinho',f:'Gordinha',g:.2,d:'Espere a fome bater antes de dar comida.'},{ate:101,n:'Muito gordinho',f:'Muito gordinha',g:.4,d:'Menos comida e mais brincadeira ajudam.'}];

/* pelagens: cada uma tem a sua folha de desenhos em arte/gatos.js e arte/filhotes.js */
const PEL = {laranja:'laranja tigrado',cinza:'cinza tigrado',preto:'todo preto',frajola:'frajola',tricolor:'tricolor',escaminha:'escaminha',branco:'todo branco',creme:'creme',marrom:'marrom tigrado',
  siames:'creme de pontas escuras',persa:'branco felpudo',british:'cinza chumbo',mainecoon:'marrom de juba',sphynx:'rosado sem pelo',bengal:'dourado pintado',fold:'prateado tigrado',ragdoll:'claro de pontas cinza',abissinio:'canela',angora:'branco sedoso',van:'branco e ruivo',munchkin:'creme de patinhas curtas',russo:'azul acinzentado',curl:'creme sedoso',devon:'chocolate ondulado',noruegues:'prateado de juba',estelar:'céu estrelado',
  toyger:'laranja de tigre',savannah:'areia de pintas pretas',lykoi:'preto prateado',exotico:'pêssego tigrado',selkirk:'caramelo encaracolado',himalaio:'creme de máscara marrom',siberiano:'dourado de juba branca',manx:'cinza azulado e branco',bobtail:'branco de manchas pretas e ruivas',khao:'branco de olhos bicolores',
  jinu:'preto e branco',elvis:'areia com listras',cellive:'caramelo de máscara escura',corina:'creme de máscara escura',lumi:'branquinho com toque de pêssego',bigode:'branco com bigode marrom',pantera:'preto de olhos amarelos',violetta:'creme de máscara chocolate'};

/* pelo: 0 sem pelo, 1 curto, 2 longo, 3 muito longo | rar: 0 comum, 1 incomum, 2 raro, 3 lendário, 4 secreto */
const RACAS = {
  srd:{n:'Vira-lata',rar:0,pelo:1,pel:['laranja','cinza','preto','frajola','tricolor','escaminha','branco','creme','marrom'],d:'Cada um é único no mundo.'},
  brasileiro:{n:'Pelo Curto Brasileiro',rar:0,pelo:1,pel:['marrom','cinza','laranja'],d:'Ágil, esperto e muito companheiro.'},
  siames:{n:'Siamês',rar:0,pelo:1,pel:['siames'],d:'Conversa o dia inteiro.'},
  persa:{n:'Persa',rar:1,pelo:3,pel:['persa'],d:'Calmo e dono do sofá.'},
  british:{n:'British Shorthair',rar:1,pelo:1,pel:['british'],d:'Redondinho como um ursinho.'},
  mainecoon:{n:'Maine Coon',rar:2,pelo:3,tam:1.16,pel:['mainecoon'],d:'Gigante gentil.'},
  sphynx:{n:'Sphynx',rar:2,pelo:0,pel:['sphynx'],d:'Sem pelo e cheio de calor.'},
  bengal:{n:'Bengal',rar:2,pelo:1,pel:['bengal'],d:'Parece uma oncinha.'},
  fold:{n:'Scottish Fold',rar:2,pelo:1,pel:['fold'],d:'Orelhinhas dobradas.'},
  ragdoll:{n:'Ragdoll',rar:1,pelo:2,tam:1.08,pel:['ragdoll'],d:'Amolece no seu colo.'},
  abissinio:{n:'Abissínio',rar:1,pelo:1,pel:['abissinio'],d:'Não para um minuto.'},
  angora:{n:'Angorá Turco',rar:1,pelo:2,pel:['angora'],d:'Um olho de cada cor.'},
  van:{n:'Van Turco',rar:2,pelo:2,pel:['van'],d:'Um gato que gosta de água!'},
  munchkin:{n:'Munchkin',rar:2,pelo:1,pel:['munchkin'],d:'Perninhas curtas, passos rápidos.'},
  russo:{n:'Azul Russo',rar:1,pelo:1,pel:['russo'],d:'Tímido e elegante.'},
  bombaim:{n:'Bombaim',rar:1,pelo:1,pel:['preto'],d:'Uma mini pantera.'},
  curl:{n:'American Curl',rar:2,pelo:2,pel:['curl'],d:'Orelhas viradas para trás.'},
  devon:{n:'Devon Rex',rar:2,pelo:1,pel:['devon'],d:'Cara de duende, pelo ondulado.'},
  noruegues:{n:'Norueguês da Floresta',rar:2,pelo:3,tam:1.12,pel:['noruegues'],d:'Casaco pronto para a neve.'},
  exotico:{n:'Exótico',rar:1,pelo:1,pel:['exotico'],d:'Carinha amassada e muita preguiça.'},
  himalaio:{n:'Himalaio',rar:1,pelo:3,pel:['himalaio'],d:'Mistura fofa de Persa com Siamês.'},
  manx:{n:'Manx',rar:1,pelo:1,pel:['manx'],d:'Nasceu sem rabo e pula como um coelho.'},
  bobtail:{n:'Bobtail Japonês',rar:1,pelo:1,pel:['bobtail'],d:'O rabinho de pompom dá sorte.'},
  selkirk:{n:'Selkirk Rex',rar:2,pelo:2,pel:['selkirk'],d:'Encaracolado como um carneirinho.'},
  siberiano:{n:'Siberiano',rar:2,pelo:3,tam:1.1,pel:['siberiano'],d:'Forte, calmo e quentinho.'},
  toyger:{n:'Toyger',rar:2,pelo:1,pel:['toyger'],d:'Um tigre que cabe no colo.'},
  savannah:{n:'Savannah',rar:2,pelo:1,tam:1.12,pel:['savannah'],d:'Pernas longas e orelhas enormes.'},
  lykoi:{n:'Lykoi',rar:2,pelo:1,pel:['lykoi'],d:'Um lobinho que ronrona.'},
  khao:{n:'Khao Manee',rar:2,pelo:1,pel:['khao'],d:'Joia branca de um olho azul e outro dourado.'},
  estelar:{n:'Gato Estelar',rar:3,pelo:2,pel:['estelar'],brilho:1,d:'Dizem que caiu de uma estrela cadente.'},
  /* os oito gatos secretos: aparecem de visita quando a condição se cumpre (OBJ, em livro.js) */
  jinu:{n:'Tahir',rar:4,pelo:1,sexo:'m',pers:'manhoso',pel:['jinu'],pista:'Adora quem faz muito carinho.',d:'Máscara preta, coleira verde e um olhar que pede colo.'},
  elvis:{n:'Elvis',rar:4,pelo:1,sexo:'m',pers:'brincalhao',pel:['elvis'],pista:'Vem quando o laser brilha à noite.',d:'O rei das orelhas grandes. Vesgo, charmoso e de olhos de gelo.'},
  cellive:{n:'Cellive',rar:4,pelo:3,sexo:'f',pers:'dorminhoco',pel:['cellive'],pista:'Só mora onde tem muitas flores.',d:'Juba de princesa e coleira rosa.'},
  corina:{n:'Corina',rar:4,pelo:1,sexo:'f',pers:'curioso',pel:['corina'],pista:'Ficou sabendo do concurso no Café.',d:'Coração na coleira e bigode no lugar certo.'},
  lumi:{n:'Lumi',rar:4,pelo:1,sexo:'f',pers:'limpinho',pel:['lumi'],pista:'Segue as luzes acesas na noite.',d:'Clarinha como a lua, de coleira roxa.'},
  bigode:{n:'Nala',rar:4,pelo:1,sexo:'f',pers:'guloso',pel:['bigode'],pista:'Conhece todo mundo que entrega pedidos.',d:'A dona do bigode mais respeitado da vila.'},
  pantera:{n:'Bruce',rar:4,pelo:1,sexo:'m',pers:'curioso',pel:['pantera'],pista:'Ronda o laguinho à noite, atrás de peixe.',d:'Some no escuro, menos os olhos amarelos.'},
  violetta:{n:'Violetta',rar:4,pelo:1,sexo:'f',pers:'manhoso',pel:['violetta'],mama:1,pista:'A última de todas. Só vem quando os outros sete já moram aqui.',d:'Vesguinha, com um tocoquinho no lugar do rabo. Chupa orelha como se fosse mamadeira.'}
};
const NORMAIS=Object.keys(RACAS).filter(k=>RACAS[k].rar<4), SECRETOS=Object.keys(RACAS).filter(k=>RACAS[k].rar===4);
const RAR = [{n:'Comum',c:'#7d8b6a',p:45,peso:52},{n:'Incomum',c:'#3b8fb8',p:130,peso:30},{n:'Raro',c:'#9a5cc0',p:290,peso:16},{n:'Lendário',c:'#d1840f',p:900,peso:2},{n:'Secreto',c:'#c03e60',p:2000,peso:0}];

const PERS = {
  dorminhoco:{n:'Dorminhoco',d:'Ama um cochilo'}, brincalhao:{n:'Brincalhão',f:'Brincalhona',d:'Precisa brincar mais'},
  guloso:{n:'Guloso',f:'Gulosa',d:'Sente fome mais rápido'}, manhoso:{n:'Manhoso',f:'Manhosa',d:'Carinho vale em dobro'},
  curioso:{n:'Curioso',f:'Curiosa',d:'Explora a vila toda'}, limpinho:{n:'Limpinho',f:'Limpinha',d:'Suja bem devagar'}
};
PERS.dorminhoco.f='Dorminhoca';
const NOMES_M='Paçoca,Farofa,Bolota,Tapioca,Frajola,Simba,Tom,Fubá,Pudim,Amendoim,Churros,Nescau,Chico,Bento,Romeu,Zeca,Biscoito,Quindim,Tigrão,Milo,Café,Jorginho,Pingo,Caju'.split(',');
const NOMES_F='Mia,Amora,Mel,Jujuba,Cocada,Luna,Nina,Pipoca,Lola,Moranga,Canela,Pitanga,Frida,Dona Flor,Mimosa,Olívia,Jade,Paçoquinha,Bela,Aurora,Tangerina,Geleia,Kika,Maria Bigode'.split(',');

/* v: valor de venda, t: segundos, custo: semente, r: receita, em: onde se faz */
const IT = {
  trigo:{n:'Trigo',v:3,t:15,custo:1,nv:1}, milho:{n:'Milho',v:6,t:30,custo:2,nv:1}, erva:{n:'Erva-gateira',v:5,t:22,custo:2,nv:1},
  cenoura:{n:'Cenoura',v:9,t:55,custo:4,nv:3}, abobora:{n:'Abóbora',v:14,t:90,custo:6,nv:5}, morango:{n:'Morango',v:17,t:120,custo:8,nv:6},
  peixe:{n:'Peixe',v:10}, la:{n:'Pelinho',v:8},
  racao_a:{n:'Ração de adulto',v:24,t:20,em:'moinho',nv:1,r:{trigo:2,milho:1},fome:45,para:'adulto'},
  racao_f:{n:'Ração de filhote',v:28,t:25,em:'moinho',nv:1,r:{trigo:2,peixe:1},fome:45,para:'filhote'},
  racao_s:{n:'Ração de idoso',v:36,t:35,em:'moinho',nv:3,r:{trigo:1,cenoura:2},fome:45,para:'idoso'},
  biscoito:{n:'Biscoitinho',v:22,t:25,em:'cozinha',nv:3,r:{trigo:2,erva:1},fome:15,mais:{car:25,div:10}},
  sache:{n:'Sachê de peixe',v:44,t:45,em:'cozinha',nv:3,r:{peixe:2,cenoura:1},fome:65,mais:{car:15}},
  sopa:{n:'Sopinha de abóbora',v:58,t:60,em:'cozinha',nv:5,r:{abobora:2,peixe:1},fome:70,mais:{hig:10,car:15}},
  bolo:{n:'Bolo de festa',v:98,t:100,em:'cozinha',nv:6,r:{morango:2,trigo:2,peixe:1},fome:80,mais:{car:40,div:40}},
  bolinha:{n:'Bolinha de lã',v:26,t:25,em:'atelie',nv:2,r:{la:2},div:45},
  ratinho:{n:'Ratinho de pano',v:32,t:35,em:'atelie',nv:2,r:{la:1,erva:2},div:60},
  varinha:{n:'Varinha de penas',v:36,t:40,em:'atelie',nv:3,r:{la:2,trigo:2},div:70,mais:{car:10}},
  pelucia:{n:'Peixe de pelúcia',v:62,t:70,em:'atelie',nv:4,r:{la:3,erva:2},div:100,mais:{car:20}},
  xarope:{n:'Xarope',v:20,t:20,em:'vet',nv:1,r:{erva:2},compra:30}, pipeta:{n:'Pipeta antipulgas',v:20,t:20,em:'vet',nv:1,r:{erva:1,trigo:2},compra:30},
  curativo:{n:'Curativo',v:20,t:15,em:'vet',nv:1,r:{la:1,trigo:1},compra:30}, soro:{n:'Soro',v:20,t:20,em:'vet',nv:1,r:{milho:1,trigo:1},compra:30},
  vitamina:{n:'Vitamina',v:34,t:30,em:'vet',nv:3,r:{cenoura:2,milho:1},compra:45}
};
const CULTURAS = ['trigo','milho','erva','cenoura','abobora','morango'];

const DOENCA = {
  resfriado:{n:'Resfriado',cura:'xarope',ex:{termometro:'39,8 °C: está com febre!',esteto:'Um chiadinho no peito.',lupa:'Narizinho escorrendo.',apalpar:'Barriga e patinhas normais.'}},
  pulgas:{n:'Pulguinhas',cura:'pipeta',ex:{termometro:'38,4 °C: tudo normal.',esteto:'Coração batendo certinho.',lupa:'Pontinhos pulando no pelo!',apalpar:'Fica se coçando sem parar.'}},
  patinha:{n:'Patinha machucada',cura:'curativo',ex:{termometro:'38,5 °C: tudo normal.',esteto:'Coração batendo certinho.',lupa:'Um arranhão na almofadinha.',apalpar:'Puxa a patinha da frente: dói ali.'}},
  barriga:{n:'Dor de barriga',cura:'soro',ex:{termometro:'38,6 °C: tudo normal.',esteto:'Glub, glub: a barriga está roncando.',lupa:'Língua um pouco seca.',apalpar:'Barriguinha estufada.'}},
  juntas:{n:'Juntas doloridas',cura:'vitamina',ex:{termometro:'38,3 °C: tudo normal.',esteto:'Coração forte para a idade.',lupa:'Pelo bonito, nada na pele.',apalpar:'Joelhos durinhos ao dobrar.'}}
};
const EXAMES = {termometro:'Medir febre',esteto:'Ouvir o peito',lupa:'Olhar de perto',apalpar:'Apalpar'};

/* w,h: base em quadrados. s: desenho. chao: rente ao solo, não bloqueia. parede: só encostado na parede da casa.
   uso: o que o gato ganha ali (y = altura, dx = deslocamento, corta = parte de baixo escondida, lado = fica ao lado) */
const OB = {
  casa:{n:'Casa dos Gatos',w:5,h:3,s:'p_casa',unico:1,pred:1}, vet:{n:'Centro Veterinário',w:5,h:3,s:'p_vet',unico:1,pred:1}, moinho:{n:'Moinho de Ração',w:3,h:2,s:'p_moinho',unico:1,pred:1},
  abrigo:{n:'Abrigo de Resgate',w:4,h:3,s:'p_abrigo',unico:1,pred:1}, pedidos:{n:'Caminhão de Pedidos',w:3,h:1,s:'p_caminhao',unico:1,pred:1}, lago:{n:'Laguinho',w:5,h:3,unico:1},
  atelie:{n:'Ateliê de Brinquedos',w:4,h:3,s:'p_atelie',unico:1,p:120,nv:2,cat:'predios',pred:1,d:'Faz bolinhas, ratinhos e varinhas.'},
  cozinha:{n:'Cozinha de Petiscos',w:4,h:3,s:'p_cozinha',unico:1,p:260,nv:3,cat:'predios',pred:1,d:'Faz sachês, biscoitos e bolos.'},
  canteiro:{n:'Canteiro',w:1,p:20,nv:1,cat:'predios',chao:1,d:'Mais espaço para plantar.'},
  comedouro:{n:'Comedouro',w:1,p:40,nv:1,cat:'gatos',cor:'#5a97a8',tinta:1,d:'Encha com ração e eles comem sozinhos.',uso:{t:'comida',lado:.78}},
  arranhador:{n:'Arranhador',w:1,p:50,nv:1,cat:'gatos',cor:'#e2a94c',tinta:1,d:'Diverte e poupa o sofá.',uso:{t:'div',g:30,pose:'brinca',lado:.72}},
  caixa:{n:'Caixa de papelão',w:1,p:25,nv:1,cat:'gatos',cor:'#c96f5a',tinta:1,d:'O melhor brinquedo já inventado.',uso:{t:'div',g:25,pose:'senta',y:.42,corta:.3}},
  areia:{n:'Caixinha de areia',w:1,p:40,nv:1,cat:'gatos',cor:'#7d74b0',tinta:1,d:'Todo mundo mais limpinho.',uso:{t:'hig',g:25,pose:'senta',y:.3}},
  almofada:{n:'Almofadão',w:1,p:30,nv:1,cat:'gatos',cor:'#d98ca4',tinta:1,d:'Para deitar em qualquer lugar.',uso:{t:'car',g:20,pose:'dorme',y:.3}},
  bola:{n:'Bolona de lã',w:1,p:60,nv:2,cat:'gatos',cor:'#c96f5a',tinta:1,d:'Grande demais para perder.',uso:{t:'div',g:35,pose:'brinca',lado:.74}},
  caminha:{n:'Caminha fofa',w:1,p:45,nv:2,cat:'gatos',cor:'#7d74b0',tinta:1,d:'Soneca que aumenta o carinho.',uso:{t:'car',g:30,pose:'dorme',y:.34}},
  tunel:{n:'Túnel',w:2,h:1,p:90,nv:3,cat:'gatos',cor:'#5a97a8',tinta:1,d:'Entra de um lado, sai do outro.',uso:{t:'div',g:45,pose:'brinca',lado:1.05}},
  torre:{n:'Torre de gato',w:1,p:180,nv:4,cat:'gatos',cor:'#7ea66a',tinta:1,d:'Vista de cima de tudo.',uso:{t:'div',g:60,pose:'senta',y:1.74,dx:.07}},
  fonte:{n:'Fonte de água',w:1,p:140,nv:4,cat:'gatos',d:'Água fresquinha corrente.',uso:{t:'hig',g:40,pose:'come',lado:.8}},
  flores:{n:'Canteiro de flores',w:1,p:15,nv:1,cat:'enfeites'}, margarida:{n:'Margaridas',w:1,p:12,nv:1,cat:'enfeites'}, cerca:{n:'Cerca branca',w:1,p:8,nv:1,cat:'enfeites'}, caminho:{n:'Caminho de pedra',w:1,p:3,nv:1,cat:'enfeites',chao:1},
  arbusto:{n:'Arbusto',w:1,p:18,nv:1,cat:'enfeites'}, pedra:{n:'Pedra com musgo',w:1,p:10,nv:1,cat:'enfeites'}, placa:{n:'Placa de patinha',w:1,p:25,nv:1,cat:'enfeites'},
  arvore:{n:'Árvore',w:1,p:30,nv:1,cat:'enfeites'}, pinheiro:{n:'Pinheiro',w:1,p:35,nv:1,cat:'enfeites'}, macieira:{n:'Macieira',w:1,p:60,nv:2,cat:'enfeites'}, cerejeira:{n:'Cerejeira',w:1,p:90,nv:3,cat:'enfeites'},
  poste:{n:'Poste de luz',w:1,p:45,nv:2,cat:'enfeites'}, banco:{n:'Banquinho',w:1,p:40,nv:2,cat:'enfeites',uso:{t:'car',g:15,pose:'senta',y:.5}},
  topiaria:{n:'Arbusto-gato',w:1,p:70,nv:3,cat:'enfeites'}, fonteG:{n:'Fonte da praça',w:3,h:2,p:600,nv:6,cat:'enfeites'}, estatua:{n:'Gato dourado',w:1,p:1500,nv:8,cat:'enfeites'},
  /* móveis: só dentro de casa */
  sofa:{n:'Sofá',w:2,h:1,p:120,nv:1,cat:'moveis',cor:'#5a97a8',tinta:1,uso:{t:'car',g:25,pose:'dorme',y:.52,dx:.3}}, poltrona:{n:'Poltrona',w:1,p:70,nv:1,cat:'moveis',cor:'#e2a94c',tinta:1,uso:{t:'car',g:20,pose:'senta',y:.5}},
  tapete:{n:'Tapete de patinha',w:3,h:2,p:50,nv:1,cat:'moveis',cor:'#c96f5a',tinta:1,chao:1,uso:{t:'car',g:12,pose:'dorme',y:.85}}, mesa:{n:'Mesa redonda',w:2,h:1,p:80,nv:1,cat:'moveis',cor:'#d98ca4',tinta:1},
  cadeira:{n:'Cadeira',w:1,p:35,nv:1,cat:'moveis',cor:'#7ea66a',tinta:1,uso:{t:'car',g:10,pose:'senta',y:.52}}, estante:{n:'Estante de livros',w:1,p:90,nv:1,cat:'moveis',cor:'#7d74b0',tinta:1},
  abajur:{n:'Abajur de chão',w:1,p:55,nv:1,cat:'moveis',cor:'#e2a94c',tinta:1}, vaso:{n:'Planta no vaso',w:1,p:30,nv:1,cat:'moveis',cor:'#c96f5a',tinta:1}, quadro:{n:'Quadro de gato',w:1,p:45,nv:1,cat:'moveis',cor:'#e2a94c',tinta:1,chao:1,parede:1,d:'Vai na parede do fundo.'},
  cama:{n:'Cama de casal',w:2,h:2,p:160,nv:2,cat:'moveis',cor:'#7d74b0',tinta:1,uso:{t:'car',g:35,pose:'dorme',y:.75,dx:.25}}, lareira:{n:'Lareira',w:2,h:1,p:220,nv:2,cat:'moveis'},
  prateleira:{n:'Prateleiras de escalar',w:1,p:75,nv:1,cat:'moveis',cor:'#7ea66a',tinta:1,uso:{t:'div',g:40,pose:'senta',y:1.05,dx:.25}}, aquario:{n:'Aquário',w:1,p:150,nv:2,cat:'moveis',cor:'#d98ca4',tinta:1,uso:{t:'div',g:35,pose:'olha',frente:.5}},
  geladeira:{n:'Geladeira',w:1,p:140,nv:2,cat:'moveis',cor:'#efe5d3',tinta:1}, bancada:{n:'Bancada de cozinha',w:2,h:1,p:170,nv:2,cat:'moveis',cor:'#7ea66a',tinta:1}, castelo:{n:'Castelo de gato',w:2,h:1,p:380,nv:4,cat:'moveis',cor:'#d98ca4',tinta:1,uso:{t:'div',g:70,pose:'senta',y:1.36}}
};
const ACC = {
  coleira:{n:'Coleira de sininho',p:25,l:'pescoco'}, laco:{n:'Laço rosa',p:35,l:'cabeca'}, gravata:{n:'Gravatinha',p:40,l:'pescoco'},
  palha:{n:'Chapéu de palha',p:60,l:'cabeca'}, cachecol:{n:'Cachecol',p:55,l:'pescoco'}, flores:{n:'Coroa de flores',p:80,l:'cabeca'},
  oculos:{n:'Óculos redondos',p:70,l:'rosto'}, coroa:{n:'Coroa',p:300,l:'cabeca'}
};
const CORES_MOVEL=['#c96f5a','#e2a94c','#7ea66a','#5a97a8','#7d74b0','#d98ca4','#efe5d3','#5b4a55'];
const PISOS=[{n:'Tábua clara',t:'carvalho',p:0},{n:'Tábua escura',t:'nogueira',p:60},{n:'Xadrez menta',t:'menta',p:90},{n:'Xadrez rosa',t:'rosa',p:90},{n:'Carpete azul',t:'carpete',p:80},{n:'Pedra',t:'laje',p:110}];
const PAREDES=[{n:'Creme',c:'#f3e4c8',d:'#ead6b2',t:'liso',p:0},{n:'Listras rosa',c:'#f7dcd9',d:'#efc3c5',t:'listras',p:60},{n:'Azul com lambri',c:'#a9cbd4',d:'#eef3f0',t:'lambri',p:90},{n:'Listras verdes',c:'#dbe7c8',d:'#bdd3a2',t:'listras',p:60},{n:'Patinhas',c:'#fbe9c6',d:'#edb978',t:'patas',p:110},{n:'Lilás com lambri',c:'#cfc0e4',d:'#f3edf9',t:'lambri',p:90}];
const CASA_NV = [{cap:4},{cap:7,p:150},{cap:10,p:400},{cap:14,p:900},{cap:18,p:1800},{cap:24,p:3500}];
const CLIENTES='Dona Lúcia,Seu Osvaldo,Bia,Padaria da Praça,Escola do Bairro,Tio Nando,Professora Ivone,Feira de Sábado,Dr. Caio,Vó Cida,Marina,Pet Shop da Esquina'.split(',');

/* Missões: st = contador, q = quantidade, alvo = objeto apontado pela seta */
const MISSOES = [
  {t:'Dê carinho em um gatinho',st:'carinho',q:1,alvo:'gato',d:'Toque em um gato e depois em Carinho.'},
  {t:'Colha o trigo maduro',st:'colher',q:3,alvo:'maduro',d:'Toque e arraste por cima do trigo.'},
  {t:'Plante 4 canteiros',st:'plantar',q:4,alvo:'vazio',d:'Toque na terra, escolha a semente e arraste.'},
  {t:'Faça uma ração no Moinho',st:'fez_moinho',q:1,alvo:'moinho',d:'Trigo e milho viram ração. Colha e toque no moinho.'},
  {t:'Alimente um gatinho',st:'alimentar',q:1,alvo:'gato',d:'Cada idade tem a sua ração preferida.'},
  {t:'Escove um gatinho',st:'escovar',q:1,alvo:'gato',d:'O pelinho que solta serve para fazer brinquedos.'},
  {t:'Cure um gatinho no Veterinário',st:'curar',q:1,alvo:'vet',d:'Examine primeiro, depois escolha o remédio.'},
  {t:'Acolha um gato do Abrigo',st:'acolher',q:1,alvo:'abrigo',d:'Tem gente peluda esperando um lar.'},
  {t:'Entregue um pedido',st:'pedido',q:1,alvo:'pedidos',d:'Pedidos rendem moedas e experiência.'},
  {t:'Decore a fazenda',st:'comprar',q:1,d:'Em Decorar, compre um brinquedo ou enfeite e escolha o lugar.'},
  {t:'Passeie até a cidade',st:'cidade',q:1,d:'Toque em Lugares. Leve até 3 gatos junto.'},
  {t:'Decore a casa por dentro',st:'movel',q:3,d:'Vá em Lugares, Casa, e coloque 3 móveis.'},
  {t:'Construa o Ateliê',st:'tem_atelie',q:1,d:'Fica em Decorar a partir do nível 2.'},
  {t:'Faça 2 brinquedos',st:'fez_atelie',q:2,alvo:'atelie',d:'Escove os gatos para juntar pelinho.'},
  {t:'Brinque com o laser 3 vezes',st:'laser',q:3,alvo:'gato',d:'No painel do gato, toque em Laser.'},
  {t:'Aumente a Casa dos Gatos',st:'casa',q:1,alvo:'casa',d:'Mais espaço, mais bigodes.'},
  {t:'Suba uma habilidade ao nível 2',st:'habil',q:2,d:'Toque na estrela do seu nível para ver as habilidades.'},
  {t:'Fique com 5 corações de amizade com um gato',st:'amigo',q:5,alvo:'gato',d:'Carinho, comida e brincadeira aproximam vocês.'},
  {t:'Descubra 5 raças',st:'racas',q:5,alvo:'abrigo',d:'Veja a coleção no Livro dos Gatos.'},
  {t:'Construa a Cozinha',st:'tem_cozinha',q:1,d:'Fica em Decorar a partir do nível 3.'},
  {t:'Entregue 10 pedidos',st:'pedido',q:10,alvo:'pedidos',d:'O caminhão não para!'},
  {t:'Encontre uma família para um gato',st:'familia',q:1,alvo:'gato',d:'Um gato muito feliz pode ganhar um lar.'},
  {t:'Receba uma ninhada',st:'nascer',q:1,alvo:'gato',d:'No painel de um gato adulto, abra Família e escolha um par.'},
  {t:'Cure 10 gatinhos',st:'curar',q:10,alvo:'vet',d:'Doutor ou doutora de respeito.'},
  {t:'Participe do concurso no Café',st:'concurso',q:1,d:'Leve um gato feliz e arrumado até a cidade.'},
  {t:'Descubra 12 raças',st:'racas',q:12,alvo:'abrigo',d:'O Livro dos Gatos está ficando lindo.'},
  {t:'Encontre um gato secreto',st:'secreto',q:1,d:'Oito visitantes misteriosos rondam a vila. Veja os objetivos no Livro dos Gatos.'},
  {t:'Descubra 20 raças',st:'racas',q:20,alvo:'abrigo',d:'Já é mais da metade do livro.'}
];

/* Habilidades: sobem fazendo, até o nível 10. No nível 5 escolhe-se uma especialidade (e1 ou e2). */
const HAB = {
  cuidado:{n:'Cuidado',i:'mao',d:'Carinho, comida, escova e brincadeira.',b:n=>`Fome, tédio e saudade chegam ${n*4}% mais devagar.`,e1:{n:'Colo de ouro',d:'Todo carinho vale 50% mais.'},e2:{n:'Gatos generosos',d:'Os presentes deles valem o dobro.'}},
  plantio:{n:'Plantio',i:'trigo',d:'Plantar e colher.',b:n=>`As plantas crescem ${n*4}% mais rápido.`,e1:{n:'Terra adubada',d:'Cada canteiro rende 1 a mais.'},e2:{n:'Dedo verde',d:'Tudo cresce mais 20% rápido.'}},
  vet:{n:'Veterinária',i:'esteto',d:'Curar e vacinar.',b:n=>`Cada cura paga ${n*3} moedas a mais.`,e1:{n:'Olho clínico',d:'Um exame já basta para tratar.'},e2:{n:'Prevenção',d:'Os gatos adoecem metade das vezes.'}},
  criacao:{n:'Criação',i:'bolinha',d:'Moinho, Ateliê, Cozinha e Farmácia.',b:n=>`As receitas ficam prontas ${n*4}% mais rápido.`,e1:{n:'Mãos rápidas',d:'Receitas mais 20% rápidas.'},e2:{n:'Capricho',d:'Uma em cada cinco receitas sai em dobro.'}},
  pesca:{n:'Pesca',i:'peixe',d:'Pescar no laguinho.',b:n=>`Os peixes voltam ${n*5}% mais rápido.`,e1:{n:'Rede cheia',d:'Toda pescaria traz 2 peixes a mais.'},e2:{n:'Tesouro do lago',d:'Às vezes vêm 20 moedas junto.'}}
};
/* quanto cada ação ensina */
const HAB_XP = {nascer:['cuidado',14],carinho:['cuidado',2],alimentar:['cuidado',3],escovar:['cuidado',2],brincar:['cuidado',3],banho:['cuidado',3],laser:['cuidado',2],plantar:['plantio',1],colher:['plantio',2],curar:['vet',14],vacina:['vet',5],fez_moinho:['criacao',4],fez_atelie:['criacao',5],fez_cozinha:['criacao',6],fez_vet:['criacao',4],pesca:['pesca',6]};

/* visual da personagem */
const LOOK = {
  pele:['#fbdcc4','#f3c7a2','#e2a878','#c98a5a','#a86b41','#84502f','#5f3822','#43271a'],
  cabelo:['#2a1c1a','#4b2e22','#7a4a2b','#b0763d','#e3b766','#c4502b','#8d8a92','#efe9e2','#d9679a','#4f7fc9','#5aa77a','#8a5cc0'],
  olhos:['#6b4326','#3f7fb8','#5d9a4c','#8a8f9c','#c08a2e'],
  cores:['#f7f3ea','#e8637c','#e9943c','#f0c64a','#6fae5f','#2f9c95','#4a86c8','#7d62b8','#8b5a3c','#3a3546'],
  estilo:{chanel:'Chanel',longo:'Longo',rabo:'Rabo de cavalo',coque:'Coque',cachos:'Cachos',black:'Black power',trancas:'Tranças',curto:'Curto',raspado:'Raspado'},
  topo:{camiseta:'Camiseta',jardineira:'Jardineira',moletom:'Moletom',vestido:'Vestido',jaleco:'Jaleco de vet'},
  baixo:{calca:'Calça',short:'Short',saia:'Saia'},
  extra:{nada:'Nada',palha:'Chapéu de palha',bone:'Boné',laco:'Laço',orelhas:'Tiara de gatinho',oculos:'Óculos',flor:'Flor no cabelo'}
};
/* preço: 0 = já é seu; o resto se compra na Boutique */
const LOOK_PRECO = {rabo:0,chanel:0,curto:0,longo:0,coque:0,cachos:0,black:0,trancas:0,raspado:0,camiseta:0,jardineira:0,calca:0,short:0,nada:0,saia:40,moletom:60,vestido:90,jaleco:120,palha:50,bone:45,laco:35,orelhas:80,oculos:60,flor:30};
const LOOK_BASE = {nome:'',pele:2,cabelo:1,corCab:1,olhos:0,estilo:'rabo',topo:'jardineira',corTopo:3,baixo:'calca',corBaixo:6,sapato:1,extra:'nada'};
