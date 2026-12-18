/* Almeida e Corrêa · scripts do site */
{
/* abrir sempre no início da página (sem restaurar a rolagem anterior), salvo links com #âncora */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) { window.scrollTo(0, 0); addEventListener('pageshow', () => { if (!location.hash) window.scrollTo(0, 0); }); }
const $ = i => document.getElementById(i);
const home = document.body.classList.contains('home');
const reduce = false; /* o movimento faz parte do design; mantido mesmo com "reduzir animações" */

/* ---------- página inicial ---------- */
if (home) {
  const tabs = [
    ['o escritório', 'São 15 anos unindo experiência e comprometimento, com advogados qualificados em Balneário Camboriú e Bombinhas.', 'Fundado em 2011, o escritório Almeida e Corrêa Advogados Associados surgiu da sociedade entre o Dr. Leonildo Laureano Corrêa e o Dr. Lucas Almeida Beiersdorf. Atua em Direito Imobiliário e regularização de imóveis, Sucessões e patrimônio e Direito de Família, com segurança jurídica e celeridade.', 'conheça as áreas', '#areas'],
    ['advogado online', 'Sem tempo? Faça sua consulta utilizando nosso sistema de Advogado Online, de forma segura e rápida.', 'Evite trânsito, filas ou aglomeração. Mais tempo para você se preocupar com o que realmente importa. Pensando em oferecer maior comodidade, o escritório Almeida e Corrêa oferece consultoria online.', 'mais informações', '#online'],
    ['dúvidas', 'Você tem dúvidas, nós temos as respostas.', 'Tão importante quanto ter conhecimento é compartilhar conhecimento. Conteúdo totalmente gratuito e para todos.', 'ver as dúvidas', '#duvidas']];
  const offices = [
    ['Balneário Camboriú', 'Rua 3122, 195 - Sala 01, Centro<br>88330-290', 'Rua 3122, 195, Balneário Camboriú, SC'],
    ['Bombinhas', 'Av. Falcão, 1087, Sala 202, José Amândio<br>88215-000', 'Av. Falcão, 1087, Bombinhas, SC']];
  const faq = [
    ['Inventário, herança e planejamento patrimonial', 'Inventário em cartório ou na Justiça, prazos, testamento, doação e holding familiar.', 'sucessoes'],
    ['Família', 'Divórcio, união estável, regime de bens, partilha, pensão e guarda.', 'familia'],
    ['Imobiliário e regularização', 'Compra e venda, contratos, usucapião, retificação de área e averbação de construção.', 'imobiliario']];

  /* título palavra por palavra */
  const h = $('h1'); let k = 0;
  [...h.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { f.append(t); return; }
        const s = document.createElement('span'); s.className = 'w'; s.textContent = t; s.style.transitionDelay = (.25 + k++ * .08) + 's'; f.append(s);
      });
      n.replaceWith(f);
    } else if (n.tagName === 'EM') { n.className = 'w'; n.style.transitionDelay = (.25 + k++ * .08) + 's'; }
  });
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

  /* fotos do topo */
  const sl = [...document.querySelectorAll('.sl')]; let cur = 0, timer, paused = false;
  $('dots').innerHTML = sl.map((_, i) => `<button class="dot${i ? '' : ' on'}" type="button" aria-label="Foto ${i + 1}"></button>`).join('');
  const dots = [...document.querySelectorAll('.dot')];
  const go = i => { sl[cur].classList.remove('on'); dots[cur].classList.remove('on'); cur = (i + sl.length) % sl.length; sl[cur].classList.add('on'); dots[cur].classList.add('on'); run(); };
  const run = () => { const p = $('prog'); p.classList.remove('run'); void p.offsetWidth; clearTimeout(timer); if (paused || reduce) return; p.classList.add('run'); timer = setTimeout(() => go(cur + 1), 5500); };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $('pause') && $('pause').addEventListener('click', e => { paused = !paused; e.currentTarget.classList.toggle('off', paused); e.currentTarget.setAttribute('aria-label', paused ? 'Continuar imagens' : 'Pausar imagens'); run(); });
  run();

  /* abas */
  let tab = 0; const lead = $('lead');
  const setLead = t => { lead.innerHTML = t.split(' ').map(w => `<span>${w}</span>`).join(' '); inkLead(); };
  const drawTabs = () => { $('tabs').innerHTML = tabs.map((t, i) => `<button class="tb" role="tab" type="button" aria-selected="${i === tab}" data-i="${i}"><span>${t[0]}<span class="dt">.</span></span><span class="ar" aria-hidden="true">→</span></button>`).join(''); };
  const showTab = (i, anim) => { tab = i; drawTabs(); const t = tabs[i]; const put = () => { setLead(t[1]); $('body').textContent = t[2]; $('cta').textContent = t[3]; $('cta').setAttribute('href', t[4]); $('pn').classList.remove('fade'); }; if (anim && !reduce) { $('pn').classList.add('fade'); setTimeout(put, 300); } else put(); };
  $('tabs').addEventListener('click', e => { const b = e.target.closest('.tb'); if (b) showTab(+b.dataset.i, true); });
  window.inkLead = function () { const ws = [...lead.querySelectorAll('span')]; const r = lead.getBoundingClientRect(); const vh = innerHeight; const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .45))); const n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); };
  const inkLead = window.inkLead;
  showTab(0, false);

  /* escritórios */
  let of = 0;
  const drawOf = () => { $('otabs').innerHTML = offices.map((o, i) => `<button class="ot" role="tab" type="button" aria-selected="${i === of}" data-i="${i}">${o[0]}</button>`).join(''); $('oaddr').innerHTML = offices[of][1]; $('rota').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(offices[of][2]); document.querySelectorAll('.mk').forEach((m, i) => m.classList.toggle('act', i === of)); };
  $('otabs').addEventListener('click', e => { const b = e.target.closest('.ot'); if (b) { of = +b.dataset.i; drawOf(); } }); drawOf();

  /* dúvidas */
  const fq = $('faq'); const cats = JSON.parse(fq.dataset.cats || '{}');
  fq.innerHTML = faq.map((q, i) => `<div class="qa${i ? '' : ' open'}"><button class="qb" type="button" aria-expanded="${!i}">${q[0]}<b aria-hidden="true">+</b></button><div class="qp"><div><p>${q[1]} <a href="${cats[q[2]] || fq.dataset.blog}" style="color:var(--ink);border-bottom:1px solid currentColor">ver os artigos</a></p></div></div></div>`).join('') + `<p style="margin:22px 0 0;font-size:15px;color:var(--mute)">Para analisar o seu caso, <a href="#online" style="color:var(--ink);border-bottom:1px solid currentColor">envie um resumo pelo formulário</a>.</p>`;
  fq.addEventListener('click', e => { const b = e.target.closest('.qb'); if (!b) return; const q = b.parentElement; const o = !q.classList.contains('open'); document.querySelectorAll('.qa').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); }); if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); } });

  /* números contando */
  window.countUp = el => { const to = +el.dataset.to; if (reduce) { el.textContent = to; return; } const from = to > 100 ? to - 60 : 0; const t0 = performance.now(); const d = 1800; const f = t => { const p = Math.min(1, (t - t0) / d); const e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(f); }; el.textContent = from; requestAnimationFrame(f); };
  document.querySelectorAll('.nums .nc').forEach((el, i) => el.style.transitionDelay = (i * .08) + 's');
  document.querySelectorAll('.nums .clip').forEach((el, i) => el.style.transitionDelay = (.1 + i * .15) + 's');
}

/* ---------- todas as páginas ---------- */

/* revelar ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const t = e.target; t.classList.add('in');
  if (window.countUp) t.querySelectorAll('[data-to]').forEach(window.countUp);
  t.querySelectorAll('.clip').forEach(c => c.classList.add('in')); io.unobserve(t);
}), { threshold: .12 });
document.querySelectorAll('.rv,.map,.nums,.art-capa').forEach(el => io.observe(el));

/* formulário: depois de enviado, rola até a confirmação */
if (/[?&](enviado|erro)/.test(location.search)) { const f = $('fm'); if (f) setTimeout(() => f.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400); }

/* prévia estática: o formulário não envia de verdade */
document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const o = f.querySelector('.ok'); if (o) { o.textContent = 'Esta é uma prévia: no site final, a mensagem vai direto para o e-mail do escritório.'; o.hidden = false; } }));

/* cookies (LGPD): só carrega a tag do Google depois de aceitar */
const ck = $('ck2'); const gtag = document.body.dataset.gtag;
const loadTag = () => { if (!gtag || window.dataLayer) return; const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + gtag; document.head.append(s); window.dataLayer = []; window.gtag = function () { dataLayer.push(arguments); }; gtag_('js', new Date()); gtag_('config', gtag); function gtag_() { window.gtag.apply(null, arguments); } };
let consent = null; try { consent = localStorage.getItem('aec-cookies'); } catch (e) {}
if (consent === '1') loadTag();
if (consent !== null && ck) ck.remove();
document.querySelectorAll('[data-ck]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.ck; try { localStorage.setItem('aec-cookies', v); } catch (e) {} if (v === '1') loadTag(); ck.classList.add('gone'); }));

/* menu em tela cheia */
const nv = $('nv'), mb = $('menuBtn');
const openNav = o => { nv.classList.toggle('open', o); nv.setAttribute('aria-hidden', !o); mb && mb.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o); if (o) setTimeout(() => $('nvx').focus(), 300); };
mb && mb.addEventListener('click', () => openNav(true));
$('barMenu').addEventListener('click', () => openNav(true));
$('nvx').addEventListener('click', () => openNav(false));
nv.addEventListener('click', e => { if (e.target.closest('nav a,[data-close]')) openNav(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nv.classList.contains('open')) openNav(false); });

/* barra fixa, parallax e botão do WhatsApp */
const bar = $('bar'), par = $('par'), hero = $('topo');
const sw = $('slides'), h1 = home ? $('h1') : null, hs = $('hsub');
const talk = document.querySelector('.talk');
const onScroll = () => {
  if (ck && scrollY > 300) ck.classList.add('show');
  if (home) {
    talk && talk.classList.toggle('hid', innerWidth <= 900 && scrollY < hero.offsetHeight * .6);
    bar.classList.toggle('on', scrollY > hero.offsetHeight - 80);
    const y = Math.min(scrollY, hero.offsetHeight);
    sw.style.transform = `translateY(${y * .45}px)`;
    h1.style.transform = `translateY(${-y * .35}px)`;
    h1.style.opacity = Math.max(0, 1 - y / (hero.offsetHeight * .55));
    hs.style.translate = `0 ${-y * .35}px`; hs.style.opacity = h1.style.opacity;
    window.inkLead && window.inkLead();
  }
  const pg = $('lprog'); if (pg) { const art = document.querySelector('.art-body'); if (art) { const r = art.getBoundingClientRect(); pg.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight * .4 - r.top) / r.height))})`; } }
  if (par && !reduce) { const r = par.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) par.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -.22}px) scale(1.08)`; }
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
if (!home && ck) setTimeout(() => ck.classList.add('show'), 1500);
}
