'use strict';
const DOMAINS = {
  manipulation: {name: 'Manipulation', en: 'Arms and dexterous hands', c: '#0f8b7d'},
  mobile: {name: 'Mobile manipulation', en: 'Household mobile robots', c: '#3f6fb5'},
  locomotion: {name: 'Locomotion', en: 'Legged and wheel-legged', c: '#e0742b'},
  driving: {name: 'Driving', en: 'Wheeled vehicles', c: '#8c6bb1'},
  aerial: {name: 'Aerial', en: 'Drones', c: '#c99a2e'},
};
const MODELS = ['Astra', 'Opus', 'K3', 'DPSK', 'Gemini'];
const state = {domain: 'all', model: 'Astra', score: 'all', q: ''};
const requestedModel = new URLSearchParams(location.search).get('model');
if (MODELS.includes(requestedModel)) state.model = requestedModel;

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'style') n.style.cssText = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null) n.append(k instanceof Node ? k : String(k));
  return n;
}
const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '—';
const scoreBadge = s => s === 1 ? el('span', {class: 's1'}, 'Success') : s === 0 ? el('span', {class: 's0'}, 'Failure') : el('span', {class: 'sn'}, 'Unscored');
const stopClass = r => r.stop === 'reached step budget' ? 'stop horizon' : 'stop';

const FULL = {Astra: 'GPT-6 Astra', Opus: 'Opus 5.5', K3: 'Kimi K3', DPSK: 'DeepSeek V4.1 Flash', Gemini: 'Gemini 3.8 Flash'};

function paired(runs) {
  const key = r => r.bench + '/' + r.task;
  const astra = Object.fromEntries(runs.filter(r => r.model === 'Astra').map(r => [key(r), r]));
  const others = runs.filter(r => r.model !== 'Astra');
  const keys = [...new Set(others.map(key))].filter(k => astra[k]);
  document.getElementById('paired-note').textContent = `· ${keys.length} tasks. Each cell: outcome · control steps used / budget. Click a cell to play its recording.`;
  const t = document.getElementById('paired');
  t.append(el('tr', {}, el('th', {}, 'Task'), MODELS.map(m => el('th', {}, RWPlayer.fullName(m)))));
  for (const k of keys) {
    const a = astra[k];
    t.append(el('tr', {}, el('td', {}, a.title_en),
      MODELS.map(m => {
        const r = m === 'Astra' ? a : others.find(x => x.model === m && key(x) === k);
        if (!r) return el('td', {class: 'muted'}, 'not run');
        return el('td', {}, RWPlayer.bind(el('span', {class: 'cell-link'}, scoreBadge(r.score)), r), stepCell(r, 'en'));
      })));
  }
}

// Control steps actually executed vs the task budget; only shown when the attempt has a score.
function stepCell(r, lang) {
  if (r.score === null || typeof r.steps !== 'number' || !r.limit) return null;
  const n = Math.min(r.steps, r.limit); // capped at the budget for display
  return el('span', {class: 'pstep'},
    el('span', {class: 'pstep-n'}, `${n}/${r.limit}`),
    el('span', {class: 'pstep-bar'}, el('i', {style: `width:${Math.min(100, 100 * r.steps / r.limit)}%`})));
}

function seg(id, opts, field) {
  const box = document.getElementById(id);
  opts.forEach(([v, label]) => box.append(el('button', {type: 'button', 'data-v': v, class: state[field] === v ? 'on' : null,
    onclick: () => { state[field] = v; [...box.children].forEach(b => b.classList.toggle('on', b.dataset.v === v)); render(); }}, label)));
}

let ALL = [];
function card(r, i) {
  const thumb = el('div', {class: 'thumb'},
    r.poster ? el('img', {src: RWPlayer.thumb(r), alt: '', loading: 'lazy', decoding: 'async'}) : null,
    scoreBadge(r.score), r.views > 1 ? el('span', {class: 'views'}, `${r.views} views`) : null);
  const a = el('div', {class: 'card', style: `animation-delay:${Math.min(i, 24) * 25}ms`},
    thumb,
    el('div', {class: 'meta'},
      el('div', {class: 'src'}, `#${r.id}`),
      el('h4', {}, r.title_en),
      el('div', {class: 'row'}, el('span', {}, RWPlayer.fullName(r.model)), el('span', {}, RWPlayer.mediaLabel(r)))));
  RWPlayer.bind(a, r);
  if (RWPlayer.canPlay(r)) {
    let v = null;
    a.addEventListener('mouseenter', () => {
      v = el('video', {src: r.video, muted: true, loop: true, playsinline: true, autoplay: true});
      v.muted = true; thumb.append(v);
    });
    a.addEventListener('mouseleave', () => { if (v) { v.remove(); v = null; } });
  }
  return a;
}
function render() {
  const rs = ALL.filter(r => r.model === state.model)
    .filter(r => state.domain === 'all' || r.domain === state.domain)
    .filter(r => state.score === 'all' || String(r.score) === state.score || (state.score === 'none' && r.score === null))
    .filter(r => !state.q || [r.title_en, r.title, r.bench_name, r.task, r.id].join(' ').toLowerCase().includes(state.q));
  const box = document.getElementById('cards');
  box.replaceChildren(...rs.slice(0, state.shown).map(card));
  document.getElementById('gallery-count').textContent = `${rs.length} runs · ${state.model}`;
  const more = document.getElementById('more-cards');
  more.hidden = rs.length <= state.shown;
  more.textContent = `Show more (${rs.length - Math.min(rs.length, state.shown)} left)`;
}
state.shown = 12;
function setupMore() {
  const more = el('button', {type: 'button', id: 'more-cards', class: 'more-btn', onclick: () => { state.shown += 24; render(); }});
  document.getElementById('cards').after(more);
  document.getElementById('filters').addEventListener('click', e => { if (e.target.closest('button')) state.shown = 12; }, true);
  const q = document.getElementById('task-search');
  if (q) q.addEventListener('input', () => { state.q = q.value.trim().toLowerCase(); state.shown = 12; render(); });
}
const bjt = iso => iso ? new Date(iso).toLocaleString('sv-SE', {timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'}) + ' (UTC+8)' : '—';

RWData('/data/data.json').then(data => {
  ALL = data.runs;
  paired(ALL);
  seg('f-model', MODELS.map(m => [m, FULL[m]]), 'model');
  seg('f-domain', [['all', 'All domains'], ...Object.entries(DOMAINS).map(([k, d]) => [k, d.name])], 'domain');
  seg('f-score', [['all', 'All'], ['1', 'Success'], ['0', 'Failure'], ['none', 'Unscored']], 'score');
  setupMore();
  render();
  document.getElementById('foot').textContent = `Data updated ${bjt(data.opusk3_generated || data.astra_generated)} · ${data.registered} tasks per model`;
}).catch(e => { document.getElementById('cards').textContent = 'Failed to load data: ' + e; });
