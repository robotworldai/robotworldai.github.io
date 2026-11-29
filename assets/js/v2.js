'use strict';
// Homepage v2: hero wall, ranked leaderboard, findings in numbers, benchmark cards, scroll and ranking motion.
// Uses DOMAINS, MODELS, FULL and el() from home.js / home-zh.js and RWPlayer from player.js.
(() => {
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (en, cn) => zh ? cn : en;
  const title = r => zh ? r.title : r.title_en;
  const ORDER = Object.keys(DOMAINS);
  const key = r => r.bench + '-' + r.task;

  const VENDORS = {
    openai: ['OpenAI', 'O', '#10a37f'], anthropic: ['Anthropic', 'A', '#c96442'], google: ['Google', 'G', '#4285f4'],
    deepseek: ['DeepSeek', 'D', '#4d6bfe'], moonshot: ['Moonshot AI', 'K', '#1f2328'], tencent: ['Tencent', 'H', '#0052d9'],
    zhipu: ['Zhipu AI', 'Z', '#3b4cca'],
  };
  const PAPER_VENDOR = {Astra: 'openai', Opus: 'anthropic', K3: 'moonshot', DPSK: 'deepseek', Gemini: 'google'};
  // Paper models listed next to the CLI-agent results, which already include Opus 5.5 and DeepSeek V4.1 Flash.
  const PAPER_ROWS = ['Astra', 'K3', 'Gemini'];
  const PAPER_AGENT = {Astra: 'Codex · xhigh', K3: 'Claude Code · high/xhigh', Gemini: 'Antigravity · high'};
  const UPSTREAM = {
    robodojo: 'https://github.com/RoboDojo-Benchmark/RoboDojo', robolab: 'https://github.com/NVlabs/RoboLab',
    bench2dex: 'https://github.com/Bench2Dex/Bench2Dex', ai_cps: 'https://github.com/zhehuazhou/ai-cps-robotics-benchmark',
    reflexbench: 'https://github.com/LxRoboticsLab/ReflexBench', robocasa: 'https://github.com/robocasa/robocasa',
    behavior_1k: 'https://github.com/StanfordVL/BEHAVIOR-1K', wheeledlab: 'https://github.com/UWRobotLearning/WheeledLab',
    omnidrones: 'https://github.com/btx0424/OmniDrones', volleybots: 'https://github.com/thu-uav/VolleyBots',
    digit: 'https://github.com/isaac-sim/IsaacLab', flamingo: 'https://github.com/jaykorea/Isaac-RL-Two-wheel-Legged-Bot',
    go2_push: 'https://github.com/BrandoUlissi/isaaclab-go2-locomotion', humanoid_soccer: 'https://github.com/TeleHuman/HumanoidSoccer',
    omniisaacgymenvs: 'https://github.com/isaac-sim/OmniIsaacGymEnvs', robot_lab: 'https://github.com/agilexrobotics/robot_lab',
    steadytray: 'https://github.com/AllenHuangGit/SteadyTray', ttrl: 'https://github.com/purdue-tracelab/TTRL-ICRA2026',
    wheel_legged: 'https://github.com/zyicome/Wheel-Legged-Lab', wheeled_quadruped: 'https://github.com/MickyasTA/wheeled_quadruped_robot',
  };

  // Cover image for benchmarks whose first recording opens on a dark frame.
  const COVER = {behavior_1k: 'clean_up_your_desk'};

  // Stable pseudo-random order so the wall mixes benchmarks without changing between visits.
  const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ease = x => 1 - (1 - x) ** 3;
  const ticking = new WeakMap();

  // Sets a node's text and counts its first number up from `from`.
  function countUp(node, text, from = 0, ms = 900) {
    cancelAnimationFrame(ticking.get(node));
    node.textContent = text;
    const m = /\d+(?:\.(\d+))?/.exec(text);
    if (reduce || !m || parseFloat(m[0]) === from) return;
    const to = parseFloat(m[0]), dec = m[1] ? m[1].length : 0;
    const show = v => { node.textContent = text.slice(0, m.index) + v.toFixed(dec) + text.slice(m.index + m[0].length); };
    let t0;
    const step = now => {
      if (t0 === undefined) t0 = now;
      const p = Math.min(1, (now - t0) / ms);
      show(from + (to - from) * ease(p));
      if (p < 1) ticking.set(node, requestAnimationFrame(step));
    };
    show(from);
    ticking.set(node, requestAnimationFrame(step));
  }

  function grow(bars) {
    if (!bars.length) return;
    const widths = [...bars].map(i => i.style.width);
    bars.forEach(i => { i.style.transition = 'none'; i.style.width = '0%'; });
    bars[0].getBoundingClientRect();
    bars.forEach((i, k) => { i.style.transition = ''; i.style.transitionDelay = `${150 + k * 60}ms`; i.style.width = widths[k]; });
  }

  // Fades blocks in the first time they scroll into view; blocks already on screen are left alone.
  function reveal(nodes) {
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        const n = e.target, d = Math.min(i, 8);
        io.unobserve(n);
        n.style.setProperty('--d', d);
        n.classList.add('v2-in');
        setTimeout(() => { n.classList.remove('v2-reveal', 'v2-in'); n.style.removeProperty('--d'); }, 1000 + d * 90);
        const b = n.parentElement.id === 'numbers' && n.querySelector('b');
        if (b) countUp(b, b.textContent, 0, 1200);
        grow(n.querySelectorAll('.v2-mini-track i, .v2-bars .v2-track i'));
      });
    }, {rootMargin: '0px 0px -8% 0px'});
    for (const n of nodes) {
      if (n.getBoundingClientRect().top < innerHeight) continue;
      n.classList.add('v2-reveal');
      io.observe(n);
    }
  }

  // Wall tiles play short muted loops cut from their recordings (assets/wall/); off for reduced motion and Save-Data.
  const loops = !reduce && !(navigator.connection && navigator.connection.saveData);

  function tile(r, i) {
    const node = el('div', {class: 'v2-tile', style: `animation-delay:${(i % 24) * 40}ms`},
      el('img', {src: RWPlayer.thumb(r), alt: '', decoding: 'async'}));
    if (!RWPlayer.canPlay(r)) return node;
    node.classList.add('play');
    node.addEventListener('click', () => RWPlayer.open(r));
    if (r.media_status && r.media_status !== 'video') return node;
    if (loops) {
      // Copies of a tile start at different points so the wall does not loop in step.
      node.append(el('video', {loop: true, playsinline: true, preload: 'none',
        'data-src': '/assets/wall/' + r.video.split('/').pop(), 'data-offset': hash(r.id + i) % 1000 / 1000}));
      return node;
    }
    if (!fine || reduce) return node;
    let timer = 0, video = null;
    node.addEventListener('pointerenter', () => {
      timer = setTimeout(() => {
        video = el('video', {src: r.video, muted: true, loop: true, playsinline: true, autoplay: true});
        video.muted = true;
        video.addEventListener('playing', () => node.classList.add('playing'), {once: true});
        node.append(video);
      }, 180);
    });
    node.addEventListener('pointerleave', () => {
      clearTimeout(timer);
      node.classList.remove('playing');
      if (video) { video.remove(); video = null; }
    });
    return node;
  }

  // Only loops inside the wall's frame play; all pause while the hero is off screen or the tab is hidden.
  function playLoops(box) {
    const vids = [...box.querySelectorAll('video[data-src]')];
    if (!vids.length || !('IntersectionObserver' in window)) return;
    const near = new Set();
    let onScreen = false;
    const sync = () => vids.forEach(v => {
      if (!onScreen || document.hidden || !near.has(v)) return v.pause();
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    });
    const inWall = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target));
      sync();
    }, {root: box});
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }).observe(box);
    document.addEventListener('visibilitychange', sync);
    for (const v of vids) {
      v.muted = true;
      v.addEventListener('loadedmetadata', () => { v.currentTime = v.dataset.offset * v.duration; }, {once: true});
      v.addEventListener('playing', () => v.parentElement.classList.add('playing'), {once: true});
      inWall.observe(v);
    }
  }

  function tilt(area, grid) {
    let frame = 0, x = 0, y = 0;
    const apply = () => { frame = 0; grid.style.setProperty('--mx', x.toFixed(3)); grid.style.setProperty('--my', y.toFixed(3)); };
    area.addEventListener('pointermove', e => {
      const b = area.getBoundingClientRect();
      x = Math.max(-1, Math.min(1, 2 * (e.clientX - b.left) / b.width - 1));
      y = Math.max(-1, Math.min(1, 2 * (e.clientY - b.top) / b.height - 1));
      frame = frame || requestAnimationFrame(apply);
    });
    area.addEventListener('pointerleave', () => { x = y = 0; frame = frame || requestAnimationFrame(apply); });
  }

  // The wall rises a little faster than the page while the hero scrolls away.
  function parallax(wall) {
    let frame = 0, last = 0;
    const apply = () => {
      frame = 0;
      const y = Math.round(-0.12 * Math.min(scrollY, innerHeight));
      if (y !== last) wall.style.setProperty('--py', `${last = y}px`);
    };
    addEventListener('scroll', () => { frame = frame || requestAnimationFrame(apply); }, {passive: true});
    apply();
  }

  // Benchmark cards lean away from the pointer, as if pressed where it rests.
  function lean(box) {
    box.addEventListener('pointermove', e => {
      const card = e.target.closest('.v2-bench');
      if (!card) return;
      const b = card.getBoundingClientRect();
      card.style.setProperty('--ry', `${(((e.clientX - b.left) / b.width) - .5) * 10}deg`);
      card.style.setProperty('--rx', `${(.5 - (e.clientY - b.top) / b.height) * 8}deg`);
    });
    box.addEventListener('pointerout', e => {
      const card = e.target.closest('.v2-bench');
      if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); }
    });
  }

  function wall(runs) {
    const box = document.getElementById('hero-wall');
    if (!box) return;
    const astra = runs.filter(r => r.model === 'Astra' && r.poster);
    const picked = [], seen = new Set();
    const take = r => { if (!seen.has(r.id) && picked.length < 24) { seen.add(r.id); picked.push(r); } };
    const benches = new Set();
    for (const r of [...astra].sort((a, b) => (b.score === 1) - (a.score === 1))) if (!benches.has(r.bench)) { benches.add(r.bench); take(r); }
    astra.filter(r => r.score === 1).forEach(take);
    astra.forEach(take);
    picked.sort((a, b) => hash(a.id) - hash(b.id));
    // Whole rows in both the 4- and 6-column layouts, so each copy of the drifting track ends on a row boundary.
    picked.length -= picked.length % 12;
    // Four copies drifting from the second to the third keep tiles above and below the view at every wall height.
    const tiles = [];
    for (let c = 0; c < (reduce ? 1 : 4); c++) picked.forEach((r, i) => tiles.push(tile(r, c * picked.length + i)));
    const grid = el('div', {class: 'v2-wall-grid'}, el('div', {class: 'v2-wall-track'}, tiles));
    box.append(grid);
    if (loops) playLoops(box);
    if (fine && !reduce) {
      tilt(box.closest('.v2-hero') || box, grid);
      parallax(box);
    }
  }

  const vendorBadge = v => {
    const [name, letter, color] = VENDORS[v] || [v, '?', '#888'];
    return el('span', {class: 'v2-vendor', style: `background:${color}`, title: name, role: 'img', 'aria-label': name}, letter);
  };
  // Tie-break for equal solve counts: lower cost first, models without cost data last. Every row covers the
  // same task count, so comparing totals orders them the same as per-task means.
  const costOf = m => m.use && m.use.usd != null ? m.use.usd : Infinity;
  const cheaper = (a, b) => costOf(a) - costOf(b) || a.name.localeCompare(b.name);

  function board(tasks) {
    const list = document.getElementById('lb');
    if (!list) return;
    const st = {domain: 'all'};
    const domBox = document.getElementById('lb-domain');
    const note = document.getElementById('lb-note');
    const log = el('div', {class: 'v2-log', hidden: true});
    note.after(log);
    const inDomain = (k, d) => d === 'all' || (tasks.get(k) || {}).domain === d;
    const keysIn = d => [...tasks.keys()].filter(k => inDomain(k, d));

    const tabs = (box, opts, field) => {
      const focused = box.contains(document.activeElement);
      box.replaceChildren(...opts.map(([v, label]) => el('button', {type: 'button', 'aria-pressed': String(st[field] === v),
        onclick: () => { st[field] = v; render(); }}, label)));
      if (focused) box.querySelector('[aria-pressed=true]').focus();
    };
    const more = m => {
      const doms = ORDER.map(d => {
        const tot = keysIn(d).length, n = [...m.solved].filter(k => inDomain(k, d)).length;
        return el('div', {class: 'v2-mini-row'}, el('span', {}, DOMAINS[d].name),
          el('span', {class: 'v2-mini-track'}, el('i', {style: `width:${tot ? 100 * n / tot : 0}%;background:${DOMAINS[d].c}`})),
          el('b', {}, `${n}/${tot}`));
      });
      const solved = [...m.solved].filter(k => inDomain(k, st.domain)).map(k => tasks.get(k)).filter(Boolean)
        .sort((a, b) => ORDER.indexOf(a.domain) - ORDER.indexOf(b.domain) || title(a).localeCompare(title(b)));
      const chips = solved.map(r => {
        const run = m.runs && m.runs[key(r)];
        const chip = el('span', {class: 'v2-chip'}, el('i', {style: `background:${DOMAINS[r.domain].c}`}), title(r));
        if (run && RWPlayer.canPlay(run)) { RWPlayer.bind(chip, run); chip.classList.add('play'); }
        return chip;
      });
      return el('div', {class: 'v2-more'},
        el('div', {}, el('h4', {}, t('By domain', '按领域')), doms),
        el('div', {}, el('h4', {}, t(`Solved tasks (${solved.length})`, `完成的任务（${solved.length}）`)),
          chips.length ? el('div', {class: 'v2-chips'}, chips) : el('p', {class: 'muted'}, t('No task solved in this view.', '这个视图下没有完成的任务。')),
          m.runs && chips.length ? el('p', {class: 'muted'}, t('Click a task to watch the recording.', '点击任务查看录像。')) : null));
    };

    // One row per model, kept across renders so a domain switch can slide rows to their new rank.
    const rows = new Map();
    const rowFor = m => {
      const p = {m, share: 0, rank: el('span', {class: 'v2-rank'}), bar: el('i'), pct: el('span', {class: 'v2-pct'}), frac: el('span', {class: 'v2-frac'})};
      p.row = el('button', {type: 'button', class: 'v2-row', 'aria-expanded': 'false'}, p.rank, vendorBadge(m.vendor),
        el('span', {class: 'v2-name'}, el('b', {}, m.name), el('small', {}, m.sub)),
        el('span', {class: 'v2-track'}, p.bar), p.pct, p.frac, el('span', {class: 'v2-chev', 'aria-hidden': 'true'}, '›'));
      p.item = el('li', {}, p.row);
      p.row.addEventListener('click', () => {
        const open = p.row.getAttribute('aria-expanded') !== 'true';
        p.row.setAttribute('aria-expanded', String(open));
        const panel = p.item.querySelector('.v2-more');
        if (panel) panel.hidden = !open; else p.item.append(more(m));
      });
      p.item.addEventListener('animationend', e => { if (e.target === p.item) p.item.classList.remove('v2-enter'); });
      return p;
    };
    const pct = share => share.toFixed(1) + '%';

    let b, current = [], seen = reduce || !('IntersectionObserver' in window);
    // On first view, rows rise in, bars grow from zero and percentages count up.
    const enter = () => {
      if (reduce) return;
      current.forEach(p => { p.item.classList.remove('v2-enter'); p.bar.style.transition = 'none'; p.bar.style.width = '0%'; });
      list.getBoundingClientRect();
      current.forEach((p, i) => {
        p.item.style.setProperty('--d', i);
        p.item.classList.add('v2-enter');
        p.bar.style.transition = '';
        p.bar.style.transitionDelay = `${150 + i * 60}ms`;
        p.bar.style.width = p.share + '%';
        countUp(p.pct, pct(p.share), 0, 800);
      });
    };
    if (!seen) {
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        seen = true;
        enter();
      }, {threshold: .15});
      io.observe(list);
    }

    function render() {
      tabs(domBox, [['all', t('Overall', '总体')], ...ORDER.map(d => [d, DOMAINS[d].name])], 'domain');
      const total = keysIn(st.domain).length;
      const ranked = b.rows.map(m => {
        if (!rows.has(m.name)) rows.set(m.name, rowFor(m));
        return {p: rows.get(m.name), n: [...m.solved].filter(k => inDomain(k, st.domain)).length};
      }).sort((x, y) => y.n - x.n || y.p.m.solved.size - x.p.m.solved.size || cheaper(x.p.m, y.p.m));
      const fresh = !current.length, slide = !fresh && seen && !reduce;
      const before = slide ? new Map(current.map(p => [p, p.item.getBoundingClientRect().top])) : null;
      if (slide) current.forEach(p => p.item.classList.remove('v2-enter'));
      let rank = 0;
      ranked.forEach(({p, n}, i) => {
        if (!i || n !== ranked[i - 1].n) rank = i + 1;
        const share = total ? 100 * n / total : 0, medal = rank <= 3 && n > 0;
        p.rank.textContent = rank;
        p.rank.className = 'v2-rank' + (medal ? ' m' + rank : '');
        p.row.classList.toggle('top', medal);
        p.frac.textContent = `${n}/${total}`;
        countUp(p.pct, pct(share), slide ? p.share : share, 600);
        p.share = share;
        p.bar.style.transitionDelay = '';
        p.bar.style.width = (seen ? share : 0) + '%';
        const panel = p.item.querySelector('.v2-more');
        if (panel) {
          const next = more(p.m);
          next.hidden = panel.hidden;
          panel.replaceWith(next);
        }
      });
      current = ranked.map(r => r.p);
      list.replaceChildren(...current.map(p => p.item));
      if (before) {
        current.forEach(p => { p.item.style.transition = 'none'; p.item.style.transform = ''; });
        const moved = current.map(p => [p, before.get(p) - p.item.getBoundingClientRect().top]).filter(([, dy]) => Math.abs(dy) > 1);
        moved.forEach(([p, dy]) => { p.item.style.transform = `translateY(${dy}px)`; p.item.style.zIndex = dy > 0 ? 2 : 1; });
        list.getBoundingClientRect();
        current.forEach(p => { p.item.style.transition = ''; });
        moved.forEach(([p]) => { p.item.style.transform = ''; });
        setTimeout(() => moved.forEach(([p]) => { p.item.style.zIndex = ''; }), 800);
      }
      if (fresh && seen) enter();
      note.textContent = b.note;
      log.hidden = !b.log;
      if (b.log) log.replaceChildren(el('h4', {}, t('Updates', '更新记录')), el('ol', {}, b.log));
      list.classList.toggle('preview', Boolean(b.preview));
    }
    return next => { b = next; render(); };
  }

  const sum = v => v.reduce((a, b) => a + b, 0);
  const median = v => {
    if (!v.length) return null;
    const s = [...v].sort((a, b) => a - b), h = s.length >> 1;
    return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
  };
  const int = v => Math.round(v).toLocaleString(zh ? 'zh-CN' : 'en-US');
  // Totals stay whole dollars; per-task means keep two decimals when under $10.
  const usd = v => v == null ? '—' : '$' + (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v >= 10 ? int(v) : (+v.toFixed(2)));
  const tok = v => v == null ? '—' : v >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : (v / 1e6).toFixed(1) + 'M';

  // Paper rows, measured like the paper's resource views: mean over scored runs with data, times the task count.
  function paperUse(model, runs, usage, n) {
    const scored = Object.values(runs).filter(r => r.score !== null);
    const used = scored.map(r => usage[r.id]).filter(u => u && !u.zero);
    const total = v => v.length ? sum(v) / v.length * n : null;
    const mins = scored.map(r => r.minutes).filter(v => v != null);
    const calls = used.map(u => u.coverage && u.coverage.total).filter(v => v != null);
    const toks = used.map(u => u.totalTokens);
    return {price: (usage._prices || {})[model], usd: total(used.map(u => u.cost).filter(v => v != null)),
      hours: mins.length ? total(mins) / 60 : null, min_median: median(mins),
      tokens: total(toks), tok_median: median(toks),
      calls: total(calls), calls_median: median(calls)};
  }

  // One metric at a time over the cost rows, largest first; switching metric slides rows to their new places.
  // Cost / time / tokens / calls are per-task means (stored totals ÷ n). Cost per solved task stays total ÷ solved.
  function costBars(rows, n) {
    const list = document.getElementById('cost-bars'), box = document.getElementById('cost-metric');
    if (!list || !box) return;
    const avg = (m, k) => m.use && m.use[k] != null ? m.use[k] / n : null;
    const metrics = [
      [t('Cost', '费用'), m => avg(m, 'usd'), usd],
      [t('Cost per solved task', '每做对一题'), m => m.use && m.use.usd != null && m.solved.size ? m.use.usd / m.solved.size : null, usd],
      [t('Time', '耗时'), m => { const h = avg(m, 'hours'); return h == null ? null : h * 60; }, v => t(`${int(v)} min`, `${int(v)} 分钟`)],
      [t('Tokens', 'Token'), m => avg(m, 'tokens'), tok],
      [t('Model calls', '轮次'), m => avg(m, 'calls'), int],
    ];
    const items = rows.map(m => {
      const p = {m, bar: el('i'), val: el('span', {class: 'v2-bval'})};
      p.item = el('li', {}, el('div', {class: 'v2-brow'}, vendorBadge(m.vendor),
        el('span', {class: 'v2-name'}, el('b', {}, m.name), el('small', {}, m.sub)),
        el('span', {class: 'v2-track'}, p.bar), p.val, el('span', {class: 'v2-frac', title: t('Tasks solved', '做对题数')}, `${m.solved.size}/${n}`)));
      return p;
    });
    let drawn = false;
    const draw = k => {
      const [, get, fmt] = metrics[k];
      const val = p => { const v = get(p.m); return v == null ? -1 : v; };
      const max = Math.max(0, ...items.map(val));
      const before = drawn && !reduce ? new Map(items.map(p => [p, p.item.getBoundingClientRect().top])) : null;
      const order = [...items].sort((a, b) => val(b) - val(a));
      for (const p of order) {
        const v = get(p.m);
        p.val.textContent = v == null ? '—' : fmt(v);
        p.bar.style.transitionDelay = '';
        p.bar.style.width = v == null || !max ? '0%' : `${100 * v / max}%`;
        p.item.classList.toggle('thin', k === 1 && p.m.solved.size <= 3);
      }
      list.replaceChildren(...order.map(p => p.item));
      [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      drawn = true;
      if (!before) return;
      items.forEach(p => { p.item.style.transition = 'none'; p.item.style.transform = ''; });
      const moved = items.map(p => [p, before.get(p) - p.item.getBoundingClientRect().top]).filter(([, dy]) => Math.abs(dy) > 1);
      moved.forEach(([p, dy]) => { p.item.style.transform = `translateY(${dy}px)`; p.item.style.zIndex = dy > 0 ? 2 : 1; });
      list.getBoundingClientRect();
      items.forEach(p => { p.item.style.transition = ''; });
      moved.forEach(([p]) => { p.item.style.transform = ''; });
      setTimeout(() => moved.forEach(([p]) => { p.item.style.zIndex = ''; }), 800);
    };
    box.replaceChildren(...metrics.map(([label], k) => el('button', {type: 'button', 'aria-pressed': 'false', onclick: () => draw(k)}, label)));
    draw(0);
  }

  // One row per board model: list price, then per-task means, with the 84-task cost total and per-task medians underneath.
  function costs(rows, n) {
    const table = document.getElementById('cost');
    if (!table) return;
    costBars(rows, n);
    const unit = v => '$' + (v >= 1 ? +v.toFixed(2) : +v.toPrecision(2));
    const avg = (u, k) => u && u[k] != null ? u[k] / n : null;
    // Each column's bars share one scale: the column's largest per-task mean (or solved count).
    const top = k => Math.max(0, ...rows.map(m => avg(m.use, k) || 0));
    const max = {solved: n, usd: top('usd'), hours: top('hours'), tokens: top('tokens'), calls: top('calls')};
    const bar = (v, k, cls) => v == null || !max[k] ? null : el('span', {class: 'v2-cbar' + (cls ? ' ' + cls : '')}, el('i', {style: `width:${100 * v / max[k]}%`}));
    const cell = (main, sub, b) => el('td', {class: 'n'}, el('b', {}, main), b, sub ? el('small', {}, sub) : null);
    const per = t('per task', '每题平均');
    const heads = [[t('Model', '模型')], [t('Solved', '做对')], [t('List price', '标价'), t('$ per 1M tokens, in / out', '美元/百万 token，输入 / 输出')],
      [t('Cost', '费用'), per], [t('Time', '耗时'), per], [t('Tokens', 'Token'), per], [t('Model calls', '轮次'), per]];
    table.replaceChildren(
      el('thead', {}, el('tr', {}, heads.map(([h, s], i) => el('th', {scope: 'col', class: i ? 'n' : null}, h, s ? el('small', {}, s) : null)))),
      el('tbody', {}, [...rows].sort((a, b) => b.solved.size - a.solved.size || cheaper(a, b)).map(m => {
        const u = m.use || {}, p = u.price, won = m.solved.size;
        const meanUsd = avg(u, 'usd'), meanMin = avg(u, 'hours') == null ? null : avg(u, 'hours') * 60;
        const meanTok = avg(u, 'tokens'), meanCalls = avg(u, 'calls');
        return el('tr', {},
          el('th', {scope: 'row'}, el('b', {}, m.name), el('small', {}, m.sub)),
          cell(`${won}/${n}`, null, bar(won, 'solved', 'ok')),
          cell(p ? `${unit(p.input)} / ${unit(p.output)}` : '—', p && p.cache_read != null ? t(`cache read ${unit(p.cache_read)}`, `缓存读 ${unit(p.cache_read)}`) : null),
          cell(usd(meanUsd), u.usd != null ? t(`${usd(u.usd)} over ${n} tasks`, `${n} 题合计 ${usd(u.usd)}`) : null, bar(meanUsd, 'usd')),
          cell(meanMin != null ? t(`${int(meanMin)} min`, `${int(meanMin)} 分钟`) : '—',
            u.min_median != null ? t(`median ${int(u.min_median)} min`, `中位 ${int(u.min_median)} 分钟`) : null, bar(avg(u, 'hours'), 'hours')),
          cell(tok(meanTok), u.tok_median != null ? t(`median ${tok(u.tok_median)}`, `中位 ${tok(u.tok_median)}`) : null, bar(meanTok, 'tokens')),
          cell(meanCalls != null ? int(meanCalls) : '—', u.calls_median != null ? t(`median ${int(u.calls_median)}`, `中位 ${int(u.calls_median)}`) : null,
            bar(meanCalls, 'calls')));
      })));
  }

  // Findings and the benchmark cards use the CLI-agent results when they load, the paper's five models otherwise.
  const latestModels = cli => cli && cli.models.map(m => ({name: m.name, solved: new Set(m.solved)}));
  const solvedByAny = (runs, latest) => latest ? new Set(latest.flatMap(m => [...m.solved])) : new Set(runs.filter(r => r.score === 1).map(key));

  function numbers(runs, tasks, paper, cli) {
    const box = document.getElementById('numbers');
    if (!box) return;
    const N = tasks.size;
    const latest = latestModels(cli);
    const models = latest || paper;
    const any = solvedByAny(runs, latest);
    const best = [...models].sort((a, b) => b.solved.size - a.solved.size)[0];
    const loco = [...tasks.values()].filter(r => r.domain === 'locomotion');
    let third;
    if (latest) {
      // CLI agents run without the paper's non-action limit, so its share of failures has no counterpart here.
      const s = latest.map(m => m.solved.size).sort((a, b) => a - b), h = s.length >> 1;
      const mid = s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
      third = [(100 * mid / N).toFixed(1) + '%', t(`median success rate across the ${s.length} models (${mid} of ${N} tasks)`, `${s.length} 个模型的成功率中位数（${N} 题完成 ${mid} 题）`)];
      const intro = box.parentElement.querySelector('.intro');
      if (intro) intro.textContent = t(`Latest results: ${s.length} models, ${N} tasks, one attempt each, as of ${cli.as_of}.`,
        `最新结果：${s.length} 个模型，${N} 道题，每题一次尝试，数据截至 ${cli.as_of}。`);
    } else {
      const fails = runs.filter(r => r.score === 0);
      const stalled = fails.filter(r => /^nonaction/.test(r.stop || '')).length;
      third = [Math.round(100 * stalled / fails.length) + '%', t(`of ${fails.length} failed attempts were stopped by the non-action limit: too many turns without a control step`, `的失败（共 ${fails.length} 次）是被“非动作上限”叫停的：连续或累计太多轮没有执行控制步`)];
    }
    const items = [
      [`${N - any.size}/${N}`, t(`tasks were not solved by any of the ${models.length} models`, `道题，${models.length} 个模型都没有完成`)],
      [(100 * best.solved.size / N).toFixed(1) + '%', t(`best success rate (${best.name}, ${best.solved.size} of ${N} tasks)`, `最高成功率（${best.name}，${N} 题完成 ${best.solved.size} 题）`)],
      third,
      [`${loco.filter(r => any.has(key(r))).length}/${loco.length}`, t('legged and wheel-legged locomotion tasks were solved by at least one model', '道足式与轮足运动任务，被至少一个模型完成')],
    ];
    box.replaceChildren(...items.map(([b, s]) => el('div', {}, el('b', {}, b), el('span', {}, s))));
    const strip = document.getElementById('domain-strip');
    if (!strip) return;
    strip.replaceChildren(el('h3', {}, t('Solved by at least one model, by domain', '各领域被至少一个模型完成的题数')),
      ...ORDER.map(d => {
        const ks = [...tasks.values()].filter(r => r.domain === d), n = ks.filter(r => any.has(key(r))).length;
        return el('div', {class: 'v2-mini-row'}, el('span', {}, DOMAINS[d].name),
          el('span', {class: 'v2-mini-track'}, el('i', {style: `width:${100 * n / ks.length}%;background:${DOMAINS[d].c}`})),
          el('b', {}, `${n}/${ks.length}`));
      }));
  }

  function benches(runs, tasks, cli) {
    const box = document.getElementById('bench-cards');
    if (!box) return;
    const groups = new Map();
    for (const r of tasks.values()) groups.set(r.bench, [...(groups.get(r.bench) || []), r]);
    const any = solvedByAny(runs, latestModels(cli));
    const list = [...groups].sort(([a, x], [b, y]) => ORDER.indexOf(x[0].domain) - ORDER.indexOf(y[0].domain) || y.length - x.length || a.localeCompare(b));
    box.replaceChildren(...list.map(([bench, rs]) => {
      const rep = rs.find(r => r.task === COVER[bench]) || rs.find(r => r.score === 1 && r.poster) || rs.find(r => r.poster) || rs[0];
      const d = DOMAINS[rep.domain];
      const thumb = el('div', {class: 'v2-thumb'}, rep.poster ? el('img', {src: RWPlayer.thumb(rep), alt: '', loading: 'lazy', decoding: 'async'}) : null);
      if (RWPlayer.canPlay(rep)) {
        RWPlayer.bind(thumb, rep);
        thumb.setAttribute('aria-label', t('Watch a recording: ', '查看录像：') + title(rep));
        thumb.append(el('span', {class: 'v2-play', 'aria-hidden': 'true'}, '▶'));
      }
      const solved = rs.filter(r => any.has(key(r))).length;
      return el('article', {class: 'v2-bench', style: `--c:${d.c}`}, thumb,
        el('div', {class: 'v2-bench-body'},
          el('p', {class: 'v2-dom'}, el('i'), d.name,
            UPSTREAM[bench] ? el('a', {href: UPSTREAM[bench], rel: 'noopener'}, t('Source ↗', '上游仓库 ↗')) : null),
          el('h3', {}, rep.bench_name),
          el('p', {class: 'v2-ex'}, rs.slice(0, 3).map(title).join(' · ') + (rs.length > 3 ? ' …' : '')),
          el('div', {class: 'v2-bench-foot'},
            el('span', {}, el('b', {}, rs.length), t(rs.length > 1 ? ' tasks' : ' task', ' 题')),
            el('span', {}, el('b', {}, `${solved}/${rs.length}`), t(' solved', ' 已完成')))));
    }));
    if (fine && !reduce) lean(box);
  }

  document.querySelectorAll('.v2-stats dd').forEach(dd => countUp(dd, dd.textContent, 0, 1200));

  const cliData = RWData('/data/cli-agents.json').catch(() => null);
  const usage = Promise.all([RWData('/data/cli-usage.json').catch(() => null), RWData('/data/usage.json').catch(() => ({}))]);
  RWData('/data/data.json').then(data => {
    const runs = data.runs;
    const tasks = new Map(runs.filter(r => r.model === 'Astra').map(r => [key(r), r]));
    wall(runs);
    const paper = MODELS.map(m => {
      const own = runs.filter(r => r.model === m);
      return {key: m, name: FULL[m], vendor: PAPER_VENDOR[m], sub: PAPER_AGENT[m] || t('RobotWorld runtime', 'RobotWorld 运行时'),
        solved: new Set(own.filter(r => r.score === 1).map(key)), runs: Object.fromEntries(own.map(r => [key(r), r]))};
    });
    const asOf = (data.astra_generated || '').slice(0, 10);
    cliData.then(cli => {
      numbers(runs, tasks, paper, cli);
      benches(runs, tasks, cli);
      reveal(document.querySelectorAll('#numbers > div, #bench-cards > article'));
    });
    const show = board(tasks);
    reveal([
      ...document.querySelectorAll('main > section:not(#gallery):not(#embodiments) > .wrap > :not(#lb):not(#numbers):not(#bench-cards):not(.home-findings):not(.flow):not(.rules)'),
      ...document.querySelectorAll('.home-findings > article, .flow > li, .rules > article'),
    ]);
    // Without the CLI-agent results the board falls back to the paper's five models. The board waits for the
    // usage files too, since ties on solve count are ordered by cost.
    Promise.all([cliData, usage]).then(([cli, [cu, pu]]) => {
      const count = data.registered || tasks.size;
      const preview = Boolean(cli) && cli.status === 'preview';
      const extra = cli ? paper.filter(m => PAPER_ROWS.includes(m.key)) : paper;
      const names = zh ? extra.map(m => m.name).join('、') : new Intl.ListFormat('en').format(extra.map(m => m.name));
      const rows = (cli ? [...cli.models.map(m => ({
        key: m.key, name: m.name, vendor: m.vendor, solved: new Set(m.solved),
        sub: `${m.agent} · ${m.effort}` + (m.unscored ? t(` · ${m.unscored} unscored`, ` · ${m.unscored} 题未评分`) : ''),
      })), ...extra] : paper).map(m => ({...m, use: m.runs ? paperUse(m.key, m.runs, pu, count) : cu && cu.models[m.key]}));
      costs(rows, count);
      if (!show) return;
      const ties = rows.some(m => costOf(m) < Infinity) ? t(' Ties are ordered by cost per task, lowest first.', '同分按每题费用从低到高排。') : '';
      if (!cli) return show({rows, note: t(
        `Paper protocol: one attempt per task, results as of ${asOf}. A task counts as solved only when its hidden evaluator says so.`,
        `论文口径：每题一次尝试，数据截至 ${asOf}。只有模型看不到的评分器判定完成才算完成。`) + ties});
      const caveat = cli.caveat || {};
      show({preview, rows, note: t(
        `${preview ? 'Preview, not yet public. ' : ''}Unscored attempts count as not solved.${caveat.en ? ' ' + caveat.en : ''} ${names} are from the paper (${asOf}).`,
        `${preview ? '预览，尚未公开。' : ''}未评分按未完成计。${caveat.zh || ''}${names} 来自论文（${asOf}）。`) + ties,
      log: (cli.changelog || []).map(c => el('li', {}, el('time', {datetime: c.date}, c.date), el('span', {}, zh ? c.zh : c.en),
        c.data ? el('a', {href: c.data}, t('Data (JSON)', '数据（JSON）')) : null))});
      document.querySelectorAll('[data-preview]').forEach(n => { n.hidden = false; });
    });
  }).catch(e => {
    const list = document.getElementById('lb');
    if (list) list.textContent = t('Failed to load results: ', '结果加载失败：') + e.message;
  });
})();
