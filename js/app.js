/* Férias de brincar: interface. Usa A, AR, V, W, PLAN, DAYS etc. de data.js e PR, IC de printables.js */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SV = (p, extra='') => `<svg viewBox="0 0 24 24" ${extra}>${p}</svg>`;
const I = {
  play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  heart:'<path d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z"/>',
  swap:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
  chev:'<path d="M6 9l6 6 6-6"/>',
  print:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  left:'<path d="M15 5l-7 7 7 7"/>', right:'<path d="M9 5l7 7-7 7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'
};
const icon = (k, cls='') => SV(I[k], `class="${cls}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`);
const areaIco = a => SV(AR[a].i);
IC.nota = f => `<path d="M38 74V22L80 14V64" fill="none" stroke="#1d1b2f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="28" cy="76" rx="12" ry="9" fill="${f}" stroke="#1d1b2f" stroke-width="4"/><ellipse cx="70" cy="66" rx="12" ry="9" fill="${f}" stroke="#1d1b2f" stroke-width="4"/>`;
const THEME_ART = [['bola','#ff4d4d'],['arvore','#22b14c'],['nota','#ffd23f'],['peixe','#7cc6ff'],['peixe','#ffb84d'],['estrela','#ffd23f'],['flor','#ff8fb1'],['coracao','#ff5d8f'],['mascara','#ffd23f'],['estrela','#ffffff']];
const THEME_TXT = ['Separar, achar e misturar cores.','Rasgar, embrulhar e enfeitar.','Fazer barulho, ritmo e dançar.','Despejar, boiar, afundar e molhar.','Imitar, cuidar e procurar bichos.','Grande, pequeno, redondo e quadrado.','Coletar, plantar e observar.','Nomear partes do corpo e emoções.','Máscara, chocalho e bloquinho em casa.','Repetir as que ele mais gostou.'];
const art = (wi, size=100) => { const [k,c]=THEME_ART[wi]; return `<svg viewBox="0 0 100 100" width="${size}" height="${size}">${IC[k](c)}</svg>`; };
const yt = k => 'https://www.youtube.com/watch?v=' + V[k][0];

/* ---------- estado (fica no aparelho) ---------- */
const KEY = 'fdb:v1';
const blank = () => ({ nome:'', done:{}, nota:{}, fav:{}, swap:{}, gostou:{}, ok:false });
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Não consegui salvar neste aparelho.'); } };

const ids = k => PLAN[k].ids.map((id, i) => S.swap[k + '|' + i] || id);
const isDone = (k, id) => !!(S.done[k] && S.done[k][id]);
const doneN = k => ids(k).filter(id => isDone(k, id)).length;
const nome = () => S.nome.trim();
const ele = () => nome() || 'ele';

/* ---------- datas ---------- */
const realToday = () => fd(new Date());
let view = 'hoje', cur = todayK(), tab = 'atividades', q = '', fa = '';

/* ---------- toast e confete ---------- */
let tt;
function toast(m) { const t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 2800); }
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'), dpr = devicePixelRatio || 1; c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
  const cols = ['#ff5d5d','#ffd23f','#2f6fde','#1f9d55','#ff9f1c','#7c4dff'];
  const ps = Array.from({length: 90}, () => ({ x: innerWidth / 2, y: innerHeight * .55, vx: (Math.random() - .5) * 12, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, c: cols[Math.random() * 6 | 0], a: Math.random() * 6 }));
  let f = 0; (function tick() { x.clearRect(0, 0, innerWidth, innerHeight); ps.forEach(p => { p.vy += .45; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }); if (++f < 90) requestAnimationFrame(tick); else c.remove(); })();
}

/* ---------- cabeçalho ---------- */
function ringSvg(n) { const L = 2 * Math.PI * 8; return `<svg class="ring" viewBox="0 0 22 22"><circle class="bgc" cx="11" cy="11" r="8"/><circle class="fg" cx="11" cy="11" r="8" stroke-dasharray="${L * n / 4} ${L}"/></svg>`; }
function header() {
  const hd = $('hd');
  if (view !== 'hoje') {
    const T = { calendario: ['Calendário', 'Dez semanas, um tema por semana'], explorar: ['Explorar', 'Todas as brincadeiras e músicas'], imprimir: ['Para imprimir', 'Folhas A4 prontas para baixar'], mais: ['Progresso', nome() ? 'As férias de ' + esc(nome()) + ' até agora' : 'As férias até agora'] }[view];
    hd.innerHTML = `<p class="brand"><span>Férias de brincar</span></p><h1 class="hello">${T[0]}</h1><p class="sub">${T[1]}</p>`;
    return;
  }
  const i = DAYS.indexOf(cur), w = W[PLAN[cur].wi], t = realToday();
  const rel = cur === t ? 'Hoje' : cur === fd(new Date(Date.now() + 864e5)) ? 'Amanhã' : cur === fd(new Date(Date.now() - 864e5)) ? 'Ontem' : '';
  const strip = DAYS.slice(Math.max(0, i - 10), Math.min(DAYS.length, i + 11)).map(k => {
    const d = pd(k);
    return `<a class="dy${k === t ? ' today' : ''}" href="#dia-${k}" ${k === cur ? 'aria-current="date"' : ''} aria-label="${longD(k)}"><small>${DS[d.getDay()].slice(0, 3)}</small><b>${d.getDate()}</b>${ringSvg(doneN(k))}</a>`;
  }).join('');
  hd.innerHTML = `<p class="brand"><span>${rel ? rel + ' · ' : ''}dia ${i + 1} de ${DAYS.length}</span>
   <span class="row"><button id="prev" aria-label="Dia anterior" ${i ? '' : 'disabled'}>${icon('left')}</button><button id="next" aria-label="Próximo dia" ${i < DAYS.length - 1 ? '' : 'disabled'}>${icon('right')}</button></span></p>
   <h1 class="hello">${longD(cur)}</h1>
   <p class="sub">${nome() ? 'O que ' + esc(nome()) + ' vai fazer' : 'Brincadeiras do dia'} · semana ${esc(w.n)}</p>
   <div class="strip" id="strip">${strip}</div>
   ${cur !== todayK() ? `<button class="btn sm" id="gotoday" style="margin-top:8px">Voltar para ${t === todayK() ? 'hoje' : 'o primeiro dia'}</button>` : ''}`;
  const s = $('strip'), a = s.querySelector('[aria-current]'); if (a) s.scrollLeft = a.offsetLeft - s.clientWidth / 2 + a.clientWidth / 2;
}

/* ---------- cartão de atividade ---------- */
function actDetails(a) {
  return `<div class="mat"><b>Você vai precisar</b><ul>${a.mat.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>
  <b>Passo a passo</b><ol class="steps">${a.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>
  ${a.d ? `<div class="box d"><b>Por que ajuda</b>${esc(a.d)}</div>` : ''}
  ${a.s ? `<div class="box s"><b>Segurança</b>${esc(a.s)}</div>` : ''}
  <div class="links">${a.p ? `<button class="btn sm" data-pr="${a.p}">${icon('print')}${esc(PR.find(x => x.k === a.p).n)}</button>` : ''}${a.v ? `<button class="btn sm" data-vid="${a.v}">${icon('video')}${esc(V[a.v][1])}</button>` : ''}</div>`;
}
function card(k, id, i) {
  const a = A[id], on = isDone(k, id), g = S.gostou[id];
  return `<article class="act${on ? ' done' : ''}" style="--c:${AR[a.a].c}" data-card="${i}">
   <div class="hd"><span class="dot">${areaIco(a.a)}</span><div><span class="slot">${SLOT[i]}</span><h3>${esc(a.t)}</h3></div>
    <button class="fav" data-fav="${id}" aria-pressed="${!!S.fav[id]}" aria-label="Favorita">${SV(I.heart)}</button></div>
   <div class="meta"><span class="chip a">${AR[a.a].n}</span><span class="chip">${a.min} min</span>${a.s ? '<span class="chip s">Atenção</span>' : ''}${a.v ? '<span class="chip">Com vídeo</span>' : ''}${g ? `<span class="chip">${{amou:'Ele amou',ok:'Mais ou menos',nao:'Não curtiu'}[g]}</span>` : ''}</div>
   <div class="acts"><button class="btn pri" data-playk="${i}">${icon('play')}Começar</button>
    <button class="btn ok" data-done="${id}" aria-pressed="${on}">${icon('check')}${on ? 'Feita' : 'Feita?'}</button>
    ${i ? `<button class="btn sm wide" data-swap="${i}">${icon('swap')}Trocar por outra</button>` : ''}</div>
   <details class="more"><summary>Ver passo a passo e materiais ${icon('chev')}</summary><div class="body">${actDetails(a)}</div></details>
  </article>`;
}

/* ---------- telas ---------- */
function vHoje() {
  const p = PLAN[cur], w = W[p.wi], n = doneN(cur), v = V[p.song];
  return `${!S.ok ? `<div class="note" style="margin-top:16px"><b>Bem-vindo!</b> Qual o nome dele? Aparece só neste aparelho.<div class="row" style="margin-top:8px"><input class="field" id="nm" placeholder="Nome da criança" style="flex:1;min-width:160px" autocomplete="off"><button class="btn pri" id="nmok">Pronto</button></div></div>` : ''}
  <section class="theme" style="--tc:${w.c}"><div><small>Semana ${p.wi + 1} de ${W.length} · dia ${p.j + 1}</small><h2>${esc(w.n)}</h2><p>${THEME_TXT[p.wi]}</p></div><div class="ic">${art(p.wi)}</div></section>
  ${NOTE[cur] ? `<p class="note">${esc(NOTE[cur])}</p>` : ''}
  <div class="prog"><span class="bar"><i style="width:${n * 25}%"></i></span><b>${n} de 4 feitas</b></div>
  ${ids(cur).map((id, i) => card(cur, id, i)).join('')}
  <button class="song" data-vid="${p.song}"><span class="pl">${SV(I.play)}</span><span><small>Música do dia</small><b>${esc(v[1])}</b><small>${esc(v[2])} · cantem e dancem juntos</small></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>
  <label class="lb" for="nota">Diário do dia</label>
  <textarea id="nota" placeholder="O que ${esc(ele())} mais gostou, palavras novas, o que não funcionou…">${esc(S.nota[cur] || '')}</textarea>`;
}
function vCal() {
  const t = realToday();
  const wk = W.map((w, i) => { const ds = DAYS.filter(k => PLAN[k].wi === i), tot = ds.length * 4, dn = ds.reduce((a, k) => a + doneN(k), 0);
    return `<a class="wk" href="#dia-${ds[0]}" style="--tc:${w.c}"><span class="sw">${art(i)}</span><span><em>${esc(w.n)}</em><small>${shortD(ds[0])} a ${shortD(ds[ds.length - 1])}</small><span class="bar"><i style="width:${Math.round(dn / tot * 100)}%"></i></span></span><b>${Math.round(dn / tot * 100)}%</b></a>`; }).join('');
  const months = [[2026, 11], [2027, 0], [2027, 1]].map(([y, m]) => {
    const first = new Date(y, m, 1), nd = new Date(y, m + 1, 0).getDate();
    let cells = 'DSTQQSS'.split('').map(c => `<span class="h">${c}</span>`).join('') + '<span></span>'.repeat(first.getDay());
    for (let d = 1; d <= nd; d++) { const k = fd(new Date(y, m, d)), p = PLAN[k];
      if (!p) { cells += `<span class="cd off">${d}</span>`; continue; }
      const n = doneN(k);
      cells += `<a class="cd${k === t ? ' today' : ''}${n === 4 ? ' full' : ''}" href="#dia-${k}" style="--tc:${W[p.wi].c}" aria-label="${longD(k)}, ${n} de 4 feitas"><span class="tb"></span>${d}<span class="ds">${ids(k).map(id => `<i class="${isDone(k, id) ? 'on' : ''}"></i>`).join('')}</span></a>`; }
    return `<div class="month"><h3>${MS[m][0].toUpperCase() + MS[m].slice(1)} ${y}</h3><div class="grid7">${cells}</div></div>`; }).join('');
  return `<div class="sec"><div class="weeks">${wk}</div>${months}</div>`;
}
function vExplorar() {
  return `<div class="sec"><div class="tabs" role="tablist">${[['atividades', 'Brincadeiras'], ['musicas', 'Músicas'], ['favoritas', 'Favoritas']].map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${tab === k}">${n}</button>`).join('')}</div>
  ${tab === 'musicas' ? `<p class="lead">Canais oficiais. Tocam aqui mesmo; a ideia é cantar e dançar junto.</p><div class="list">${Object.keys(V).map(k => `<button class="li" data-vid="${k}" style="--c:var(--coral)"><span class="dot">${SV(I.play, 'style="fill:#fff;stroke:none"')}</span><span><b>${esc(V[k][1])}</b><small>${esc(V[k][2])}</small></span></button>`).join('')}</div>` :
   `${tab === 'atividades' ? `<input class="search" id="q" type="search" placeholder="Buscar: água, massinha, bichos…" value="${esc(q)}" aria-label="Buscar">
   <div class="filters" id="fil"><button class="fb" data-a="" aria-pressed="${!fa}">Todas</button>${Object.entries(AR).map(([k, a]) => `<button class="fb" data-a="${k}" style="--c:${a.c}" aria-pressed="${fa === k}">${a.n}</button>`).join('')}</div>` : `<p class="lead">Toque no coração de uma atividade para guardar aqui.</p>`}
   <div class="list" id="list"></div>`}</div>`;
}
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const timesDone = id => Object.values(S.done).filter(d => d[id]).length;
function fillList() {
  const l = $('list'); if (!l) return;
  const qq = norm(q);
  const r = Object.values(A).filter(a => tab === 'favoritas' ? S.fav[a.id] : (!fa || a.a === fa) && (!qq || norm(a.t + ' ' + a.mat.join(' ') + ' ' + a.passos.join(' ')).includes(qq)));
  l.innerHTML = r.length ? r.map(a => { const n = timesDone(a.id); return `<button class="li" data-open="${a.id}" style="--c:${AR[a.a].c}"><span class="dot">${areaIco(a.a)}</span><span><b>${esc(a.t)}</b><small>${AR[a.a].n} · ${a.min} min${n ? ' · feita ' + n + 'x' : ''}</small></span>${S.fav[a.id] ? `<span style="color:var(--coral)">${SV(I.heart, 'width="20" height="20" fill="currentColor"')}</span>` : ''}</button>`; }).join('')
    : `<p class="lead">${tab === 'favoritas' ? 'Nenhuma favorita ainda.' : 'Nada encontrado. Tente outra palavra.'}</p>`;
}
function vPrint() {
  return `<div class="sec"><p class="lead">Baixe em PDF e imprima em A4, em casa ou na papelaria. Recortes são sempre com o adulto.</p>
  <button class="btn pri" id="allpdf" style="width:100%;margin-bottom:16px">${icon('print')}Baixar todas num PDF só</button>
  <div class="prints">${PR.map(p => `<div class="pc"><div class="pv">${p.f()}</div><h3>${esc(p.n)}</h3><p>${esc(p.d)}</p><button class="btn" data-pdf="${p.k}">${icon('print')}Baixar PDF</button></div>`).join('')}</div></div>`;
}
function streak() { let s = 0; for (let i = DAYS.indexOf(todayK()); i >= 0; i--) { if (doneN(DAYS[i])) s++; else if (DAYS[i] !== realToday()) break; } return s; }
function vMais() {
  const tot = DAYS.reduce((a, k) => a + doneN(k), 0), dias = DAYS.filter(k => doneN(k)).length;
  const byA = {}; Object.keys(AR).forEach(k => byA[k] = 0);
  DAYS.forEach(k => ids(k).forEach(id => { if (isDone(k, id)) byA[A[id].a]++; }));
  const mx = Math.max(1, ...Object.values(byA));
  const amou = Object.keys(S.gostou).filter(id => S.gostou[id] === 'amou' && A[id]);
  const T = (h, items) => `<div class="tip"><h3>${h}</h3><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
  return `<div class="sec">
  <div class="kpis"><div class="kpi hl"><b>${tot}</b><small>brincadeiras feitas</small></div><div class="kpi"><b>${dias}</b><small>dias com brincadeira</small></div><div class="kpi"><b>${streak()}</b><small>dias seguidos</small></div></div>
  <h2>Por área</h2><div class="bars">${Object.entries(AR).map(([k, a]) => `<div class="br" style="--c:${a.c}"><span>${a.n}</span><span class="t"><i style="width:${byA[k] / mx * 100}%"></i></span><b>${byA[k]}</b></div>`).join('')}</div>
  ${amou.length ? `<h2>${nome() ? esc(nome()) + ' amou' : 'Ele amou'}</h2><div class="list">${amou.map(id => `<button class="li" data-open="${id}" style="--c:${AR[A[id].a].c}"><span class="dot">${areaIco(A[id].a)}</span><span><b>${esc(A[id].t)}</b><small>${AR[A[id].a].n}</small></span></button>`).join('')}</div>` : ''}
  <h2>Dicas e segurança</h2><div class="tips">
  ${T('Como usar', ['Quatro ideias por dia: tema, movimento, conversa e autonomia. Não precisa fazer todas.', 'Aos 2 anos, 5 a 15 minutos de atenção é normal. Pare antes de cansar.', 'Repetir a mesma brincadeira é ótimo: é assim que ele aprende.', 'Use "Começar" para seguir passo a passo com cronômetro, e "Trocar" se a sugestão não servir hoje.'])}
  ${T('Engasgo e peças pequenas', ['Teste do rolo: o que passa pelo furo de um rolo de papel higiênico pode engasgar.', 'Bexiga de látex vazia ou estourada é risco sério de sufocação. Prefira não usar.', 'Pilhas tipo botão e ímãs: se engolir, pronto-socorro na hora.', 'Uva, tomate-cereja e salsicha: corte no comprimento, em 4.'])}
  ${T('Água, sol e calor', ['Nunca sozinho perto de água: balde, bacia, banheira, piscina. Esvazie tudo depois.', 'Evite o sol entre 10h e 16h. Protetor, chapéu e água sempre.'])}
  ${T('Telas', ['A Sociedade Brasileira de Pediatria recomenda no máximo 1 hora de tela por dia de 2 a 5 anos, sempre com um adulto junto.', 'As músicas daqui são para cantar e dançar junto.'])}
  ${T('Emergência', ['<b>SAMU 192</b> · <b>Bombeiros 193</b>', '<b>Disque-Intoxicação (Anvisa): 0800 722 6001</b>', 'Engasgo sem conseguir tossir, chorar ou respirar: ligue 192 e siga as instruções.'])}
  </div>
  <h2>Ajustes</h2><div class="tip"><label class="lb" for="nm2" style="margin-top:0">Nome da criança</label><div class="row"><input class="field" id="nm2" value="${esc(S.nome)}" style="flex:1;min-width:160px" autocomplete="off"><button class="btn" id="nm2ok">Salvar</button></div>
  <p class="lead" style="margin-top:14px">O progresso fica guardado neste aparelho. Para passar para outro celular, salve uma cópia e abra lá.</p>
  <div class="row"><button class="btn" id="exp">Salvar cópia</button><label class="btn" for="imp">Abrir cópia</label><input id="imp" type="file" accept="application/json,.json" hidden><button class="btn" id="inst" hidden>Instalar no celular</button></div></div>
  </div>`;
}

function render() {
  header();
  $('app').innerHTML = { hoje: vHoje, calendario: vCal, explorar: vExplorar, imprimir: vPrint, mais: vMais }[view]();
  if (view === 'explorar') fillList();
  document.querySelectorAll('#nav a').forEach(a => a.dataset.v === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (view === 'mais' && deferred) $('inst').hidden = false;
}
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('dia-') && PLAN[h.slice(4)]) { view = 'hoje'; cur = h.slice(4); }
  else if (['hoje', 'calendario', 'explorar', 'imprimir', 'mais'].includes(h)) { view = h; if (h === 'hoje') cur = todayK(); }
  else view = 'hoje';
  closeAll(); render(); scrollTo(0, 0);
}
const go = k => { location.hash = 'dia-' + k; };

/* ---------- folhas (vídeo, atividade) ---------- */
function sheet(html) { $('sheet').innerHTML = '<div class="grab"></div>' + html; $('ov').hidden = false; $('sheet').scrollTop = 0; }
function closeAll() { $('ov').hidden = true; $('sheet').innerHTML = ''; closePlay(); }
function openVid(k) {
  const v = V[k];
  sheet(`<h2>${esc(v[1])}</h2><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?rel=0&modestbranding=1&playsinline=1&autoplay=1" title="${esc(v[1])}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
  <p class="lead" style="margin-top:10px">${esc(v[2])} · canal oficial. Cantem e dancem juntos.</p><div class="row"><a class="btn sm" href="${yt(k)}" target="_blank" rel="noopener">Abrir no YouTube</a><button class="btn sm" data-close>Fechar</button></div>`);
}
function openAct(id) {
  const a = A[id], ds = USED[id] || [];
  sheet(`<div class="row" style="justify-content:space-between"><span class="chip a" style="--c:${AR[a.a].c};background:${AR[a.a].c}">${AR[a.a].n} · ${a.min} min</span><button class="fav" data-fav="${id}" aria-pressed="${!!S.fav[id]}" aria-label="Favorita">${SV(I.heart)}</button></div>
  <h2>${esc(a.t)}</h2><button class="btn pri" data-playid="${id}" style="width:100%;margin-bottom:12px">${icon('play')}Começar agora</button>${actDetails(a)}
  ${ds.length ? `<p class="mat" style="margin-top:16px"><b>No calendário em</b></p><div class="days">${ds.map(k => `<a href="#dia-${k}">${shortD(k)}</a>`).join('')}</div>` : ''}`);
}

/* ---------- modo brincar ---------- */
let P = null, tick = null;
function openPlay(id, k) {
  const a = A[id]; P = { id, k, a, step: -1, sec: a.min * 60, run: false };
  $('play').style.setProperty('--c', AR[a.a].c); $('play').hidden = false; drawPlay();
}
function closePlay() { clearInterval(tick); tick = null; P = null; $('play').hidden = true; }
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
function drawPlay() {
  if (!P) return;
  const { a, step } = P, n = a.passos.length, last = step === n;
  let stage;
  if (step === -1) stage = `<p class="k">Antes de começar, separe</p><h2 class="big">${esc(a.t)}</h2>${a.mat.map((m, i) => `<label class="ck"><input type="checkbox" id="m${i}">${esc(m)}</label>`).join('')}${a.s ? `<p class="safe">${esc(a.s)}</p>` : ''}`;
  else if (!last) stage = `<p class="k">Passo ${step + 1} de ${n}</p><p class="big">${esc(a.passos[step])}</p>
    <div class="timer"><b id="tm">${mmss(P.sec)}</b><button id="tg">${P.run ? 'Pausar' : 'Cronômetro'}</button></div>${a.v && step === 0 ? `<button class="x" data-vid="${a.v}" style="align-self:flex-start">${esc(V[a.v][1])}</button>` : ''}`;
  else stage = `<p class="k">Terminou!</p><h2 class="big">Como ${esc(ele())} reagiu?</h2>
    <div class="faces">${[['amou', 'Amou', '<circle cx="12" cy="12" r="9"/><path d="M8 14c1.5 2 6.5 2 8 0M9 9.5h.01M15 9.5h.01"/>'], ['ok', 'Mais ou menos', '<circle cx="12" cy="12" r="9"/><path d="M8 15h8M9 9.5h.01M15 9.5h.01"/>'], ['nao', 'Não curtiu', '<circle cx="12" cy="12" r="9"/><path d="M8 16c1.5-2 6.5-2 8 0M9 9.5h.01M15 9.5h.01"/>']].map(([k, t, p]) => `<button data-g="${k}" aria-pressed="${S.gostou[a.id] === k}">${SV(p)}${t}</button>`).join('')}</div>`;
  $('play').innerHTML = `<div class="top"><span class="pdots">${Array.from({ length: n + 2 }, (_, i) => `<i class="${i === step + 1 ? 'on' : ''}"></i>`).join('')}</span><button class="x" id="px">Fechar</button></div>
   <div class="stage">${stage}</div>
   <div class="ctl"><button id="pb" ${step === -1 ? 'style="visibility:hidden"' : ''}>Voltar</button><button class="go" id="pn">${step === -1 ? 'Vamos lá' : last ? (P.k ? 'Marcar como feita' : 'Concluir') : step === n - 1 ? 'Terminei' : 'Próximo'}</button></div>`;
}
function timerToggle() {
  if (!P) return; P.run = !P.run;
  clearInterval(tick);
  if (P.run) tick = setInterval(() => { if (!P) return; P.sec = Math.max(0, P.sec - 1); const t = $('tm'); if (t) t.textContent = mmss(P.sec); if (!P.sec) { clearInterval(tick); P.run = false; toast('Tempo! Se ele ainda estiver curtindo, continue.'); drawPlay(); } }, 1000);
  drawPlay();
}

/* ---------- ações ---------- */
function toggleDone(k, id, force) {
  const d = S.done[k] || (S.done[k] = {});
  const on = force === undefined ? !d[id] : force;
  if (on) d[id] = true; else delete d[id];
  save();
  if (on) { if (doneN(k) === 4) { confetti(); toast('As quatro de hoje! Que dia!'); } else toast('Boa! Marcada como feita.'); }
}
function swap(i) {
  const pool = [null, MOV, FALA, AUT][i], orig = PLAN[cur].ids[i];
  const nx = pool[(pool.indexOf(ids(cur)[i]) + 1) % pool.length];
  if (nx === orig) delete S.swap[cur + '|' + i]; else S.swap[cur + '|' + i] = nx;
  save(); render(); toast('Trocada por: ' + A[nx].t);
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a,[data-close]'); if (!b) return;
  const d = b.dataset;
  if (b.id === 'prev') return go(DAYS[DAYS.indexOf(cur) - 1]);
  if (b.id === 'next') return go(DAYS[DAYS.indexOf(cur) + 1]);
  if (b.id === 'gotoday') return go(todayK());
  if (b.id === 'nmok' || b.id === 'nm2ok') { const v = $(b.id === 'nmok' ? 'nm' : 'nm2').value.trim().slice(0, 30); S.nome = v; S.ok = true; save(); render(); return toast(v ? 'Oi, ' + v + '!' : 'Tudo certo.'); }
  if (d.done) { toggleDone(cur, d.done); return render(); }
  if (d.fav) { S.fav[d.fav] = !S.fav[d.fav]; if (!S.fav[d.fav]) delete S.fav[d.fav]; save(); b.setAttribute('aria-pressed', !!S.fav[d.fav]); if (view === 'explorar') fillList(); return toast(S.fav[d.fav] ? 'Guardada nas favoritas.' : 'Saiu das favoritas.'); }
  if (d.swap) return swap(+d.swap);
  if (d.playk !== undefined) return openPlay(ids(cur)[+d.playk], cur);
  if (d.playid) { const id = d.playid, k = view === 'hoje' && ids(cur).includes(id) ? cur : null; closeAll(); return openPlay(id, k); }
  if (d.vid) return openVid(d.vid);
  if (d.open) return openAct(d.open);
  if (d.tab) { tab = d.tab; return render(); }
  if (d.a !== undefined && b.classList.contains('fb')) { fa = d.a; document.querySelectorAll('#fil .fb').forEach(x => x.setAttribute('aria-pressed', x.dataset.a === fa)); return fillList(); }
  if (d.pr) { location.hash = 'imprimir'; setTimeout(() => { const el = document.querySelector(`[data-pdf="${d.pr}"]`); el && el.closest('.pc').scrollIntoView({ block: 'center' }); }, 80); return; }
  if (d.pdf) return makePdf([d.pdf]);
  if (b.id === 'allpdf') return makePdf(PR.map(p => p.k));
  if (d.close !== undefined) return closeAll();
  if (b.id === 'exp') return exportData();
  if (b.id === 'inst' && deferred) { deferred.prompt(); deferred = null; b.hidden = true; return; }
  /* modo brincar */
  if (b.id === 'px') return closePlay();
  if (b.id === 'tg') return timerToggle();
  if (b.id === 'pb' && P) { P.step--; return drawPlay(); }
  if (b.id === 'pn' && P) {
    if (P.step === P.a.passos.length) { if (P.k) { toggleDone(P.k, P.id, true); } closePlay(); return render(); }
    if (P.step === -1 && !P.run) timerToggle();
    P.step++; return drawPlay();
  }
  if (d.g && P) { S.gostou[P.id] = d.g; save(); document.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x.dataset.g === d.g)); return; }
});
$('ov').addEventListener('click', e => { if (e.target.id === 'ov') closeAll(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') return closeAll();
  if (P && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const id = e.key === 'ArrowRight' ? 'pn' : 'pb'; $(id) && $(id).style.visibility !== 'hidden' && $(id).click(); return; }
  if (view === 'hoje' && $('ov').hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    const i = DAYS.indexOf(cur);
    if (e.key === 'ArrowLeft' && i > 0) go(DAYS[i - 1]);
    if (e.key === 'ArrowRight' && i < DAYS.length - 1) go(DAYS[i + 1]);
  }
});
/* deslizar entre dias */
let tx = null;
$('app').addEventListener('touchstart', e => { tx = view === 'hoje' && !e.target.closest('textarea,input,.strip') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
$('app').addEventListener('touchend', e => { if (!tx) return; const dx = e.changedTouches[0].clientX - tx[0], dy = e.changedTouches[0].clientY - tx[1]; if (Math.abs(dx) > 80 && Math.abs(dy) < 50) { const i = DAYS.indexOf(cur) + (dx < 0 ? 1 : -1); if (DAYS[i]) go(DAYS[i]); } tx = null; }, { passive: true });

let nt;
document.addEventListener('input', e => {
  if (e.target.id === 'nota') { S.nota[cur] = e.target.value; if (!S.nota[cur]) delete S.nota[cur]; clearTimeout(nt); nt = setTimeout(save, 500); }
  if (e.target.id === 'q') { q = e.target.value; fillList(); }
});
document.addEventListener('change', e => {
  if (e.target.id !== 'imp' || !e.target.files[0]) return;
  e.target.files[0].text().then(t => { const o = JSON.parse(t); if (!o || typeof o !== 'object' || !o.done) throw 0; S = Object.assign(blank(), o); save(); render(); toast('Cópia aberta. Tudo de volta!'); }).catch(() => toast('Esse arquivo não é uma cópia do app.'));
});

/* ---------- arquivos ---------- */
function download(blob, name) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
function exportData() { download(new Blob([JSON.stringify(S)], { type: 'application/json' }), 'ferias-de-brincar-copia-' + realToday() + '.json'); toast('Cópia salva em Downloads.'); }
let jsp = null;
const loadPdf = () => jsp || (jsp = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'vendor/jspdf.umd.min.js'; s.onload = () => ok(window.jspdf); s.onerror = () => { jsp = null; no(); }; document.head.appendChild(s); }));
const toCanvas = svg => new Promise((ok, no) => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 1240; c.height = 1754; c.getContext('2d').drawImage(img, 0, 0); ok(c); }; img.onerror = no; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
async function makePdf(keys) {
  toast('Preparando o PDF…');
  try {
    const { jsPDF } = await loadPdf(), doc = new jsPDF({ unit: 'mm', format: 'a4' }), ps = keys.map(k => PR.find(p => p.k === k));
    for (let i = 0; i < ps.length; i++) { const c = await toCanvas(ps[i].f()); if (i) doc.addPage(); doc.addImage(c.toDataURL('image/jpeg', .92), 'JPEG', 0, 0, 210, 297); }
    download(doc.output('blob'), (ps.length > 1 ? 'ferias-de-brincar-materiais' : 'ferias-' + ps[0].k) + '.pdf');
    toast('PDF salvo em Downloads. É só imprimir em A4.');
  } catch (e) { toast('Não consegui gerar o PDF. Tente de novo com internet.'); }
}

/* ---------- instalar e offline ---------- */
let deferred = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const b = $('inst'); if (b) b.hidden = false; });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

addEventListener('hashchange', route);
route();
})();
