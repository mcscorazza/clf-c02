/* Motor do curso. Sem dependências; funciona abrindo o index.html direto do disco. */
(() => {
'use strict';
const C = window.COURSE;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const main = $('#main');
const KEY = 'clfc02-v1';
const EXAM_SIZE = 65, EXAM_MIN = 90;

/* ---------- dados e estado ---------- */
const questions = [];
const cards = [];
C.lessons.forEach(l => {
  l.quiz.forEach((q, i) => { q.id = l.id + '-' + i; q.lesson = l; questions.push(q); });
  l.cards.forEach((c, i) => cards.push({ id: l.id + '-c' + i, front: c[0], back: c[1], lesson: l }));
});
const qById = Object.fromEntries(questions.map(q => [q.id, q]));

const blank = () => ({ done: {}, best: {}, wrong: {}, boxes: {}, exams: [], notes: {}, plan: {}, theme: null, exam: null, match: null });
let S = blank();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* armazenamento indisponível */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* segue sem salvar */ } };

const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (n, d) => d ? Math.round(n * 100 / d) : 0;
const dom = id => C.domains.find(d => d.id === id);
const lessonsOf = d => C.lessons.filter(l => l.domain === d);
const badge = d => `<span class="badge" style="--c:var(--d${d})">Domínio ${d} · ${dom(d).weight}%</span>`;
let toastT;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); };

/* ---------- questões ---------- */
/* Na fonte, as primeiras `n` opções são as corretas; a ordem é embaralhada na exibição. */
const prepare = q => ({ id: q.id, order: shuffle(q.options.map((_, i) => i)), sel: [] });
const isRight = (q, sel) => sel.length === q.n && sel.every(i => i < q.n);

function questionHTML(q, st, reveal, label) {
  const opts = st.order.map((oi, pos) => {
    let cls = st.sel.includes(oi) ? 'sel' : '';
    if (reveal) cls = oi < q.n ? 'right' : st.sel.includes(oi) ? 'wrong' : '';
    const mark = reveal && oi < q.n ? '✓' : reveal && st.sel.includes(oi) ? '✗' : 'ABCDEF'[pos];
    return `<button class="opt ${cls}" data-oi="${oi}" aria-pressed="${st.sel.includes(oi)}" ${reveal ? 'disabled' : ''}><b>${mark}</b><span>${esc(q.options[oi])}</span></button>`;
  }).join('');
  return `<p class="q-text">${label ? label + ' ' : ''}${esc(q.text)}${q.n > 1 ? ` <span class="badge">Escolha ${q.n}</span>` : ''}</p>${opts}` +
    (reveal ? `<div class="explain"><b>${isRight(q, st.sel) ? '✅ Correto!' : '❌ ' + (st.sel.length ? 'Não foi dessa vez.' : 'Não respondida.')}</b> ${esc(q.why)} <br><a href="#/aula/${q.lesson.id}">Revisar: ${esc(q.lesson.title)}</a></div>` : '');
}

const toggle = (q, st, oi) => {
  if (q.n === 1) st.sel = [oi];
  else if (st.sel.includes(oi)) st.sel = st.sel.filter(x => x !== oi);
  else if (st.sel.length < q.n) st.sel.push(oi);
};
const recordAnswer = (q, ok) => { if (ok) delete S.wrong[q.id]; else S.wrong[q.id] = (S.wrong[q.id] || 0) + 1; };

/* Quiz com correção imediata (aulas, treino e caderno de erros). */
function runQuiz(el, list, onFinish) {
  let i = 0, hits = 0;
  const step = () => {
    const q = list[i], st = prepare(q);
    let revealed = false;
    const draw = () => {
      el.innerHTML = `<div class="card q"><div class="row between muted"><span>Questão ${i + 1} de ${list.length}</span><span>Acertos: ${hits}</span></div>
        ${questionHTML(q, st, revealed)}
        <div class="row" style="margin-top:14px">${revealed
          ? `<button class="btn primary" data-a="next">${i + 1 < list.length ? 'Próxima →' : 'Ver resultado'}</button>`
          : `<button class="btn primary" data-a="check" ${st.sel.length === q.n ? '' : 'disabled'}>Responder</button>`}</div></div>`;
      $$('.opt', el).forEach(b => b.onclick = () => { toggle(q, st, +b.dataset.oi); draw(); });
      const check = $('[data-a=check]', el), next = $('[data-a=next]', el);
      if (check) check.onclick = () => { revealed = true; const ok = isRight(q, st.sel); if (ok) hits++; recordAnswer(q, ok); save(); draw(); };
      if (next) next.onclick = () => { if (++i < list.length) step(); else finish(); };
    };
    draw();
  };
  const finish = () => {
    const p = pct(hits, list.length);
    el.innerHTML = `<div class="card" style="text-align:center"><div class="score">${p}%</div><p>${hits} de ${list.length} corretas. ${p >= 80 ? 'Excelente, domínio sólido! 🎉' : p >= 70 ? 'Bom! Revise os erros para ganhar margem.' : 'Vale reler o conteúdo e tentar de novo.'}</p><button class="btn primary" data-a="again">Refazer</button></div>`;
    $('[data-a=again]', el).onclick = () => { i = 0; hits = 0; list = shuffle(list); step(); };
    if (onFinish) onFinish(p);
  };
  step();
}

/* ---------- widgets interativos ---------- */
const widgets = {
  explore(el, w) {
    el.innerHTML = `<h3>🔎 ${w.title}</h3><div class="chips">${w.items.map((it, i) => `<button class="chip" data-i="${i}">${it[0]}</button>`).join('')}</div><div class="panel" aria-live="polite"><span class="muted">Clique em um item para explorar.</span></div>`;
    const seen = new Set();
    $$('.chip', el).forEach(b => b.onclick = () => {
      $$('.chip', el).forEach(x => x.classList.toggle('on', x === b));
      seen.add(b.dataset.i);
      $('.panel', el).innerHTML = `<b>${w.items[b.dataset.i][0]}</b><br>${w.items[b.dataset.i][1]}<br><small class="muted">${seen.size}/${w.items.length} explorados</small>`;
    });
  },
  sort(el, w) {
    const items = shuffle(w.items);
    let answered = 0, hits = 0;
    el.innerHTML = `<h3>🧩 ${w.title}</h3>${items.map((it, i) => `<div class="sort-item" data-i="${i}"><p>${it[0]}</p><div class="chips">${w.cats.map((c, k) => `<button class="chip" data-k="${k}">${c}</button>`).join('')}</div></div>`).join('')}<div class="row between"><b class="result" aria-live="polite"></b><button class="btn" data-a="reset">↻ Recomeçar</button></div>`;
    $$('.sort-item', el).forEach(box => $$('.chip', box).forEach(b => b.onclick = () => {
      const it = items[box.dataset.i], ok = +b.dataset.k === it[1];
      box.classList.add(ok ? 'right' : 'wrong');
      b.classList.add('on');
      $$('.chip', box).forEach(x => x.disabled = true);
      box.insertAdjacentHTML('beforeend', `<p class="why">${ok ? '✅' : '❌ Resposta: <b>' + w.cats[it[1]] + '</b>.'} ${it[2] || ''}</p>`);
      answered++; if (ok) hits++;
      $('.result', el).textContent = `${hits} acerto(s) em ${answered} de ${items.length}`;
    }));
    $('[data-a=reset]', el).onclick = () => widgets.sort(el, w);
  },
  iam(el) {
    el.innerHTML = `<h3>🔐 Simulador de avaliação de permissões</h3><p class="muted">Marque o que existe para a requisição e veja a decisão (mesma conta, versão simplificada).</p>
      <label class="check"><input type="checkbox" value="allow"> Uma política do usuário, grupo ou role concede <b>Allow</b></label>
      <label class="check"><input type="checkbox" value="deny"> Alguma política aplicável tem <b>Deny explícito</b></label>
      <label class="check"><input type="checkbox" value="scp"> A conta está sob uma SCP que <b>não permite</b> a ação</label><div class="panel" aria-live="polite"></div>`;
    const draw = () => {
      const v = Object.fromEntries($$('input', el).map(i => [i.value, i.checked]));
      $('.panel', el).innerHTML = v.deny ? '⛔ <b>NEGADO</b> — um Deny explícito vence qualquer Allow.'
        : v.scp ? '⛔ <b>NEGADO</b> — a SCP define o teto de permissões das contas-membro; nem o root dessas contas ultrapassa.'
        : v.allow ? '✅ <b>PERMITIDO</b> — há um Allow e nada o bloqueia.'
        : '⛔ <b>NEGADO</b> — negação implícita: tudo começa negado.';
    };
    $$('input', el).forEach(i => i.onchange = draw);
    draw();
  }
};

/* ---------- navegação ---------- */
function sidebar() {
  const route = location.hash || '#/';
  const link = (href, icon, text) => `<a href="${href}" class="${route === href ? 'active' : ''}">${icon} <span>${text}</span></a>`;
  $('#sidebar').innerHTML = link('#/', '🏠', 'Painel') + link('#/plano', '🗓️', 'Plano de estudos') +
    C.domains.map(d => `<h4 style="color:var(--d${d.id})">${d.id}. ${d.name}</h4>` + lessonsOf(d.id).map(l =>
      link('#/aula/' + l.id, `<span class="dot ${S.done[l.id] ? 'done' : ''}">${S.done[l.id] ? '✓' : ''}</span>`, l.title)).join('')).join('') +
    `<h4>Praticar</h4>` + link('#/simulado', '⏱️', 'Simulado cronometrado') + link('#/treino', '🎯', 'Treino por domínio') +
    link('#/erros', '📕', `Caderno de erros (${Object.keys(S.wrong).length})`) + link('#/flashcards', '🃏', 'Flashcards') +
    link('#/jogo', '🧠', 'Jogo de associação') + link('#/glossario', '📚', 'Glossário de serviços') + link('#/prova', '🏁', 'Estratégia de prova');
  const done = C.lessons.filter(l => S.done[l.id]).length, p = pct(done, C.lessons.length);
  $('#topBar').style.width = p + '%';
  $('#topPct').textContent = p + '%';
}

const page = html => { main.innerHTML = `<div class="wrap">${html}</div>`; return main.firstChild; };

function home() {
  const done = C.lessons.filter(l => S.done[l.id]).length;
  const next = C.lessons.find(l => !S.done[l.id]);
  const last = S.exams[S.exams.length - 1], best = S.exams.length ? Math.max(...S.exams.map(e => e.score)) : null;
  page(`<section class="hero"><h1>Sua trilha para o AWS Certified Cloud Practitioner</h1>
    <p>${C.lessons.length} aulas guiadas, ${questions.length} questões comentadas, ${cards.length} flashcards e simulado no formato da prova. Seu progresso fica salvo neste navegador.</p>
    <div class="row">${next ? `<a class="btn primary" href="#/aula/${next.id}">${done ? 'Continuar' : 'Começar'}: ${next.title} →</a>` : `<a class="btn primary" href="#/simulado">Trilha concluída! Fazer simulado →</a>`}<a class="btn" href="#/plano">Ver plano de estudos</a></div></section>
    <div class="grid">
      <div class="card stat"><b>${done}/${C.lessons.length}</b>aulas concluídas</div>
      <div class="card stat"><b>${best ?? '—'}</b>melhor simulado${last ? ` · último: ${last.score}` : ''}</div>
      <div class="card stat"><b>${Object.keys(S.wrong).length}</b>questões no caderno de erros</div>
      <div class="card stat"><b>${cards.filter(c => (S.boxes[c.id] || 0) >= 3).length}</b>flashcards dominados</div>
    </div>
    <h2>Domínios do exame</h2><div class="grid">${C.domains.map(d => {
      const ls = lessonsOf(d.id), n = ls.filter(l => S.done[l.id]).length;
      return `<a class="card tile domain" style="--c:var(--d${d.id})" href="#/aula/${(ls.find(l => !S.done[l.id]) || ls[0]).id}">${badge(d.id)}<h3>${d.name}</h3><div class="bar"><i style="width:${pct(n, ls.length)}%"></i></div><span class="muted">${n}/${ls.length} aulas</span></a>`;
    }).join('')}</div>
    <h2>Como é a prova</h2><div class="card prose"><ul>${C.examFacts.map(f => `<li>${f}</li>`).join('')}</ul></div>
    <h2>Seu progresso</h2><div class="card"><p class="muted" style="margin-top:0">Os dados ficam só neste navegador. Exporte para fazer backup ou trocar de computador.</p><div class="row">
      <button class="btn" id="exp">⬇ Exportar</button><label class="btn" tabindex="0">⬆ Importar<input type="file" id="imp" accept=".json" hidden></label><button class="btn" id="rst">🗑 Zerar tudo</button></div></div>`);
  $('#exp').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
    a.download = 'progresso-clf-c02.json'; a.click(); URL.revokeObjectURL(a.href);
  };
  $('#imp').onchange = async e => {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (!data || typeof data.done !== 'object') throw new Error('formato');
      S = Object.assign(blank(), data); save(); applyTheme(); render(); toast('Progresso importado');
    } catch (err) { toast('Arquivo inválido'); }
  };
  $('#rst').onclick = () => { if (confirm('Apagar todo o progresso, notas e histórico?')) { const theme = S.theme; S = blank(); S.theme = theme; save(); render(); } };
}

/* Estimativa: leitura de estudo (~110 palavras/min), questões e atividades. */
const readTime = l => Math.round((l.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 110 + l.quiz.length * 1.2 + 5) / 5) * 5;

function lessonPage(id, tab = 'aula') {
  const idx = C.lessons.findIndex(l => l.id === id);
  if (idx < 0) return home();
  const l = C.lessons[idx], prev = C.lessons[idx - 1], next = C.lessons[idx + 1];
  const el = page(`${badge(l.domain)} <span class="muted">${l.task ? 'Tarefa ' + l.task + ' · ' : ''}~${readTime(l)} min de estudo ·Aula ${idx + 1} de ${C.lessons.length}</span>
    <h1>${l.title}</h1>
    <div class="tabs" role="tablist">${[['aula', '📖 Aula'], ['cards', `🃏 Revisão (${l.cards.length})`], ['quiz', `✅ Quiz (${l.quiz.length})${S.best[l.id] != null ? ' · ' + S.best[l.id] + '%' : ''}`], ['notas', '📝 Notas']].map(t => `<button role="tab" data-t="${t[0]}" aria-selected="${t[0] === tab}">${t[1]}</button>`).join('')}</div>
    <div id="tabBody"></div>
    <div class="row between" style="margin-top:34px">${prev ? `<a class="btn" href="#/aula/${prev.id}">← Anterior</a>` : '<span></span>'}
      <button class="btn ${S.done[l.id] ? '' : 'primary'}" id="doneBtn">${S.done[l.id] ? '✓ Concluída (desfazer)' : 'Marcar como concluída'}</button>
      ${next ? `<a class="btn" href="#/aula/${next.id}">Próxima →</a>` : `<a class="btn" href="#/simulado">Simulado →</a>`}</div>`);
  const body = $('#tabBody', el);
  $$('[data-t]', el).forEach(b => b.onclick = () => lessonPage(id, b.dataset.t));
  $('#doneBtn', el).onclick = () => { if (S.done[id]) delete S.done[id]; else { S.done[id] = 1; toast('Aula concluída! 🎉'); } save(); sidebar(); lessonPage(id, tab); };
  if (tab === 'aula') {
    body.className = 'prose';
    body.innerHTML = l.html + `<div class="card" style="margin-top:28px;text-align:center"><p>Terminou a leitura? Fixe o conteúdo agora.</p><button class="btn primary" id="goQuiz">Fazer o quiz da aula</button></div>`;
    /* sumário da aula, gerado a partir dos títulos (antes de montar os widgets) */
    const heads = $$('h2, h3', body);
    heads.forEach((h, i) => h.id = 'sec' + i);
    body.insertAdjacentHTML('afterbegin', `<details class="toc"><summary>Nesta aula (${heads.length} seções)</summary>${heads.map(h => `<button class="${h.tagName.toLowerCase()}" data-go="${h.id}">${h.textContent}</button>`).join('')}</details>`);
    $$('[data-go]', body).forEach(b => b.onclick = () => $('#' + b.dataset.go).scrollIntoView());
    $$('table', body).forEach(t => { const d = document.createElement('div'); d.className = 'table-scroll'; t.replaceWith(d); d.append(t); });
    $$('[data-w]', body).forEach(slot => { const w = l.widgets[slot.dataset.w]; slot.className = 'widget'; widgets[w.type](slot, w); });
    $('#goQuiz', body).onclick = () => { lessonPage(id, 'quiz'); scrollTo(0, 0); };
  } else if (tab === 'cards') {
    body.innerHTML = `<p class="muted">Tente responder de cabeça e clique no cartão para virar.</p><div class="grid">${l.cards.map(c => flipHTML(c[0], c[1])).join('')}</div>`;
    bindFlips(body);
  } else if (tab === 'quiz') {
    runQuiz(body, shuffle(l.quiz), p => {
      S.best[id] = Math.max(p, S.best[id] || 0);
      if (p >= 70 && !S.done[id]) { S.done[id] = 1; toast('Aula concluída com ' + p + '%'); $('#doneBtn').textContent = '✓ Concluída (desfazer)'; $('#doneBtn').classList.remove('primary'); }
      save(); sidebar();
    });
  } else {
    body.innerHTML = `<p class="muted">Anote com suas palavras o que aprendeu. Salva automaticamente.</p><textarea aria-label="Notas da aula">${esc(S.notes[id] || '')}</textarea>`;
    $('textarea', body).oninput = e => { S.notes[id] = e.target.value; save(); };
  }
}

const flipHTML = (f, b, extra = '') => `<button class="flip ${extra}" aria-pressed="false"><span><span class="face front">${f}</span><span class="face back" aria-hidden="true">${b}</span></span></button>`;
const bindFlips = el => $$('.flip', el).forEach(b => b.onclick = () => {
  const on = b.classList.toggle('on');
  b.setAttribute('aria-pressed', on);
  $('.front', b).setAttribute('aria-hidden', on);
  $('.back', b).setAttribute('aria-hidden', !on);
});

const domainSelect = id => `<select id="${id}" aria-label="Domínio"><option value="0">Todos os domínios</option>${C.domains.map(d => `<option value="${d.id}">${d.id}. ${d.name}</option>`).join('')}</select>`;

function trainPage() {
  page(`<h1>🎯 Treino por domínio</h1><p class="muted">Correção imediata, com explicação. Sem cronômetro.</p><div class="row">${domainSelect('tDom')}<select id="tQty" aria-label="Quantidade"><option>10</option><option>20</option><option>30</option></select><button class="btn primary" id="go">Iniciar treino</button></div><div id="area"></div>`);
  $('#go').onclick = () => {
    const d = +$('#tDom').value;
    runQuiz($('#area'), shuffle(questions.filter(q => !d || q.lesson.domain === d)).slice(0, +$('#tQty').value), () => sidebar());
  };
}

function errorsPage() {
  const list = Object.keys(S.wrong).map(i => qById[i]).filter(Boolean).sort((a, b) => S.wrong[b.id] - S.wrong[a.id]);
  page(`<h1>📕 Caderno de erros</h1>${list.length
    ? `<p class="muted">${list.length} questão(ões). Ao acertar uma delas, ela sai do caderno. As mais erradas aparecem primeiro.</p><div id="area"></div>`
    : '<div class="card">Nenhum erro pendente. Faça quizzes e simulados: o que você errar aparece aqui.</div>'}`);
  if (list.length) runQuiz($('#area'), list.slice(0, 20), () => sidebar());
}

/* ---------- simulado ---------- */
let examTimer = null;
function buildExam() {
  /* Distribuição proporcional aos pesos dos domínios (soma = 65). */
  const quota = { 1: 16, 2: 19, 3: 22, 4: 8 };
  const picked = C.domains.flatMap(d => shuffle(questions.filter(q => q.lesson.domain === d.id)).slice(0, quota[d.id]));
  return { items: shuffle(picked).map(q => Object.assign(prepare(q), { flag: false })), cur: 0, end: Date.now() + EXAM_MIN * 60000 };
}
function examPage() {
  if (S.exam && !S.exam.items.every(it => qById[it.id])) S.exam = null;
  if (S.exam) return examRun();
  page(`<h1>⏱️ Simulado cronometrado</h1><div class="card prose"><ul><li><b>${EXAM_SIZE} questões</b> em <b>${EXAM_MIN} minutos</b>, sorteadas na proporção dos domínios.</li><li>Sem correção durante a prova. Você pode marcar questões para revisar.</li><li>Aqui todas as ${EXAM_SIZE} contam (na prova real, 15 não pontuam e não são identificadas).</li><li>A pontuação de 100 a 1000 é uma <b>estimativa linear</b>; a AWS usa uma escala própria. Mire em <b>800+</b> antes de agendar.</li><li>Se fechar a página, o simulado continua de onde parou (o relógio não pausa).</li></ul><button class="btn primary" id="start">Começar simulado</button></div>
    ${S.exams.length ? `<h2>Histórico</h2><div class="card prose"><div class="table-scroll"><table><tr><th>Data</th><th>Pontuação estimada</th><th>Acertos</th><th>Resultado</th></tr>${S.exams.slice().reverse().map(e => `<tr><td>${new Date(e.date).toLocaleString('pt-BR')}</td><td><b>${e.score}</b></td><td>${e.hits}/${e.total}</td><td>${e.score >= 700 ? '✅ Aprovado' : '❌ Abaixo de 700'}</td></tr>`).join('')}</table></div></div>` : ''}`);
  $('#start').onclick = () => { S.exam = buildExam(); save(); examRun(); };
}
function examRun() {
  clearInterval(examTimer);
  const E = S.exam;
  if (Date.now() >= E.end) return examFinish();
  const el = page('<div class="exam-head row between"><span id="count"></span><span class="timer" id="timer"></span><button class="btn" id="finish">Finalizar</button></div><div id="qbox"></div><div class="qnav" id="qnav"></div><p class="muted">Azul = respondida · faixa laranja = marcada para revisão.</p>');
  const tick = () => {
    const left = Math.max(0, E.end - Date.now()), s = Math.ceil(left / 1000), t = $('#timer');
    if (!t) return clearInterval(examTimer);
    t.textContent = `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    t.classList.toggle('low', s < 600);
    if (!left) examFinish();
  };
  const draw = () => {
    const st = E.items[E.cur], q = qById[st.id];
    $('#count', el).textContent = `${E.items.filter(x => x.sel.length === qById[x.id].n).length}/${E.items.length} respondidas`;
    $('#qbox', el).innerHTML = `<div class="card q">${questionHTML(q, st, false, E.cur + 1 + '.')}<div class="row between" style="margin-top:14px"><button class="btn" id="back" ${E.cur ? '' : 'disabled'}>← Anterior</button><button class="btn" id="flag">${st.flag ? '🚩 Desmarcar' : '🏳️ Marcar para revisar'}</button><button class="btn primary" id="fwd" ${E.cur < E.items.length - 1 ? '' : 'disabled'}>Próxima →</button></div></div>`;
    $('#qnav', el).innerHTML = E.items.map((x, i) => `<button class="${x.sel.length === qById[x.id].n ? 'ans' : ''} ${x.flag ? 'flag' : ''} ${i === E.cur ? 'cur' : ''}" data-i="${i}">${i + 1}</button>`).join('');
    $$('.opt', el).forEach(b => b.onclick = () => { toggle(q, st, +b.dataset.oi); save(); draw(); });
    $$('#qnav button', el).forEach(b => b.onclick = () => { E.cur = +b.dataset.i; save(); draw(); });
    $('#back', el).onclick = () => { E.cur--; save(); draw(); };
    $('#fwd', el).onclick = () => { E.cur++; save(); draw(); };
    $('#flag', el).onclick = () => { st.flag = !st.flag; save(); draw(); };
  };
  $('#finish', el).onclick = () => {
    const open = E.items.filter(x => x.sel.length !== qById[x.id].n).length;
    if (confirm(open ? `Há ${open} questão(ões) sem resposta completa. Finalizar mesmo assim?` : 'Finalizar o simulado?')) examFinish();
  };
  draw(); tick();
  examTimer = setInterval(tick, 1000);
}
function examFinish() {
  clearInterval(examTimer);
  const E = S.exam;
  const results = E.items.map(st => { const q = qById[st.id], ok = isRight(q, st.sel); recordAnswer(q, ok); return { q, st, ok }; });
  const hits = results.filter(r => r.ok).length;
  const score = Math.round(100 + 900 * hits / results.length);
  S.exams.push({ date: Date.now(), score, hits, total: results.length });
  S.exam = null; save(); sidebar();
  const el = page(`<h1>Resultado do simulado</h1><div class="card" style="text-align:center"><div class="score" style="color:var(--${score >= 700 ? 'ok' : 'bad'})">${score}</div><p><b>${score >= 700 ? '✅ Acima do corte de 700' : '❌ Abaixo do corte de 700'}</b> (estimativa) · ${hits}/${results.length} acertos</p></div>
    <h2>Desempenho por domínio</h2><div class="card">${C.domains.map(d => { const r = results.filter(x => x.q.lesson.domain === d.id), h = r.filter(x => x.ok).length; return `<div style="--c:var(--d${d.id})"><div class="row between"><span>${d.name}</span><b>${h}/${r.length} (${pct(h, r.length)}%)</b></div><div class="bar"><i style="width:${pct(h, r.length)}%"></i></div></div>`; }).join('')}</div>
    <h2>Revisão</h2><div class="row"><button class="btn" id="onlyBad">Só os erros</button><button class="btn" id="all">Todas</button><button class="btn primary" id="newOne">Novo simulado</button></div><div id="review"></div>`);
  const review = onlyBad => { $('#review', el).innerHTML = results.map((r, i) => onlyBad && r.ok ? '' : `<div class="card q">${questionHTML(r.q, r.st, true, i + 1 + '.')}</div>`).join('') || '<p>Nenhum erro. 🏆</p>'; };
  $('#onlyBad', el).onclick = () => review(true);
  $('#all', el).onclick = () => review(false);
  $('#newOne', el).onclick = () => examPage();
  review(true); scrollTo(0, 0);
}

/* ---------- flashcards (repetição espaçada, caixas de Leitner) ---------- */
function cardsPage() {
  page(`<h1>🃏 Flashcards</h1><p class="muted">Repetição por caixas: o que você erra volta primeiro; após 3 acertos seguidos o cartão fica "dominado".</p><div class="row">${domainSelect('fDom')}<span id="fStat" class="muted"></span></div><div id="area"></div>`);
  let current = null;
  const next = () => {
    const d = +$('#fDom').value, pool = cards.filter(c => !d || c.lesson.domain === d);
    const low = Math.min(...pool.map(c => S.boxes[c.id] || 0));
    let cand = pool.filter(c => (S.boxes[c.id] || 0) === low);
    if (cand.length > 1) cand = cand.filter(c => c !== current);
    current = shuffle(cand)[0];
    $('#fStat').textContent = `${pool.filter(c => (S.boxes[c.id] || 0) >= 3).length}/${pool.length} dominados`;
    $('#area').innerHTML = flipHTML(current.front, current.back, 'big') + `<div class="row" style="justify-content:center"><button class="btn" id="no">😕 Não sabia</button><button class="btn primary" id="yes">😎 Sabia</button></div><p class="muted" style="text-align:center">${current.lesson.title} · caixa ${low}</p>`;
    bindFlips($('#area'));
    $('#no').onclick = () => { S.boxes[current.id] = 0; save(); next(); };
    $('#yes').onclick = () => { S.boxes[current.id] = (S.boxes[current.id] || 0) + 1; save(); next(); };
  };
  $('#fDom').onchange = next;
  next();
}

/* ---------- jogo de associação ---------- */
let gameTimer = null;
function gamePage() {
  page(`<h1>🧠 Jogo de associação</h1><p class="muted">Ligue cada serviço à sua função. 6 pares por rodada.</p><div class="row between"><button class="btn primary" id="go">Nova rodada</button><span id="gStat">${S.match ? 'Recorde: ' + S.match + 's' : ''}</span></div><div id="area" style="margin-top:16px"></div>`);
  $('#go').onclick = () => {
    clearInterval(gameTimer);
    const pairs = shuffle(C.glossary).slice(0, 6);
    const left = shuffle(pairs.map((p, i) => [i, p[0]])), right = shuffle(pairs.map((p, i) => [i, p[2]]));
    const area = $('#area'), t0 = Date.now();
    area.innerHTML = `<div class="match">${left.map((v, r) => `<button data-s="0" data-i="${v[0]}"><b>${v[1]}</b></button><button data-s="1" data-i="${right[r][0]}">${right[r][1]}</button>`).join('')}</div>`;
    let sel = null, found = 0, errors = 0;
    const secs = () => Math.round((Date.now() - t0) / 1000);
    gameTimer = setInterval(() => { const g = $('#gStat'); if (!g || !area.isConnected) return clearInterval(gameTimer); g.textContent = `⏱ ${secs()}s · erros: ${errors}`; }, 500);
    $$('button', area).forEach(b => b.onclick = () => {
      $$('.no', area).forEach(x => x.classList.remove('no'));
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      sel.classList.remove('sel');
      if (sel.dataset.i === b.dataset.i) {
        [sel, b].forEach(x => { x.classList.add('ok'); x.disabled = true; });
        if (++found === pairs.length) {
          clearInterval(gameTimer);
          const t = secs(); if (!S.match || t < S.match) { S.match = t; save(); }
          $('#gStat').textContent = `🏆 ${t}s com ${errors} erro(s) · recorde: ${S.match}s`;
        }
      } else { errors++; [sel, b].forEach(x => x.classList.add('no')); }
      sel = null;
    });
  };
  $('#go').click();
}

/* ---------- glossário ---------- */
function glossaryPage() {
  const cats = [...new Set(C.glossary.map(g => g[1]))].sort();
  page(`<h1>📚 Glossário de serviços</h1><div class="row" style="flex-wrap:nowrap"><input type="search" id="s" placeholder="Busque por nome ou função (ex.: fila, DNS, auditoria)" aria-label="Buscar"><select id="cat" aria-label="Categoria"><option value="">Todas</option>${cats.map(c => `<option>${c}</option>`).join('')}</select></div><p class="muted" id="n"></p><div class="prose" id="list"></div>`);
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const draw = () => {
    const term = norm($('#s').value), c = $('#cat').value;
    const r = C.glossary.filter(g => (!c || g[1] === c) && norm(g.join(' ')).includes(term)).sort((a, b) => a[0].localeCompare(b[0]));
    $('#n').textContent = r.length + ' serviço(s)';
    $('#list').innerHTML = `<div class="table-scroll"><table><tr><th>Serviço</th><th>Categoria</th><th>Para que serve</th></tr>${r.map(g => `<tr><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join('')}</table></div>`;
  };
  $('#s').oninput = draw; $('#cat').onchange = draw;
  draw();
}

/* ---------- plano e estratégia ---------- */
function planPage() {
  page(`<h1>🗓️ Plano de estudos de 4 semanas</h1><p class="muted">Cada aula mostra o tempo estimado de estudo: some os da semana e divida pelos seus dias. Se não couber em 4 semanas, estenda o prazo em vez de pular os cenários.</p>${C.plan.map((w, i) => `<div class="card q"><h3 style="margin-top:0">${w[0]}</h3>${w[1].map((t, j) => `<label class="check"><input type="checkbox" data-k="${i}-${j}" ${S.plan[i + '-' + j] ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`).join('')}`);
  $$('[data-k]').forEach(c => c.onchange = () => { S.plan[c.dataset.k] = c.checked; save(); });
}
const tipsPage = () => page(`<h1>🏁 Estratégia de prova</h1><div class="prose">${C.strategy}</div>`);

/* ---------- roteador e tema ---------- */
function render() {
  clearInterval(examTimer); clearInterval(gameTimer);
  const [, route = '', arg] = location.hash.split('/');
  const pages = { aula: () => lessonPage(arg), simulado: examPage, treino: trainPage, erros: errorsPage, flashcards: cardsPage, jogo: gamePage, glossario: glossaryPage, plano: planPage, prova: tipsPage };
  sidebar();
  (pages[route] || home)();
  $('#sidebar').classList.remove('open');
}
const applyTheme = () => { document.documentElement.dataset.theme = S.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); };
$('#themeBtn').onclick = () => { S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); };
$('#menuBtn').onclick = () => $('#sidebar').classList.toggle('open');
main.addEventListener('click', () => $('#sidebar').classList.remove('open'));
addEventListener('hashchange', () => { render(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
applyTheme();
render();
})();
