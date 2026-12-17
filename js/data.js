/* Conteúdo: atividades, temas, músicas e calendário */
/* ---------- dados ---------- */
const AR={
 mov:{n:'Movimento',c:'#f2602b',i:'<circle cx="13" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v5M6 11l4-3 4 1 3 3M11 15l1-6"/>'},
 maos:{n:'Mãos',c:'#c98a00',i:'<path d="M7 12V6a1.5 1.5 0 013 0v5M10 11V4.5a1.5 1.5 0 013 0V11M13 11V5.5a1.5 1.5 0 013 0V12M16 12V8a1.5 1.5 0 013 0v6c0 4-3 7-7 7-3 0-5-2-6-4l-2-4a1.5 1.5 0 012.5-1.5L7 14"/>'},
 fala:{n:'Linguagem',c:'#2f6fde',i:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'},
 sent:{n:'Sensorial',c:'#0f9a91',i:'<path d="M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z"/>'},
 pensar:{n:'Cognitivo',c:'#7c4dff',i:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><circle cx="17" cy="7.5" r="3.5"/><path d="M4 20l3.5-6 3.5 6zM14 14h6v6h-6z"/>'},
 auto:{n:'Autonomia',c:'#e0457b',i:'<path d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z"/>'}
};
const SMALL='Use só objetos maiores que o furo de um rolo de papel higiênico. O que passa por ali pode engasgar.';
const WATER='Nunca deixe ele sozinho perto de água, nem por um minuto: poucos centímetros bastam para afogar. Esvazie a bacia logo depois.';
const SUN='Evite o sol entre 10h e 16h. Protetor, chapéu e água por perto.';

const V={
 sopa:['x5Dm5FcvIOw','Sopa','Palavra Cantada'],pindorama:['jZtoNaeqBpw','Pindorama','Palavra Cantada'],tchibum:['v1Pv9cOy-2s','Tchibum da Cabeça ao Bumbum','Palavra Cantada'],
 pecompe:['EmvwcSr_L5Q','Pé com Pé','Palavra Cantada'],ciranda:['H9fXoZmMHK8','Ciranda dos Bichos','Palavra Cantada'],imitando:['slShEL-N1mA','Imitando os Bichos','Palavra Cantada'],
 rato:['MeDBP8OU6q4','Rato','Palavra Cantada'],fazendinha:['cjONzZPJONc','Fazendinha','Mundo Bita'],fundomar:['iY91JoMWQoM','Fundo do Mar','Mundo Bita'],
 chua:['tyHj0OxckSc','Chuá Tchibum','Mundo Bita'],bombanho:['31iBxkTTAfc','Bom Banho','Mundo Bita'],xic:['cnzgHAIRqmc','Xic, Xic, Xic (escovar os dentes)','Mundo Bita'],
 natal:['eulFsmcNHos','Natal do Bita','Mundo Bita'],papainoel:['J4eaiTrlFQY','Papai Noel','Mundo Bita'],carnaval:['_zxoykFRP08','Hoje é Dia de Carnaval','Palavra Cantada'],
 minhocas:['XGNiN7aa93M','Carnaval das Minhocas','Palavra Cantada'],cores:['EW1Is3BVp5U','Magia das Cores','Mundo Bita'],eu:['GBMQFJXaYLA','Eu','Palavra Cantada'],
 formato:['qAvTDWtxEgU','Cada Coisa Tem Seu Formato','Mundo Bita'],maos:['CaTXgmHyMSk','Lavar as Mãos','Palavra Cantada'],chuva:['cM1Q0Riguew','Chuva Chove','Mundo Bita'],
 borboletinha:['28iW_O5qWfU','Borboletinha','Galinha Pintadinha'],aranha:['MuBgIfBR1kA','Dona Aranha','Galinha Pintadinha'],pintinho:['59GM_xjPhco','Pintinho Amarelinho','Galinha Pintadinha'],
 fomecome:['-G1ozGVDd2I','Fome Come','Palavra Cantada'],safari:['9WFYuIu7BKA','Viajar pelo Safari','Mundo Bita'],boanoite:['6S2LNsA5v1c','Boa Noite','Mundo Bita'],
 bolacha:['l-uNGQgACaM','Bolacha de Água e Sal','Palavra Cantada'],palco:['M71yKfSkyJA','Palco de Brinquedos','Mundo Bita'],canguru:['kG4tIhU9T_4','Pula, Pula, Canguru','Mundo Bita'],
 cavalinho:['MWdxVV8gXPE','Cavalinho Companheiro','Mundo Bita'],roda:['h9DDiQLAVW0','Roda Roda Roda (Caranguejo)','Galinha Pintadinha']
};

const A={};
const add=(id,a,t,min,mat,passos,x={})=>{A[id]={id,a,t,min,mat,passos,...x}};
/* Cores */
add('c1','pensar','Caça às cores',10,['Um cesto ou caixa','Objetos da casa de uma mesma cor'],['Escolha a cor do dia (comece pelo vermelho ou amarelo).','Mostre um objeto e diga: "Olha, vermelho! Vamos achar mais coisas vermelhas?"','Andem juntos pela casa procurando. Quando ele achar, comemore e coloquem no cesto.','No final, tirem um por um nomeando: "a bola vermelha, a meia vermelha".'],{d:'Aos 2 anos é normal ainda não acertar o nome das cores. O que importa agora é perceber o que é igual e o que é diferente.',s:SMALL,v:'cores'});
add('c2','pensar','Cada cor no seu pote',10,['3 potes com papel colorido dentro (vermelho, azul, amarelo)','Objetos grandes dessas cores: blocos, meias enroladas, bichinhos'],['Coloque os potes lado a lado, cada um com sua cor bem visível.','Pegue um objeto e pergunte: "Onde ele mora?" Mostre a resposta nas primeiras vezes.','Deixe ele separar o resto. Se errar, troque o "não" por "esse é azul, olha o pote azul".','Misturem tudo e recomecem. Repetir é a graça.'],{s:SMALL,p:'pares'});
add('c3','sent','Pintura no saquinho',10,['Saco tipo zip grande','Tinta guache atóxica de 2 cores','Fita adesiva larga'],['Coloque uma colherada de cada cor em cantos diferentes do saco.','Tire o ar, feche e reforce o fecho com fita. Cole o saco na mesa ou na janela.','Mostre como apertar e arrastar o dedo. Conte o que acontece: "o amarelo e o azul viraram verde!"','Desenhe uma linha com o dedo e peça para ele imitar.'],{s:'Fique junto o tempo todo. Se o saco furar ou ele morder, troque na hora.'});
add('c4','maos','Carimbo de esponja',15,['Papel grande (kraft ou jornal) preso no chão','Esponja de cozinha cortada em pedaços grandes','Tinta guache atóxica em pratinhos','Roupa velha'],['Prenda o papel no chão com fita para não escorregar.','Mostre como molhar a esponja na tinta e carimbar: "pá!".','Ofereça uma cor por vez e deixe ele explorar.','Para limpar, transforme em brincadeira: lavar as mãos cantando.'],{d:'Se ele não quiser sujar as mãos, tudo bem: prenda a esponja num pregador. A folha de bolinhas (aba Imprimir) serve para carimbar com o dedo.',p:'pontos'});
add('c5','sent','Garrafa calma de cores',10,['Garrafa PET transparente e lisa','Água e um pouco de detergente','Corante alimentício','Glitter grosso (opcional)','Cola quente e fita isolante para a tampa'],['Adulto: encha 3/4 da garrafa com água, pingue o corante e, se quiser, o glitter.','Adulto: cole a tampa e passe fita por cima. Ela não pode abrir.','Ele vira, rola no chão e observa as bolhas e as cores.','Use depois em momentos de choro ou antes da soneca: "vamos olhar o glitter descer?"'],{s:'Montagem só pelo adulto. Confira a tampa a cada uso.'});
add('c6','pensar','Jogo de pares de cores',10,['Cartões de pares (aba Imprimir)','Tesoura (adulto)'],['Imprima e recorte os cartões. Se puder, cubra com fita larga para durar.','Comece com só 2 pares virados para cima. Pegue um e pergunte: "Cadê o outro igual?"','Quando ficar fácil, aumente para 3 e depois 4 pares.','Depois, esconda os cartões pela sala para ele procurar o par.'],{p:'pares'});
add('c7','maos','Rabiscos com giz grosso',10,['Giz de cera grosso','Folha de caminhos (aba Imprimir) ou papel grande'],['Prenda a folha na mesa com fita.','Mostre como segurar o giz e faça um rabisco: "vruum, o carro andou!".','Na folha de caminhos, ele leva o giz da bolinha verde até a figura.','Não espere linhas certinhas. Aos 2 anos, rabiscar já é o treino.'],{p:'tracos'});
/* Natal */
add('n1','maos','Árvore de Natal na parede',15,['Fita crepe ou papel contact','Papéis coloridos ou adesivos grandes'],['Na altura dele, faça um triângulo grande na parede com papel contact, lado colante para fora.','Ofereça papéis coloridos para ele grudar na árvore.','Contem juntos: "uma bola, duas bolas".','Deixe a árvore a semana toda e acrescentem enfeites a cada dia.'],{p:'arvore'});
add('n2','maos','Neve de papel rasgado',10,['Papel de presente usado, jornal ou papel de seda','Um cesto'],['Mostre como rasgar: segure com as duas mãos e puxe para lados opostos.','Rasguem juntos em pedaços e amassem bolinhas.','Joguem para cima: "está nevando!".','Terminem guardando cada bolinha no cesto.'],{s:'Fique de olho para as bolinhas não irem para a boca.'});
add('n3','pensar','Presente surpresa',10,['4 ou 5 brinquedos dele','Jornal ou papel de presente','Pouca fita'],['Embrulhe cada brinquedo com uma camada só.','Entregue um por vez: "O que será que tem aqui?"','Quando abrir, comemore e nomeie: "É o carrinho!"','Na rodada seguinte, ele embrulha algo para você, do jeito dele.'],{d:'Achar o que estava escondido treina memória e paciência.'});
add('n4','sent','Massinha caseira de Natal',20,['2 xícaras de farinha de trigo','1/2 xícara de sal','1 xícara de água morna','2 colheres de sopa de óleo','Corante alimentício verde e vermelho','Cortadores de biscoito'],['Misture farinha e sal. Junte água, óleo e corante e sove até ficar lisa.','Deixe ele ajudar a amassar.','Façam cobrinha, bolinha e furinhos com o dedo. Usem cortadores de estrela e árvore.','Guarde em pote fechado na geladeira; dura alguns dias.'],{s:'Tem bastante sal: provar um pouquinho não faz mal, mas não deixe ele comer.'});
add('n5','mov','Sininho: dança e estátua',10,['Um sino, chocalho ou música no celular'],['Enquanto o sino toca, todo mundo dança.','Quando parar, todo mundo vira estátua.','Exagere na sua estátua para ele imitar e rir.','Depois, ele é quem toca o sino.'],{d:'Parar quando o som para treina autocontrole, que começa a crescer agora.'});
add('n6','auto','Biscoito de Natal juntos',25,['Massa de biscoito simples ou pronta','Cortadores','Avental','Forno (só adulto)'],['Lavem as mãos juntos antes de começar.','Ele despeja ingredientes já medidos e mexe.','Ele aperta o cortador na massa aberta; você passa para a forma.','Forno é só com adulto. Enquanto assa, ele limpa a mesa com paninho.'],{s:'Massa crua com ovo não é para provar.'});
add('n7','sent','Cabaninha de luzes',15,['Lençol e cadeiras','Lanterna'],['Monte uma cabana com o lençol por cima das cadeiras.','Entrem com a lanterna e apaguem a luz.','Iluminem bichinhos e objetos: "cadê o urso? achou!"','Olhem as luzes de Natal de longe, de dentro da cabana.'],{s:'Pisca-pisca e fios sempre fora do alcance: esquentam e podem dar choque.',v:'boanoite'});
/* Música */
add('m1','sent','Chocalhos de garrafinha',15,['3 garrafinhas PET pequenas','Arroz, feijão e macarrão','Cola quente e fita'],['Adulto enche cada garrafinha com um material, cola e passa fita na tampa.','Sacudam uma por vez. Qual faz barulho forte? Qual faz fraquinho?','Toquem rápido e devagar, alto e baixinho.','Usem os chocalhos com a música do dia.'],{s:'Tampa colada e com fita. Grãos soltos podem engasgar.'});
add('m2','mov','Bandinha de panela',10,['Panelas, tampas e potes','Colheres de pau'],['Espalhe os "instrumentos" no chão da cozinha.','Toquem juntos e comparem: a panela grande soa diferente da pequena?','Brinquem de forte e fraquinho: você toca, ele imita.','Terminem com uma marcha pela casa.'],{d:'Se o barulho cansar, troque por colheres de silicone.',v:'pindorama'});
add('m3','fala','Que som é esse?',10,['Celular para gravar'],['Grave sons da casa: torneira, campainha, liquidificador, porta, cachorro.','Toque um por vez e pergunte: "O que faz esse barulho?"','Corram juntos até o lugar do som.','Imitem os sons com a boca.']);
add('m4','mov','Fitas para dançar',10,['Tiras de papel crepom ou fitas de 40 cm presas num pregador'],['Prenda 2 ou 3 fitas em cada pregador.','Coloque uma música e mostre: girar, balançar para cima e para baixo.','Brinquem de vento forte e vento fraquinho.','Guardem as fitas no final.'],{s:'Fitas curtas e com supervisão. Nada de fita ou cordão em volta do pescoço.'});
add('m5','maos','Festa do confete',10,['Papel colorido','Furador ou tesoura (adulto)','Uma bacia'],['Rasguem papel colorido em pedacinhos (o adulto pode usar furador).','Coloquem tudo numa bacia: ele mexe, enche potes e despeja.','Na contagem "3, 2, 1, feliz ano novo!" joguem para cima.','Varram juntos: ele segura a pazinha.'],{s:'Confete não vai para a boca.'});
add('m6','fala','Música no corpo',10,['Só vocês dois'],['Bata palmas num ritmo simples: tum, tum, tum.','Troque: barriga, pernas, pés.','Faça um ritmo curto e peça para ele repetir.','Cantem uma música conhecida marcando o ritmo com palmas.'],{v:'pecompe'});
/* Água */
add('a1','auto','Lavanderia dos brinquedos',15,['Bacia com pouca água','Esponja e um pingo de sabão neutro','Brinquedos de plástico','Pano para secar'],['Faça no quintal ou no box, com toalha embaixo.','Ele ensaboa, enxágua e seca cada brinquedo.','Nomeie: "molhado", "seco", "espuma", "limpo".','Esvazie a bacia logo que terminar.'],{s:WATER});
add('a2','pensar','Afunda ou boia?',15,['Bacia com água','Objetos grandes: bola, colher de metal, pote, pedra grande, folha, esponja'],['Pegue um objeto e pergunte: "Será que afunda ou boia?"','Ele solta na água. Digam juntos: "afundou!" ou "boiou!"','Separem em dois montes fora da água.','Encham um pote de água e vejam ele afundar.'],{s:WATER+' '+SMALL});
add('a3','maos','Transferir água',15,['2 bacias ou potes','Esponja, copinho, concha e funil'],['Uma bacia com água, outra vazia.','Mostre como apertar a esponja na bacia vazia.','Experimentem copo, concha e funil.','Desafio: encher o pote até uma marca de fita.'],{s:WATER});
add('a4','sent','Pintar com água',15,['Balde com pouca água','Pincel grande ou rolinho de pintura'],['Vão para o quintal, varanda ou calçada.','Ele "pinta" a parede, o chão ou o muro com água.','Observem a pintura sumir quando seca.','Desenhe um círculo com giz para ele pintar dentro.'],{s:WATER+' '+SUN});
add('a5','sent','Gelo colorido',15,['Potes de margarina','Água com corante ou suco','Bandeja'],['Na véspera, congele água colorida em potes grandes (não em cubinhos).','Desenforme na bandeja e deixe ele tocar: "gelado!".','Jogue água morna com um copinho e vejam derreter.','Outra vez, congele um bichinho dentro para ele resgatar.'],{s:'Só blocos grandes: cubinhos de gelo podem engasgar.'});
add('a6','maos','Pescaria na bacia',15,['Bacia com água','Brinquedos que boiam','Coador ou concha'],['Solte os brinquedos na água.','Ele pesca com o coador e põe num pote fora da bacia.','Contem os peixes pescados.','Peça cores: "pesca o amarelo".'],{s:WATER,p:'peixe',v:'fundomar'});
add('a7','fala','Banho da boneca',10,['Boneca ou bicho de plástico','Bacia com água','Toalhinha'],['Ele dá banho na boneca.','Pergunte: "Cadê a barriga? Agora lava o pé!"','Sequem e "vistam" com um paninho.','Coloquem para dormir com uma canção.'],{s:WATER,v:'bombanho'});
/* Bichos */
add('b1','mov','Imitando os bichos',10,['Espaço livre'],['Ande como pato, pule como sapo, rasteje como cobra, galope como cavalo.','Façam o som de cada bicho.','Diga um bicho e ele mostra como anda.','Coloque a música e sigam os bichos dela.'],{v:'imitando'});
add('b2','fala','Fazendinha de caixa',15,['Caixa de sapato','Bichinhos de brinquedo grandes'],['Transformem a caixa em curral.','Cada bicho entra fazendo seu som: "o porco faz..." e espere ele completar.','Deem comida de mentirinha: "o cavalo está com fome".','Usem palavras de lugar: dentro, fora, em cima.'],{s:SMALL,v:'fazendinha'});
add('b3','sent','Bichos na massinha',15,['Massinha caseira ou comprada','Bichinhos de plástico'],['Abra a massinha como um chão.','Faça os bichos "andarem" deixando pegadas.','Ele adivinha de qual bicho é a pegada.','Depois ele esconde um bicho na massinha para você achar.']);
add('b4','maos','Resgate dos bichinhos',10,['Bichinhos de brinquedo','Fita crepe','Forma ou bandeja'],['Prenda os bichos na forma com tiras de fita cruzadas.','"Os bichos estão presos! Vamos salvar?"','Ele puxa as fitas. Deixe uma pontinha dobrada para facilitar.','Cada bicho salvo ganha um viva.'],{d:'Puxar fita fortalece a pinça (polegar e indicador), que depois segura o lápis.'});
add('b5','mov','Monstro come-meias',10,['Caixa de papelão com boca recortada','Meias enroladas em bolas'],['Desenhe olhos na caixa e recorte uma boca grande.','Ele joga as meias na boca do monstro, de perto e depois de longe.','Faça o monstro falar: "Nhac! Quero mais!"','Contem as meias quando o monstro devolver tudo.']);
add('b6','fala','Livro dos bichos',10,['Livro ou revista com animais, ou fotos no celular'],['Sentem juntos e deixe ele virar as páginas.','Pergunte "Cadê o gato?" e deixe ele apontar.','Depois pergunte "O que é isso?" e espere uns segundos.','Repita o que ele disser com uma palavra a mais: "au au" vira "o cachorro faz au au".'],{v:'safari'});
add('b7','pensar','Esconde-esconde de bichinhos',10,['3 ou 4 bichos de pelúcia'],['Esconda os bichos pela sala com uma parte aparecendo.','Pergunte: "Cadê o urso?" e procurem juntos.','A cada rodada, esconda um pouco melhor.','Troquem: ele esconde e você procura.'],{v:'ciranda'});
/* Formas */
add('f1','pensar','Caixa de encaixe',15,['Caixa de sapato com tampa','Bolas de meia','Blocos ou tampas de pote grandes'],['Adulto recorta na tampa um buraco redondo e uma fenda comprida.','Ele descobre o que passa em cada buraco.','Abram a caixa: "Sumiu? Olha aqui!"','Quando dominar, acrescente um buraco quadrado.'],{s:SMALL});
add('f2','mov','Formas no chão',10,['Fita crepe'],['Faça no chão um círculo, um quadrado e um triângulo grandes.','Comandos: "pula no círculo", "senta no quadrado", "anda em volta do triângulo".','Diga o nome da forma sempre que ele entrar nela.','Coloquem bichinhos dentro de cada forma.'],{v:'formato'});
add('f3','pensar','Grande e pequeno',10,['Pares de objetos de tamanhos diferentes (seu sapato e o dele, colher grande e pequena)','2 cestos'],['Mostre um par: "Esse é grande, esse é pequeno."','Coloque um cesto grande e um pequeno.','Ele decide onde vai cada objeto.','Fale grosso para o grande e fininho para o pequeno.'],{p:'tamanhos'});
add('f4','maos','Torre de potes',10,['Potes plásticos de tamanhos diferentes'],['Empilhem os potes virados para baixo.','Ele derruba. Comemorem!','Agora encaixem um dentro do outro, do maior para o menor.','Contem quantos ficaram de pé.']);
add('f5','pensar','Encaixe de sombras',10,['Folha de sombras (aba Imprimir)','Tesoura (adulto)'],['Imprima e recorte as formas coloridas da parte de baixo.','Ele coloca cada forma em cima da sombra igual.','Nomeiem: círculo, quadrado, triângulo, coração.','Para facilitar, comece com só 2 formas.'],{p:'formas'});
add('f6','mov','Túnel de caixa',10,['Caixa grande aberta dos dois lados, ou cadeiras com lençol'],['Monte o túnel no chão.','Ele engatinha de um lado ao outro. Espere do outro lado com "achou!".','Role uma bola pelo túnel para ele buscar.','Usem as palavras dentro, fora, embaixo, em cima.']);
/* Natureza */
add('z1','sent','Passeio de coleta',20,['Saquinho ou cesto','Protetor solar, chapéu e água'],['Saiam antes das 10h ou depois das 16h.','Coletem folhas, flores caídas, gravetos e pedras grandes.','Nomeiem as texturas: liso, áspero, macio.','Em casa, separem o que acharam em montinhos.'],{s:'Nada na boca. Evite plantas que você não conhece (comigo-ninguém-pode, por exemplo, é tóxica). Lavem as mãos depois.'});
add('z2','pensar','Feijão no algodão',10,['Copo transparente','Algodão','3 grãos de feijão'],['Ele coloca o algodão no copo.','Entregue um grão por vez para ele pôr em cima.','Molhem o algodão sem encharcar e deixem perto da janela.','Todo dia, olhem juntos e reguem. Em poucos dias aparece a raiz.'],{s:'Feijão é pequeno: entregue um grão por vez e guarde o pacote longe.'});
add('z3','maos','Quadro de folhas',15,['Papel contact','Fita crepe','Folhas e flores do passeio'],['Prenda o contact na mesa com o lado colante para cima.','Ele cola folhas e flores onde quiser.','Cubra com outro pedaço de contact e pendure na janela.','Olhem a luz passando pelas folhas.']);
add('z4','sent','Pintura com a natureza',15,['Gravetos, folhas e flores','Tinta guache','Folha de colorir da flor (aba Imprimir)'],['Use graveto como pincel e folha como carimbo.','Comparem: qual deixa marca grossa? Qual fininha?','Pintem a folha de colorir só com coisas da natureza.','Lavem tudo juntos no final.'],{p:'flor'});
add('z5','sent','Cozinha de lama',20,['Terra ou areia','Água','Panelas e colheres velhas'],['Num canto do quintal, misturem terra e água.','Façam "bolo de lama" e "sopa de folhas".','Ele serve você; você agradece e finge comer.','Terminem com banho de mangueira.'],{s:'Lama não vai para a boca. Lave bem mãos e unhas depois. '+SUN,v:'sopa'});
add('z6','pensar','Safári no quintal',15,['Lupa','Binóculo de 2 rolos de papel higiênico colados'],['Façam o binóculo juntos.','Procurem formigas, passarinhos, borboletas e nuvens.','Olhem de perto com a lupa: uma folha, a pele da mão, uma pedra.','Conte o que ele viu: "você achou uma formiga pequenininha!"'],{s:'Olhar sem tocar nos insetos. Lupa nunca parada no sol: pode queimar.',v:'borboletinha'});
/* Corpo */
add('e1','fala','Meu tamanho no papel',15,['Papel kraft grande','Giz de cera ou canetinha'],['Ele deita no papel e você contorna o corpo dele.','Ele pinta o boneco do jeito que quiser.','Nomeiem as partes: cabeça, barriga, mão, pé.','Pendurem na parede e comparem com o seu tamanho.'],{v:'eu'});
add('e2','fala','Caretas no espelho',10,['Espelho'],['Sentem na frente do espelho.','Faça caras: feliz, triste, bravo, assustado. Diga o nome de cada uma.','Ele imita. "Como fica a cara de bravo?"','Lembrem juntos: "Quando a torre caiu, você ficou bravo."'],{d:'Dar nome às emoções ajuda a criança a passar pelas birras.'});
add('e3','mov','Cabeça, ombro, joelho e pé',5,['Você cantando'],['Cantem tocando cada parte do corpo.','Na segunda vez, mais rápido. Na terceira, bem devagar.','Troquem as partes: barriga, nariz, orelha.','Ele "ensina" a música para um bichinho.']);
add('e4','sent','Massagem com rimas',10,['Creme hidratante'],['Depois do banho, massageie pés e mãos.','Diga "Dedo mindinho, seu vizinho, pai de todos, fura-bolo, mata-piolho" tocando cada dedo.','Desenhe com o dedo nas costas dele: uma bola, uma chuva.','Pergunte onde ele quer mais massagem.']);
add('e5','auto','Eu me visto',10,['Meias, chinelo, chapéu, short de elástico'],['Comece pelo mais fácil: tirar meias e chapéu.','Mostre como puxar o short pelo elástico.','Deixe escolher entre 2 camisetas: "azul ou vermelha?"','Dê tempo. Ajude só no final do movimento, para ele sentir que conseguiu.']);
add('e6','sent','Pegadas e mãozinhas',15,['Tinta guache atóxica','Papel','Bacia com água para lavar'],['Pinte a sola do pé dele com pincel (faz cócegas!).','Ele pisa no papel. Façam a mão também.','Carimbe a sua mão do lado para comparar.','Escreva a data: é uma lembrança destas férias.']);
add('e7','mov','Circuito pela casa',15,['Almofadas, uma cadeira, fita crepe, cesto e bola'],['Monte: pular nas almofadas, passar por baixo da cadeira, andar na linha de fita, jogar a bola no cesto.','Faça você primeiro.','Ele faz o percurso; comemorem no final.','Mude a ordem no dia seguinte.'],{s:'Tire do caminho móveis com quinas e tapetes que escorregam.'});
/* Carnaval */
add('k1','maos','Máscara de carnaval',20,['Molde de máscara (aba Imprimir) ou prato de papel','Cola branca','Papel picado e adesivos grandes','Palito de sorvete','Tesoura (adulto)'],['Adulto recorta a máscara e os furos dos olhos.','Espalhe cola e ele gruda papel picado e adesivos.','Cole um palito de sorvete do lado para segurar.','Desfilem na frente do espelho.'],{s:'Use palito, não elástico, e nada de lantejoula pequena solta.',p:'mascara'});
add('k2','mov','Bloquinho em casa',15,['Chocalhos, panelas, fitas','Música de carnaval'],['Cada um pega um instrumento e uma fantasia.','Desfilem pela casa como bloco de rua.','Façam paradas: estátua, pular, rodar.','Terminem com água fresquinha e descanso.'],{v:'carnaval'});
add('k3','maos','Chocalho de rolo',15,['Rolo de papel higiênico','Papel e fita para fechar as pontas','Arroz','Papel colorido'],['Adulto fecha uma ponta, coloca arroz e fecha a outra com bastante fita.','Ele decora com papel colorido, rabiscos e adesivos.','Toquem junto com as marchinhas.','Comparem com o chocalho de garrafinha.'],{s:'Pontas bem fechadas. Grãos soltos podem engasgar.',v:'minhocas'});
add('k4','fala','Baú de fantasias',15,['Caixa com chapéus, lenços, óculos sem lente, bolsas'],['Abram o baú juntos.','Vistam e brinquem de ser: "Agora eu sou bombeiro!"','Narre o que ele faz e pergunte: "Para onde o bombeiro vai?"','Tirem fotos para mostrar à família.'],{s:'Sem cordões compridos e sem peças pequenas.'});
add('k5','maos','Mural de confete',15,['Papel contact','Confete grande ou papel picado'],['Prenda o contact na parede com o lado colante para fora.','Ele cola confete e pedacinhos de serpentina.','Contem: "um azul, dois azuis".','Desenhe uma máscara com canetinha para ele preencher.'],{s:'Confete não vai para a boca.',p:'pontos'});
add('k6','mov','Trenzinho',10,['Música animada'],['Formem um trem: ele segura na sua cintura.','O trem passa por túneis (mesa), sobe ladeira (almofada), para na estação.','Façam "piuí!" a cada parada.','Deixe ele ser o maquinista.'],{v:'rato'});

/* Movimento (rodízio) */
add('v1','mov','Pista de almofadas',10,['Almofadas e travesseiros'],['Espalhe almofadas formando um caminho.','Ele sobe, desce, pula e rola.','Segure a mão nas primeiras vezes.','Contem os passos.'],{s:'Longe de quinas e janelas.'});
add('v2','mov','Gol de caixa',10,['Caixa grande deitada','Bola leve'],['A caixa vira gol.','Ele chuta de perto, depois de mais longe.','Troquem: você chuta e ele é goleiro.','Gritem "gol!" juntos.']);
add('v3','mov','Andar na linha',5,['Fita crepe'],['Faça uma linha reta no chão, depois uma em zigue-zague.','Ele anda em cima, como equilibrista.','Experimentem de lado e de costas.','Um bichinho no final é o prêmio.']);
add('v4','mov','Rolinho de cobertor',10,['Cobertor ou colchonete'],['Ele deita na ponta do cobertor.','Enrole devagar até os ombros.','Desenrole e ele rola até o fim.','Depois ele rola sozinho no colchonete.'],{s:'O rosto e a cabeça ficam sempre de fora.'});
add('v5','mov','Caça às bolhas',10,['Bolhas de sabão'],['Sopre bolhas e ele corre para estourar.','Estourem com o dedo, com o pé, com palmas.','Bolhas lá no alto: ele pula.','Deixe ele tentar soprar.'],{s:'Líquido de bolha não é para beber: o pote fica com você.'});
add('v6','mov','Pulo de dois pés',10,['Fita crepe ou almofadas'],['Faça linhas no chão.','Mostre o pulo com os dois pés juntos.','Pulem como sapo e como canguru.','Segure as duas mãos dele no começo.'],{v:'canguru'});
add('v7','mov','Empurra caixa',10,['Caixa com alguns livros dentro'],['Ele empurra a caixa pela sala.','Coloque um bichinho dentro para passear.','Façam entregas: levar a caixa até o quarto.','Puxar a caixa também vale.'],{d:'Empurrar e carregar peso acalma e organiza o corpo.'});
add('v8','mov','Basquete de meias',10,['Meias enroladas','Cesto de roupa'],['Coloque o cesto a um passo de distância.','Ele arremessa as meias.','Afaste o cesto aos poucos.','Arremessem com uma mão, depois com a outra.']);
add('v9','mov','Ioga dos bichos',10,['Tapete ou toalha'],['Gato: de quatro, costas arredondadas.','Cachorro: mãos e pés no chão, bumbum para cima.','Árvore: um pé levantado, segurando sua mão.','Terminem deitados: respira fundo como um balão.']);
add('v10','mov','Pega-pega devagarinho',10,['Espaço livre'],['Você corre devagar e ele te pega.','Troquem: você pega e ele foge.','Brinquem de câmera lenta e de super-rápido.','Abraço de prêmio quando pegar.'],{v:'cavalinho'});
add('v11','mov','Parquinho cedinho',30,['Protetor, água e chapéu','Baldinho e pá'],['Vão antes das 10h.','Escorregador baixo, balanço com apoio, areia.','Ele sobe escadas segurando o corrimão.','Brinquem de encher e virar o baldinho.'],{s:'Confira se o escorregador não está quente do sol. Fique a um braço de distância.'});
/* Linguagem (rodízio) */
add('l1','fala','Leitura com perguntas',10,['Um livro com figuras'],['Ele escolhe o livro.','Aponte e pergunte: "O que é isso?" Espere 5 segundos.','Repita o que ele disser com uma palavra a mais.','Leiam o mesmo livro muitas vezes: ele vai começar a completar.']);
add('l2','fala','Sacola misteriosa',10,['Sacola de pano','5 objetos conhecidos: escova, colher, bola, carrinho, meia'],['Coloque os objetos na sacola.','Ele tira um e você diz: "É a colher! A colher serve para comer."','Depois peça: "Me dá a bola".','Esconda um e pergunte o que falta.']);
add('l3','fala','Alô, quem fala?',10,['Telefone de brinquedo ou um bloco'],['Finja ligar para alguém da família.','Passe o telefone: "É a vovó, quer falar com você!"','Perguntas simples: "O que você comeu?"','Deixe ele ligar para você.']);
add('l4','fala','Música com pausa',5,['Você cantando'],['Cante uma música que ele conhece.','Pare antes da última palavra: "Brilha, brilha, estrelinha, quero ver você..."','Espere ele completar e comemore.','Troque de música e repita.']);
add('l5','fala','Álbum da família',10,['Fotos no celular ou impressas'],['Mostre fotos de pessoas da família.','Pergunte: "Quem é esse?"','Conte uma frase sobre cada um: "A vovó faz bolo."','Mostre fotos dele bebê e conte como ele era.']);
add('l6','fala','Narrador do dia',10,['Uma tarefa comum'],['Durante a tarefa, narre: "Agora você está pegando o copo."','Use frases curtas, de 2 a 4 palavras.','Pare e deixe espaço para ele falar.','Fale de você também: "O papai está cortando a fruta."']);
add('l7','fala','Fantoche de meia',10,['Meia velha','Canetinha'],['Desenhe olhos na meia e vista na mão.','O fantoche conversa e faz perguntas.','Ele erra de propósito: "Isso é uma banana?" (é uma bola).','Ofereça a meia para ele fazer o fantoche falar.']);
add('l8','fala','Missão em dois passos',5,['Objetos da casa'],['Dê ordens de 2 partes: "Pega o urso e coloca na cama."','Mostre com gestos se precisar.','Comemore cada missão cumprida.','Aos poucos, tente sem gestos.']);
add('l9','fala','História com brinquedos',10,['3 brinquedos'],['Escolham 3 personagens.','Conte uma história curta: o urso estava com fome, foi na casa do pato...','Pergunte: "E agora, o que acontece?"','Recontem outro dia, com a ajuda dele.']);
add('l10','fala','Parlendas',5,['Você'],['Ensine uma por semana: "Serra, serra, serrador", "Um, dois, feijão com arroz", "Janela, janelinha".','Façam os gestos juntos.','Repitam no carro, no banho, na fila.','Pare no final para ele completar.']);
/* Autonomia (rodízio) */
add('u1','auto','Guardar com música',5,['Caixas abertas e baixas'],['Cante sempre a mesma música na hora de guardar.','Uma tarefa por vez: "Os carros vão para a caixa."','Faça junto e agradeça.','Caixas baixas e abertas facilitam guardar sozinho.'],{p:'rotina'});
add('u2','auto','Ajudante da mesa',5,['Guardanapos e colheres'],['Ele leva guardanapos e colheres para a mesa.','Peça para contar os pratos.','Depois de comer, ele leva o próprio prato para a pia.','Agradeça pela ajuda.'],{v:'fomecome'});
add('u3','auto','Lavar as mãos sozinho',5,['Banquinho firme','Sabonete'],['Banquinho firme na pia.','Molhar, sabão, esfregar cantando, enxaguar, secar.','Use a música Lavar as Mãos.','Antes de comer e depois de brincar.'],{s:'Fique ao lado enquanto ele usa o banquinho.',v:'maos'});
add('u4','auto','Escovar os dentes',5,['Escova infantil','Creme dental com flúor'],['Pasta do tamanho de um grão de arroz cru.','Ele escova primeiro, do jeito dele.','Você termina, caprichando nos dentes de trás.','Use a música do Bita.'],{v:'xic'});
add('u5','auto','Copo aberto',5,['Copo pequeno','Jarrinha com pouca água','Pano'],['Ofereça água num copo pequeno com pouca água.','Ele segura com as duas mãos.','Deixe ele servir da jarrinha.','Se derramar, ele mesmo seca com o pano.'],{v:'bolacha'});
add('u6','auto','Tirar e guardar sapatos',5,['Cesta na porta'],['Ao chegar em casa, ele tira os sapatos.','Mostre o lugar deles.','Brinquem de achar o par.','Elogie o esforço, não só o resultado.']);
add('u7','auto','Roupa suja no cesto',5,['Cesto de roupa'],['Depois do banho, ele leva a roupa ao cesto.','Separem: meias aqui, camisetas ali.','Ele ajuda a tirar roupas da máquina.','Ensine o nome de cada peça.'],{v:'tchibum'});
add('u8','auto','Ajudante de cozinha',10,['Bacia, frutas, folhas de alface, garfo'],['Lavem frutas juntos na bacia.','Ele rasga folhas de alface e põe no prato.','Amassar banana com garfo é ótimo.','Agradeça: "Você ajudou a fazer o almoço!"'],{s:'Fogão, facas e panelas quentes só com adulto e longe dele.'});
add('u9','auto','Escolher entre dois',5,['Duas opções boas'],['Ofereça duas opções: "Banana ou maçã?"','Respeite a escolha.','Use em momentos de resistência: "Vai para o banho andando ou no colo?"','Escolher dá sensação de controle e diminui birras.']);
add('u10','auto','Cuidar de uma planta',5,['Regador pequeno','Uma planta não tóxica'],['Escolham uma planta que seja dele.','Todo dia ele rega com o regadorzinho.','Limpem as folhas com pano úmido.','Procurem folhas novas.'],{v:'chuva'});

const MOV=['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11'];
const FALA=['l1','l2','l3','l4','l5','l6','l7','l8','l9','l10'];
const AUT=['u1','u2','u3','u4','u5','u6','u7','u8','u9','u10'];
const W=[
 {n:'Cores',ini:'2026-12-17',c:'#ff5d5d',acts:['c1','c3','c2','c4','c5','c6','c7'],songs:['cores','palco','formato','cores']},
 {n:'Natal',ini:'2026-12-21',c:'#1f9d55',acts:['n2','n1','n5','n4','n6','n3','n7'],songs:['natal','papainoel','natal','papainoel']},
 {n:'Música e barulhinhos',ini:'2026-12-28',c:'#7c4dff',acts:['m1','m2','m3','m6','m5','m4','c7'],songs:['pindorama','rato','bolacha','pecompe']},
 {n:'Água',ini:'2027-01-04',c:'#2b8cff',acts:['a3','a2','a4','a6','a1','a5','a7'],songs:['tchibum','chua','fundomar','bombanho']},
 {n:'Bichos',ini:'2027-01-11',c:'#c7791c',acts:['b1','b4','b2','b5','b3','b7','b6'],songs:['fazendinha','ciranda','imitando','safari','pintinho']},
 {n:'Formas e tamanhos',ini:'2027-01-18',c:'#ff9f1c',acts:['f2','f4','f1','f3','f5','f6','c6'],songs:['formato','roda','canguru','cavalinho']},
 {n:'Natureza',ini:'2027-01-25',c:'#3aa655',acts:['z1','z2','z3','z6','z4','z5','a4'],songs:['chuva','borboletinha','aranha','fomecome']},
 {n:'Meu corpo',ini:'2027-02-01',c:'#e0457b',acts:['e3','e2','e1','e7','e5','e4','e6'],songs:['eu','pecompe','maos','xic','sopa']},
 {n:'Carnaval',ini:'2027-02-08',c:'#ffb800',acts:['k2','k1','k6','k3','k4','k5','m4'],songs:['carnaval','minhocas','carnaval','rato']},
 {n:'As favoritas',ini:'2027-02-15',c:'#2f6fde',acts:['c3','a4','b1','f6','z5','e1','k2'],songs:['imitando','tchibum','fazendinha','carnaval','pindorama']}
];
const NOTE={
 '2026-12-17':'Primeiro dia! Comece leve. Não precisa fazer as quatro: se ele quiser repetir uma, deixe.',
 '2026-12-24':'Véspera de Natal: se o dia estiver corrido, faça só a atividade do tema e a música.',
 '2026-12-25':'Natal é dia de família. Deixe ele brincar com os presentes e com as caixas, que muitas vezes fazem mais sucesso.',
 '2026-12-31':'Réveillon: fogos assustam muitas crianças pequenas. Fique num cômodo mais fechado na hora dos fogos e mantenha o sono no horário que der.',
 '2027-01-01':'Ano novo: dia preguiçoso vale. Escolha uma atividade só.',
 '2027-01-04':'Semana da água: todas as brincadeiras com água são com um adulto do lado, o tempo todo.',
 '2027-02-08':'Semana de Carnaval: música alta só por pouco tempo, ouvidos pequenos são sensíveis.',
 '2027-02-09':'Terça de Carnaval: bloquinho em casa!',
 '2027-02-15':'Semana das favoritas: repita as que ele mais gostou. Repetir é como crianças de 2 anos aprendem.'
};
const SLOT=['Atividade do tema','Movimento','Conversa e linguagem','Eu consigo sozinho'];

/* ---------- datas ---------- */
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const START=pd('2026-12-17'),END=pd('2027-02-21');
const DAYS=[];
for(let d=new Date(START);d<=END;d.setDate(d.getDate()+1))DAYS.push(fd(d));
const DS=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const MS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const wkOf=k=>{let w=0;W.forEach((x,i)=>{if(x.ini<=k)w=i});return w};
const PLAN={};
DAYS.forEach((k,g)=>{
 const wi=wkOf(k),w=W[wi],j=Math.round((pd(k)-pd(w.ini))/864e5);
 PLAN[k]={k,g,wi,j,ids:[w.acts[j%w.acts.length],MOV[g%MOV.length],FALA[g%FALA.length],AUT[g%AUT.length]],song:w.songs[j%w.songs.length]};
});
const USED={};
DAYS.forEach(k=>PLAN[k].ids.forEach(id=>(USED[id]=USED[id]||[]).push(k)));
const todayK=()=>{const t=fd(new Date());return t<DAYS[0]?DAYS[0]:t>DAYS[DAYS.length-1]?DAYS[DAYS.length-1]:t};
const longD=k=>{const d=pd(k);return DS[d.getDay()][0].toUpperCase()+DS[d.getDay()].slice(1)+', '+d.getDate()+' de '+MS[d.getMonth()]};
const shortD=k=>{const d=pd(k);return d.getDate()+'/'+String(d.getMonth()+1).padStart(2,'0')};

