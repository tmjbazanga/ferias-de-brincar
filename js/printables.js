/* Folhas para imprimir, desenhadas em SVG (A4 a 150 dpi) */
/* ---------- materiais para imprimir ---------- */
const INK='#1d1b2f',S=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const starP=(cx,cy,R,r,n=5)=>{let p='';for(let i=0;i<n*2;i++){const a=Math.PI/n*i-Math.PI/2,rr=i%2?r:R;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return p+'Z'};
const IC={
 estrela:f=>`<path d="${starP(50,54,46,20)}" fill="${f}" ${S}/>`,
 coracao:f=>`<path d="M50 88C14 62 4 40 18 24C30 12 46 18 50 32C54 18 70 12 82 24C96 40 86 62 50 88Z" fill="${f}" ${S}/>`,
 sol:f=>`<circle cx="50" cy="50" r="22" fill="${f}" ${S}/>`+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<line x1="${50+30*Math.cos(a)}" y1="${50+30*Math.sin(a)}" x2="${50+44*Math.cos(a)}" y2="${50+44*Math.sin(a)}" ${S}/>`}).join(''),
 lua:f=>`<path d="M60 10A40 40 0 1 0 90 68A32 32 0 1 1 60 10Z" fill="${f}" ${S}/>`,
 nuvem:f=>`<path d="M22 74C6 74 6 50 24 50C24 30 50 26 56 42C62 28 86 32 84 52C98 52 98 74 82 74Z" fill="${f}" ${S}/>`,
 flor:f=>[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<circle cx="${50+17*Math.cos(a)}" cy="${38+17*Math.sin(a)}" r="13" fill="${f}" ${S}/>`}).join('')+`<circle cx="50" cy="38" r="10" fill="${f==='none'?'none':'#ffd23f'}" ${S}/><path d="M50 62V98" ${S} fill="none"/><path d="M50 84C38 72 28 76 26 82C34 88 44 88 50 84Z" fill="${f==='none'?'none':'#3aa655'}" ${S}/>`,
 arvore:f=>`<path d="M50 6L80 40H66L90 72H10L34 40H20Z" fill="${f}" ${S}/><rect x="42" y="72" width="16" height="20" fill="${f==='none'?'none':'#a0522d'}" ${S}/>`,
 casa:f=>`<path d="M10 50L50 14L90 50" fill="none" ${S}/><rect x="20" y="46" width="60" height="46" fill="${f}" ${S}/><rect x="43" y="66" width="14" height="26" fill="none" ${S}/>`,
 bola:f=>`<circle cx="50" cy="50" r="42" fill="${f}" ${S}/><path d="M8 50Q50 30 92 50M50 8Q30 50 50 92" fill="none" ${S}/>`,
 peixe:f=>`<path d="M72 50L96 30V70Z" fill="${f}" ${S}/><ellipse cx="44" cy="50" rx="32" ry="22" fill="${f}" ${S}/><circle cx="28" cy="44" r="4" fill="${INK}"/><path d="M46 36Q54 50 46 64" fill="none" ${S}/>`,
 gota:f=>`<path d="M50 10C50 10 20 48 20 64A30 30 0 0 0 80 64C80 48 50 10 50 10Z" fill="${f}" ${S}/>`,
 prato:f=>`<circle cx="50" cy="56" r="38" fill="${f}" ${S}/><circle cx="50" cy="56" r="24" fill="none" ${S}/><path d="M40 8V22M50 8V22M60 8V22" ${S}/>`,
 escova:f=>`<rect x="6" y="58" width="62" height="12" rx="6" fill="${f}" ${S}/><rect x="64" y="50" width="28" height="20" rx="4" fill="${f}" ${S}/><path d="M68 50V36M74 50V36M80 50V36M86 50V36" ${S}/>`,
 cama:f=>`<rect x="8" y="30" width="10" height="56" fill="${f}" ${S}/><rect x="18" y="56" width="76" height="20" fill="${f}" ${S}/><ellipse cx="32" cy="50" rx="11" ry="6" fill="#fff" ${S}/><path d="M86 76V88M18 76V88" ${S}/>`,
 mascara:f=>`<path d="M6 36C6 22 40 24 50 36C60 24 94 22 94 36C94 64 72 72 58 60C54 56 46 56 42 60C28 72 6 64 6 36Z" fill="${f}" ${S}/><ellipse cx="30" cy="42" rx="11" ry="8" fill="#fff" ${S} stroke-dasharray="4 4"/><ellipse cx="70" cy="42" rx="11" ry="8" fill="#fff" ${S} stroke-dasharray="4 4"/>`,
 circulo:f=>`<circle cx="50" cy="50" r="44" fill="${f}" ${S}/>`,
 quadrado:f=>`<rect x="8" y="8" width="84" height="84" rx="4" fill="${f}" ${S}/>`,
 triangulo:f=>`<path d="M50 6L94 90H6Z" fill="${f}" ${S}/>`
};
const G=(x,y,s,inner,sw)=>`<g transform="translate(${x} ${y}) scale(${s})">${sw?inner.replace(/stroke-width="4"/g,`stroke-width="${sw}"`):inner}</g>`;
const T=(x,y,t,sz=40,w=700,fill=INK)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="${w}" font-size="${sz}" fill="${fill}">${t}</text>`;
const CUT=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="none" stroke="#999" stroke-width="3" stroke-dasharray="14 10"/>`;
const PAGE=(title,sub,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 1754" width="1240" height="1754"><rect width="1240" height="1754" fill="#fff"/>${T(620,130,title,64,800)}${T(620,190,sub,30,400,'#555')}${body}${T(620,1712,'Férias de brincar · recortes e peças pequenas são com o adulto',22,400,'#999')}</svg>`;
const COL=[['#ff4d4d','vermelho'],['#2b8cff','azul'],['#ffd23f','amarelo'],['#22b14c','verde'],['#ff9f1c','laranja'],['#9b5de5','roxo']];
const PR=[
 {k:'pares',n:'Pares de cores',d:'12 cartões para recortar e achar o igual.',f:()=>{const ord=[0,3,1,4,2,5,3,0,5,2,4,1];return PAGE('Pares de cores','Recorte os cartões e procure o par igual',ord.map((c,i)=>{const x=70+(i%3)*370,y=250+Math.floor(i/3)*360;return CUT(x,y,340,330)+`<circle cx="${x+170}" cy="${y+150}" r="110" fill="${COL[c][0]}" ${S}/>`+T(x+170,y+305,COL[c][1],34)}).join(''))}},
 {k:'formas',n:'Encaixe de sombras',d:'Recorte as formas coloridas e coloque em cima da sombra igual.',f:()=>{const sh=['circulo','quadrado','triangulo','coracao'],cs=['#ff4d4d','#2b8cff','#22b14c','#ff9f1c'];
  return PAGE('Encaixe de sombras','Coloque cada forma em cima da sombra igual',sh.map((s,i)=>G(150+(i%2)*520,250+Math.floor(i/2)*330,2.6,IC[s]('#cfcfcf').replace(/stroke="#1d1b2f"/g,'stroke="#cfcfcf"'))).join('')+`<line x1="60" y1="930" x2="1180" y2="930" stroke="#999" stroke-width="3" stroke-dasharray="14 10"/>`+T(620,975,'recorte aqui embaixo',28,400,'#777')+sh.map((s,i)=>{const x=130+(i%2)*520,y=1010+Math.floor(i/2)*330;return CUT(x,y,300,300)+G(x+20,y+20,2.6,IC[s](cs[i]))}).join(''))}},
 {k:'tamanhos',n:'Grande, médio e pequeno',d:'Recorte e ordene do maior para o menor.',f:()=>{const it=[['bola','#ff4d4d'],['estrela','#ffd23f'],['coracao','#e0457b']];
  return PAGE('Grande, médio e pequeno','Recorte e coloque em ordem de tamanho',it.map(([s,c],r)=>{const y=260+r*470;return [3.4,2.3,1.4].map((sc,i)=>{const x=[90,520,900][i],w=sc*100+40;return CUT(x,y+(380-w)/2,w,w)+G(x+20,y+(380-w)/2+20,sc,IC[s](c))}).join('')}).join(''))}},
 {k:'tracos',n:'Caminhos para traçar',d:'Leve o giz da bolinha verde até a figura.',f:()=>{const ps=['M160 0 L980 0','M160 0 C300 -120 420 120 570 0 S840 -120 980 0','M160 0 L300 -90 L440 90 L580 -90 L720 90 L860 -90 L980 0','M160 0 C230 -150 330 -150 370 0 C410 150 510 150 570 0 C630 -150 730 -150 770 0 C810 150 910 150 980 0'],ic=['casa','bola','estrela','sol'];
  return PAGE('Caminhos para traçar','Siga o tracejado com o giz até a figura',ps.map((d,i)=>{const y=360+i*350;return `<g transform="translate(0 ${y})"><path d="${d}" fill="none" stroke="#bbb" stroke-width="22" stroke-linecap="round" stroke-dasharray="1 40"/><circle cx="130" cy="0" r="36" fill="#22b14c"/>${G(1000,-70,1.4,IC[ic[i]]('none'))}</g>`}).join(''))}},
 {k:'pontos',n:'Bolinhas para carimbar',d:'Carimbe o dedo com tinta ou cole adesivos em cada bolinha.',f:()=>{let c='';const pts=[];for(let r=0;r<5;r++)for(let i=0;i<5;i++){const x=r%2?1040-i*210:200+i*210;pts.push([x,330+r*290])}
  c+=`<path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#ddd" stroke-width="10" stroke-dasharray="20 16"/>`;
  pts.forEach((p,i)=>{c+=`<circle cx="${p[0]}" cy="${p[1]}" r="62" fill="#fff" ${S} stroke-width="6"/>`});
  return PAGE('Bolinhas para carimbar','Um toque de dedo com tinta em cada bolinha',c+G(70,1580,1.2,IC.casa('none'))+G(1060,1580,1.2,IC.estrela('none')))}},
 {k:'arvore',n:'Árvore para enfeitar',d:'Pinte a árvore e carimbe o dedo nas bolinhas.',f:()=>PAGE('Árvore de Natal','Pinte e carimbe o dedo nas bolinhas',G(170,260,9,IC.arvore('none'),1.2)+[[620,470],[540,570],[700,580],[460,720],[620,760],[780,720],[380,860],[540,860],[700,860],[860,860]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="42" fill="#fff" ${S} stroke-width="5"/>`).join('')+G(560,210,1.2,IC.estrela('none')))},
 {k:'peixe',n:'Peixe para colorir',d:'Um peixe grande com bolhas, para giz de cera.',f:()=>PAGE('Peixinho','Pinte o peixe e as bolhas',G(110,420,10,IC.peixe('none'),1)+[[180,330,40],[260,240,28],[320,330,20],[980,1350,46],[1060,1250,30]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" ${S} stroke-width="5"/>`).join(''))},
 {k:'flor',n:'Sol e flor para colorir',d:'Para pintar com dedo, giz ou carimbos de folha.',f:()=>PAGE('Sol e flor','Pinte com o que quiser',G(780,240,3.6,IC.sol('none'),1.6)+G(120,250,3.2,IC.nuvem('none'),1.6)+G(170,640,9,IC.flor('none'),0.9)+`<path d="M60 1560H1180" ${S} stroke-width="6"/>`)},
 {k:'bola',n:'Bola e estrela para colorir',d:'Formas grandes para os primeiros rabiscos.',f:()=>PAGE('Bola e estrela','Rabisque e pinte dentro',G(160,240,6.6,IC.bola('none'),1)+G(300,960,6.6,IC.estrela('none'),1))},
 {k:'mascara',n:'Máscara de carnaval',d:'Molde grande para o adulto recortar e ele decorar.',f:()=>PAGE('Máscara de carnaval','O adulto recorta a máscara e os olhos',G(120,240,10,IC.mascara('none'),.8)+G(120,960,10,IC.mascara('none'),.8))},
 {k:'rotina',n:'Rotina do dia',d:'8 cartões com desenho para mostrar o que vem agora.',f:()=>{const it=[['sol','Acordar'],['prato','Comer'],['bola','Brincar'],['arvore','Passear'],['lua','Soneca'],['gota','Banho'],['escova','Escovar dentes'],['cama','Dormir']],cs=['#ffd23f','#ff9f1c','#ff4d4d','#22b14c','#9b5de5','#2b8cff','#e0457b','#7c4dff'];
  return PAGE('Rotina do dia','Recorte e cole na parede na ordem do seu dia',it.map(([ic,t],i)=>{const x=70+(i%2)*560,y=250+Math.floor(i/2)*350;return CUT(x,y,540,320)+G(x+30,y+60,2,IC[ic](cs[i]))+T(x+375,y+175,t,t.length>10?32:46)}).join(''))}},
 {k:'quadro',n:'Quadro de estrelas',d:'Pinte uma estrela para cada atividade feita na semana.',f:()=>{const d=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
  return PAGE('Quadro de estrelas','Pinte uma estrela para cada brincadeira feita',d.map((t,i)=>{const y=260+i*196;return `<rect x="70" y="${y}" width="1100" height="176" rx="24" fill="${i%2?'#fff':'#fff6d6'}" stroke="#ddd" stroke-width="3"/>`+T(250,y+105,t,46)+[0,1,2,3].map(j=>G(470+j*175,y+18,1.4,IC.estrela('none'))).join('')}).join(''))}}
];

