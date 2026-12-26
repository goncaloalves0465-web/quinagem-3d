// Demonstração: mostra resultados já calculados. Não faz contas de quinagem.
const $ = i => document.getElementById(i), EMAIL = 'goncaloalves0465@gmail.com';
const T = {
  pt: { n: 'PT', nome: 'Português', h1: 'Escolhe uma peça e vê-a ser quinada', pecas: ['Suporte', 'Tabuleiro', 'Caixa', 'Treze dobras'], gp: 'Peças', gv: 'Vistas', vis: ['Perto', 'Frente', 'Lado', 'Máquina'], play: 'Quinar', stop: 'Parar', passo: 'Passo', a: 'A abrir a peça…', de: 'de',
    v: ['Dobra', 'Ângulo', 'X', 'R', 'Y', 'Força'], entra: 'A chapa encosta ao esbarro.', virado: 'O punção está virado, para a peça não bater nele.', esbarro: 'O esbarro mudou de altura, para encostar na aba já feita.', horn: 'Segmentos Horn nas pontas, para chegar ao fim da dobra.', cv: 'Simulação 3D da peça na quinadora. Arrasta para rodar.',
    h2a: 'Queres ver a tua peça?', pa: 'Manda-me o STEP, o DXF ou um desenho com medidas. Testo-a no programa completo e digo-te se dá para quinar, com que ferramentas e por que ordem. O primeiro teste de cada empresa é grátis, até 10 dobras.', m1: 'Mandar uma peça', s1: 'Peça para testar', h2b: 'Isto é só uma demonstração', pb: 'São quatro peças de exemplo, já calculadas. O programa completo abre as tuas peças, procura as ferramentas e a ordem, e faz a ficha para a oficina. Ainda está em ensaio.', m2: 'Saber mais do programa', s2: 'Programa completo',
    pe: 'Os valores são calculados, com ferramentas e máquina de exemplo, e ainda não foram comparados com peças feitas numa quinadora. Não os uses para quinar. Todos os direitos reservados.', velho: 'Este navegador é antigo e não consegue mostrar a peça. Experimenta com o Chrome, o Edge, o Firefox ou o Safari atualizados.', erro: 'A peça não abriu. Vê se tens internet e tenta outra vez.', outra: 'Tentar outra vez' },
  en: { n: 'EN', nome: 'English', h1: 'Pick a part and watch it being bent', pecas: ['Bracket', 'Tray', 'Box', 'Thirteen bends'], gp: 'Parts', gv: 'Views', vis: ['Close', 'Front', 'Side', 'Machine'], play: 'Bend', stop: 'Stop', passo: 'Step', a: 'Opening the part…', de: 'of',
    v: ['Bend', 'Angle', 'X', 'R', 'Y', 'Force'], entra: 'The sheet rests against the backgauge.', virado: 'The punch is turned around so the part does not hit it.', esbarro: 'The backgauge changed height to touch the flange already bent.', horn: 'Horn segments at the ends, to reach the end of the bend.', cv: '3D simulation of the part in the press brake. Drag to rotate.',
    h2a: 'Want to see your part?', pa: 'Send me the STEP, the DXF or a drawing with dimensions. I test it in the full program and tell you whether it can be bent, with which tools and in what order. The first test for each company is free, up to 10 bends.', m1: 'Send a part', s1: 'Part to test', h2b: 'This is only a demo', pb: 'These are four sample parts, already calculated. The full program opens your own parts, finds the tools and the order, and makes the shop-floor sheet. It is still in trial.', m2: 'Ask about the program', s2: 'Full program',
    pe: 'The values are calculated with sample tools and a sample machine, and have not yet been compared with parts made on a press brake. Do not use them for bending. All rights reserved.', velho: 'This browser is too old to show the part. Try an up-to-date Chrome, Edge, Firefox or Safari.', erro: 'The part did not open. Check your internet connection and try again.', outra: 'Try again' },
  es: { n: 'ES', nome: 'Español', h1: 'Elige una pieza y mira cómo se pliega', pecas: ['Soporte', 'Bandeja', 'Caja', 'Trece pliegues'], gp: 'Piezas', gv: 'Vistas', vis: ['Cerca', 'Frente', 'Lado', 'Máquina'], play: 'Plegar', stop: 'Parar', passo: 'Paso', a: 'Abriendo la pieza…', de: 'de',
    v: ['Pliegue', 'Ángulo', 'X', 'R', 'Y', 'Fuerza'], entra: 'La chapa se apoya en el tope.', virado: 'El punzón está girado, para que la pieza no choque con él.', esbarro: 'El tope cambió de altura, para apoyar en el ala ya plegada.', horn: 'Segmentos Horn en las puntas, para llegar al final del pliegue.', cv: 'Simulación 3D de la pieza en la plegadora. Arrastra para girar.',
    h2a: '¿Quieres ver tu pieza?', pa: 'Envíame el STEP, el DXF o un plano con medidas. La pruebo en el programa completo y te digo si se puede plegar, con qué herramientas y en qué orden. La primera prueba de cada empresa es gratis, hasta 10 pliegues.', m1: 'Enviar una pieza', s1: 'Pieza para probar', h2b: 'Esto es solo una demostración', pb: 'Son cuatro piezas de ejemplo, ya calculadas. El programa completo abre tus piezas, busca las herramientas y el orden, y hace la ficha para el taller. Todavía está en pruebas.', m2: 'Saber más del programa', s2: 'Programa completo',
    pe: 'Los valores son calculados, con herramientas y máquina de ejemplo, y todavía no se han comparado con piezas hechas en una plegadora. No los uses para plegar. Todos los derechos reservados.', velho: 'Este navegador es antiguo y no puede mostrar la pieza. Prueba con Chrome, Edge, Firefox o Safari actualizados.', erro: 'La pieza no se abrió. Comprueba tu conexión e inténtalo otra vez.', outra: 'Intentar otra vez' } };
const F = ['suporte', 'tabuleiro', 'caixa', 'treze_dobras'], COR = { avental: '#5b84a8', bat_fixo: '#8d959b', bat_x: '#dd9434', bat_r: '#edc33b', bat_z1: '#8d959b', bat_z2: '#8d959b', e1: '#e0a526', e2: '#e0a526', puncao: '#b23a2b', matriz: '#4a565f', fixo: '#c9d0d4', vidro: '#6fa9d6', peca: '#3f94d6' }, MAQ = ['fixo', 'avental', 'vidro', 'l_fixo', 'l_avental', 'bat_fixo', 'bat_x', 'bat_r', 'apoios'];
let lg = (new URLSearchParams(location.search).get('l') || 'pt'), L, qual = 0, vista = 0, D = null, cena, at = 0, toca = false, antes = 0, pedido = 0, sujo = true; if (!T[lg]) lg = 'pt';
const dec = (x, n = 1) => { const s = (Object.is(x, -0) ? 0 : x).toFixed(n); return lg === 'en' ? s : s.replace('.', ',') };
const TIPO = { f4: Float32Array, u2: Uint16Array, u4: Uint32Array, u1: Uint8Array, i2: Int16Array };

function textos() {
  L = T[lg]; document.documentElement.lang = lg === 'pt' ? 'pt-PT' : lg; document.querySelectorAll('[data-t]').forEach(e => e.textContent = L[e.dataset.t]); $('c').setAttribute('aria-label', L.cv); $('pecas').setAttribute('aria-label', L.gp); $('vis').setAttribute('aria-label', L.gv);
  document.querySelector('.marca').href = '../' + (lg === 'pt' ? '' : lg + '.html');
  const bot = (d, X, f, on) => { $(d).replaceChildren(...X.map((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x; b.setAttribute('aria-pressed', on(i)); b.onclick = () => f(i); return b })) };
  bot('lg', Object.values(T).map(x => x.n), i => { lg = Object.keys(T)[i]; textos() }, i => Object.keys(T)[i] === lg); [...$('lg').children].forEach((b, i) => b.setAttribute('aria-label', Object.values(T)[i].nome));
  bot('pecas', L.pecas, abre, i => i === qual); bot('vis', L.vis, i => { vista = i; camara(); textos() }, i => i === vista);
  for (const k of [1, 2]) { $('m' + k).textContent = L['m' + k]; $('m' + k).href = `mailto:${EMAIL}?subject=${encodeURIComponent('Quinagem 3D: ' + L['s' + k])}` }
  if (D) fita(); botao(); valores(true)
}
function botao() { $('play').textContent = toca ? L.stop : L.play }
function fita() {
  $('fita').className = 'fita' + (D.passos.length > 6 ? ' mt' : ''); $('fita').replaceChildren(...D.passos.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', L.passo + ' ' + (i + 1)); b.innerHTML = '<i><b></b></i><span></span>'; b.lastChild.textContent = D.passos.length > 6 ? i + 1 : L.passo + ' ' + (i + 1); b.onclick = () => { para(); at = i + .5; mostra() }; return b }))
}
function aviso(t, botaoOutra) { const a = $('aviso'); a.hidden = !t; a.textContent = t || ''; if (botaoOutra) { const b = document.createElement('button'); b.className = 'bt'; b.textContent = L.outra; b.onclick = () => abre(qual); a.append(b) } }

async function abre(i) {
  const meu = ++pedido; qual = i; para(); D = null; textos(); aviso(L.a); $('play').disabled = true;
  try {
    const r = await fetch('pecas/' + F[i] + '.bin'); if (!r.ok) throw 0; const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); if (meu !== pedido) return;
    const n = new DataView(b).getUint32(0, true), d = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let o = 4 + n; const B = d.blocos.map(q => { const x = b.slice(o, o + q); o += q + (4 - q % 4) % 4; return x }), le = ([k, t]) => new TIPO[t](B[k]);
    const Z = le(d.quadros), m = d.n * 3, Q = new Uint16Array(Z.buffer); for (let k = m; k < Q.length; k++) Q[k] += Q[k - m]; d.Q = Q; d.m = m; d.F = new Uint32Array(le(d.faces)); d.P = new Float32Array(m);
    for (const id of [...cena.A.keys()]) cena.tira(id);
    for (const [k, x] of Object.entries(d.malhas)) {
      const l = k.startsWith('l_'), e = { id: k, vis: false, pos: [0, 0, 0], cor: cena.cor(l ? '#3a444b' : COR[k.replace(/^(puncao|matriz)\d+$/, '$1')] || '#4a525a'), op: k === 'vidro' ? .25 : 1, amb: .35, esp: 0, luz: !l, lw: 1 };
      const g = [le(x.v).buffer], geo = { V: 0 }; if (x.t) { g.push(new Uint32Array(le(x.t)).buffer); geo.T = g.length - 1 } if (x.c) { g.push(le(x.c).buffer); geo.C = g.length - 1 } if (x.l) { g.push(new Uint32Array(le(x.l)).buffer); geo.L = g.length - 1 } cena.malha(e, geo, g)
    }
    d.e = { id: 'peca', vis: true, pos: [0, 0, 0], cor: cena.cor(COR.peca), op: 1, amb: .55, esp: .25, luz: true, lw: 1 }; D = d; at = 0; aviso(''); $('play').disabled = false; textos(); camara(); mostra(); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) comeca()
  } catch (e) { if (meu === pedido) aviso(typeof DecompressionStream === 'undefined' ? L.velho : L.erro, typeof DecompressionStream !== 'undefined') }
}
function camara() {
  if (!D) return; const z = 860, d = Math.max(560, D.lado * 1.55) * ($('c').clientWidth < $('c').clientHeight * 1.2 ? 1.25 : 1), c = cena.c;
  [c.p, c.f] = [[[-d * .72, -d * .86 - D.lado * .2, z + d * .8], [0, -D.lado * .2, z + 10]], [[0, -Math.max(900, 2.4 * D.lado), z + 60], [0, 0, z + 10]], [[Math.max(620, D.lado * 1.7), 0, z + 10], [0, 0, z + 10]], [[-3700, -5700, 2700], [0, 200, 1250]]][vista]; c.u = [0, 0, 1]; c.a = 30; sujo = true
}
function mostra() {
  if (!D) return; const N = D.passos.length, i = Math.min(N - 1, Math.floor(at)), t = Math.min(1, at - i), S = D.t; let k = 0; while (k < S.length - 2 && S[k + 1] <= t) k++; const u = (t - S[k]) / (S[k + 1] - S[k]), a = (i * S.length + k) * D.m, b = a + D.m, P = D.P, q = D.passos[i];
  for (let j = 0; j < D.m; j++) P[j] = (D.Q[a + j] + (D.Q[b + j] - D.Q[a + j]) * u) / D.esc + D.lo[j % 3];
  cena.malha(D.e, { V: 0, T: 1 }, [P.slice().buffer, D.F.buffer]);
  for (const [id, x] of cena.A) { if (id === 'peca') continue; const p = q.pos[id]; x.e.vis = !!p && (vista === 3 || !MAQ.includes(id)); if (p) x.e.pos = p.length === 1 ? p[0] : p[k].map((v, j) => v + (p[k + 1][j] - v) * u) }
  sujo = true; valores()
}
let vi = '';
function valores(forca) {
  if (!D) return; const N = D.passos.length, i = Math.min(N - 1, Math.floor(at)), t = Math.min(1, at - i), q = D.passos[i];
  [...$('fita').children].forEach((e, j) => { e.setAttribute('aria-current', j === i); e.querySelector('b').style.width = j < i ? '100%' : j > i ? '0' : t * 100 + '%' });
  const ch = lg + qual + i; if (ch === vi && !forca) return; vi = ch; $('diz').textContent = `${L.passo} ${i + 1} ${L.de} ${N}. ${L[q.diz || 'entra']}`;
  $('v').replaceChildren(...[q.dobra, dec(q.ang, q.ang % 1 ? 1 : 0) + '°', dec(q.X) + ' mm', dec(q.R) + ' mm', dec(q.Y, 2) + ' mm', dec(q.t) + ' t'].map((x, j) => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = L.v[j]; b.textContent = x; d.append(a, b); return d }))
}
function para() { toca = false; botao() }
function comeca() { if (!D) return; if (at >= D.passos.length - .001) at = 0; toca = true; antes = 0; botao() }
$('play').onclick = () => toca ? para() : comeca();
function volta(h) {
  requestAnimationFrame(volta); if (toca && D) { if (antes) { at += Math.min(.1, (h - antes) / 1000) / 3.6; if (at >= D.passos.length) { at = D.passos.length; para() } mostra() } antes = h }
  const c = $('c'), r = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * r), a = Math.round(c.clientHeight * r); if (c.width !== w || c.height !== a) { c.width = w; c.height = a; sujo = true } if (sujo && D) { cena.dpr = r; cena.pinta(); sujo = false }
}
// rato e dedos
const dedos = new Map(), c = $('c'), meio = () => { const [a, b] = [...dedos.values()]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1])] };
c.onpointerdown = e => { c.setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]) };
c.onpointerup = c.onpointercancel = e => dedos.delete(e.pointerId);
c.onpointermove = e => {
  const p = dedos.get(e.pointerId); if (!p || !D) return; const w = c.clientWidth, h = c.clientHeight, n = [e.clientX, e.clientY];
  if (dedos.size === 1) { e.buttons & 6 || e.shiftKey ? cena.move(n[0] - p[0], n[1] - p[1], h) : cena.roda(n[0] - p[0], n[1] - p[1], w, h); dedos.set(e.pointerId, n) }
  else if (dedos.size === 2) { const a = meio(); dedos.set(e.pointerId, n); const b = meio(); cena.move(b[0] - a[0], b[1] - a[1], h); if (a[2] > 10) cena.perto(b[2] / a[2]) }
  sujo = true
};
c.addEventListener('wheel', e => { e.preventDefault(); cena.perto(Math.exp(-e.deltaY / 900)); sujo = true }, { passive: false });
c.oncontextmenu = e => e.preventDefault();
try { cena = new Cena3D(c); textos(); abre(0); requestAnimationFrame(volta) } catch { L = T[lg]; textos(); aviso(L.velho); $('play').disabled = true }
