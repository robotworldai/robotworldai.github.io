'use strict';
// Blog figures are drawn from the homepage data files (data.json for this report's five models, cli-agents.json for
// the latest results) so numbers never drift from the results table.
(() => {
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (en, cn) => zh ? cn : en;
  const MODELS = ['Astra', 'Opus', 'K3', 'DPSK', 'Gemini'];
  const DOMAINS = [
    ['manipulation', 'Manipulation', '桌面与灵巧操作', '#0f8b7d'],
    ['mobile', 'Mobile manipulation', '移动操作', '#3f6fb5'],
    ['locomotion', 'Locomotion', '足式与轮足运动', '#e0742b'],
    ['driving', 'Driving', '车辆驾驶', '#8c6bb1'],
    ['aerial', 'Aerial', '无人机飞行', '#c99a2e'],
  ];
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v; else if (k === 'style') n.style.cssText = v; else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null) n.append(k instanceof Node ? k : String(k));
    return n;
  };
  const body = id => document.querySelector(`#${id} .chart-body`);

  // One row per model: 84 cells, filled = 1, outlined = 0, dashed = unscored.
  function models(R) {
    for (const m of MODELS) {
      const rs = R.filter(r => r.model === m);
      const hit = rs.filter(r => r.score === 1).length, scored = rs.filter(r => r.score !== null).length;
      const strip = el('div', {class: 'strip'});
      [...rs].sort((a, b) => (b.score ?? -1) - (a.score ?? -1)).forEach(r =>
        strip.append(RWPlayer.bind(el('span', {class: 'c ' + (r.score === 1 ? 'one' : r.score === 0 ? 'zero' : 'none'), title: `${zh ? r.title : r.title_en} · ${r.score === 1 ? t('Success', '成功') : r.score === 0 ? t('Failure', '失败') : t('Unscored', '未评分')}`}), r)));
      body('chart-models').append(el('div', {class: 'mrow'},
        el('div', {class: 'mname'}, el('b', {}, RWPlayer.fullName(m))),
        strip,
        el('div', {class: 'mval'}, el('b', {}, (100 * hit / rs.length).toFixed(1)), el('span', {}, '%'))));
    }
  }

  function domains(R) {
    const head = el('div', {class: 'drow dhead'}, el('span'), MODELS.map(m => el('span', {}, RWPlayer.fullName(m))));
    body('chart-domains').append(head);
    for (const [k, en, cn, c] of DOMAINS) {
      const n = R.filter(r => r.model === 'Astra' && r.domain === k).length;
      body('chart-domains').append(el('div', {class: 'drow', style: `--c:${c}`},
        el('span', {class: 'dname'}, el('i'), `${t(en, cn)} (${n})`),
        MODELS.map(m => {
          const rs = R.filter(r => r.model === m && r.domain === k);
          const hit = rs.filter(r => r.score === 1).length, sc = rs.filter(r => r.score !== null).length;
          return el('span', {class: 'dcell'}, el('span', {class: 'dbar'}, el('i', {style: `width:${100 * hit / n}%`})),
            el('b', {}, `${hit}/${n}`));
        })));
    }
  }

  function overlap(R) {
    const key = r => r.bench + '/' + r.task;
    const A = Object.fromEntries(R.filter(r => r.model === 'Astra').map(r => [key(r), r]));
    const O = Object.fromEntries(R.filter(r => r.model === 'Opus').map(r => [key(r), r]));
    const ks = Object.keys(A);
    const groups = [
      [t('Both', '两者都解出'), ks.filter(k => A[k].score === 1 && O[k].score === 1), 'both'],
      [t('GPT-6 Astra only', '仅 GPT-6 Astra'), ks.filter(k => A[k].score === 1 && O[k].score !== 1), 'a'],
      [t('Opus 5.5 only', '仅 Opus 5.5'), ks.filter(k => O[k].score === 1 && A[k].score !== 1), 'o'],
    ];
    const neither = ks.length - groups.reduce((s, g) => s + g[1].length, 0);
    const wrap = el('div', {class: 'overlap'});
    for (const [label, list, cls] of groups) {
      wrap.append(el('div', {class: 'ogroup ' + cls},
        el('div', {class: 'ohead'}, el('b', {}, list.length), el('span', {}, label)),
        el('ul', {}, list.map(k => el('li', {}, RWPlayer.bind(el('span', {class: 'olink'}, zh ? A[k].title : A[k].title_en), cls === 'o' ? O[k] : A[k]))))));
    }
    body('chart-overlap').append(wrap, el('p', {class: 'ofoot'}, t(`${neither} tasks solved by neither.`, `另有 ${neither} 题两者都未解出。`)));
  }

  function clips(R) {
    const byId = Object.fromEntries(R.map(r => [r.id, r]));
    document.querySelectorAll('.clips').forEach(box => {
      for (const id of box.dataset.clips.split(',')) {
        const r = byId[id];
        if (!r) continue;
        const score = r.score === 1 ? t('Success', '成功') : r.score === 0 ? t('Failure', '失败') : t('Unscored', '未评分');
        const playable = RWPlayer.canPlay(r);
        const v = playable ? el('video', {muted: true, loop: true, playsinline: true, preload: 'none', poster: r.poster, src: r.video})
          : r.poster ? el('img', {src: r.poster, alt: RWPlayer.mediaLabel(r)}) : el('p', {}, RWPlayer.mediaLabel(r));
        v.muted = true;
        const card = el('figure', {class: 'clip'},
          el('div', {class: 'clip-media'}, v, el('span', {class: 'clip-score ' + (r.score === 1 ? 'one' : 'zero')}, score)),
          el('figcaption', {}, el('b', {}, RWPlayer.fullName(r.model)), el('span', {}, zh ? r.title : r.title_en),
            el('small', {}, `${r.steps == null ? '—' : r.limit ? Math.min(r.steps, r.limit) : r.steps}/${r.limit} ${t('steps', '步')}`)));
        // Play on hover/focus (desktop) or tap (mobile); keeps the page light.
        const play = () => playable && v.play().catch(() => {});
        const stop = () => playable && v.pause();
        card.addEventListener('mouseenter', play); card.addEventListener('mouseleave', stop);
        if (playable) v.addEventListener('click', () => v.paused ? play() : stop());
        else { card.append(el('small', {}, RWPlayer.mediaLabel(r))); RWPlayer.bind(card, r); }
        box.append(card);
      }
    });
  }

  // Latest CLI-agent results on the same 84 tasks: fills the notes marked "Latest results" and returns two TL;DR lines.
  function latest(R, cli) {
    const key = r => `${r.bench}-${r.task}`;
    const tasks = R.filter(r => r.model === 'Astra');
    const N = tasks.length, pct = n => (100 * n / N).toFixed(1) + '%';
    const ms = cli.models.map(m => ({...m, solved: new Set(m.solved)})).sort((a, b) => b.solved.size - a.solved.size);
    const any = new Set(ms.flatMap(m => [...m.solved]));
    const own = m => R.filter(r => r.model === m && r.score === 1).length;
    const paperBest = Math.max(...MODELS.map(own)), paperAny = new Set(R.filter(r => r.score === 1).map(key)).size;
    const doms = DOMAINS.map(([k, en, cn]) => {
      const ks = tasks.filter(r => r.domain === k).map(key);
      return {k, ks, name: t(en.toLowerCase(), cn), n: ks.filter(x => any.has(x)).length};
    });
    const least = [...doms].sort((a, b) => a.n / a.ks.length - b.n / b.ks.length)[0];
    const label = () => el('b', {}, t('Latest results', '最新结果'));
    const fill = (name, ...kids) => document.querySelectorAll(`[data-latest="${name}"]`).forEach(n => { n.replaceChildren(...kids); n.hidden = false; });

    // The paragraph above the domain chart singles out mobile manipulation, so its best latest model is named too.
    const mob = doms.find(d => d.k === 'mobile');
    const [mm, mn] = ms.map(m => [m, mob.ks.filter(x => m.solved.has(x)).length]).sort((a, b) => b[1] - a[1])[0];
    const parts = doms.map(d => t(`${d.name} ${d.n} of ${d.ks.length}`, `${d.name} ${d.n}/${d.ks.length}`) +
      (d === mob && mn ? t(` (${mn} by ${mm.name})`, `（${mm.name} 完成 ${mn} 道）`) : ''));
    const caveat = (cli.caveat || {})[zh ? 'zh' : 'en'];
    fill('domains', label(), t(`, tasks solved by at least one of the ${ms.length} models: ${parts.join(', ')}.`,
      `：${ms.length} 个模型中至少一个完成的题数，${parts.join('，')}。`) + (caveat ? t(' ', '') + caveat : ''));

    const [a, b] = ms, both = [...a.solved].filter(k => b.solved.has(k)).length;
    fill('overlap', label(), t(`: the top two, ${a.name} and ${b.name}, share ${both} solved tasks. ${a.name} alone solves ${a.solved.size - both}, ${b.name} alone solves ${b.solved.size - both}; neither solves ${N - a.solved.size - b.solved.size + both}.`,
      `：排名前两位的 ${a.name} 与 ${b.name} 共同解出 ${both} 题；${a.name} 独有成功 ${a.solved.size - both} 题，${b.name} 独有成功 ${b.solved.size - both} 题，两者均未解出 ${N - a.solved.size - b.solved.size + both} 题。`));

    const agents = [...new Set(ms.map(m => m.agent))];
    const same = MODELS.map(m => [m, ms.find(c => c.name === RWPlayer.fullName(m) || c.name.endsWith(' ' + RWPlayer.fullName(m)))]).find(([, c]) => c);
    fill('compare', t(`The latest results come from a separate round: a different, mostly newer set of models, each working through a CLI agent (${new Intl.ListFormat('en', {type: 'disjunction'}).format(agents)}).`,
      `最新结果来自另一轮运行：模型组合不同、多为更新的版本，各自通过 CLI 智能体（${agents.join('、')}）完成任务。`) +
      (same ? t(` The same model can score differently in the two rounds: ${RWPlayer.fullName(same[0])} solves ${own(same[0])} tasks in this report and ${same[1].solved.size} in the latest results (${same[1].agent}).`,
        `同一个模型在两轮中的成绩也会不同：${RWPlayer.fullName(same[0])} 在本报告中完成 ${own(same[0])} 题，在最新结果中（${same[1].agent}）完成 ${same[1].solved.size} 题。`) : ''));

    const above = ms.filter(m => m.solved.size > paperBest).length;
    return [
      [label(), t(` (as of ${cli.as_of}): ${a.name} leads ${ms.length} models at ${pct(a.solved.size)} (${a.solved.size} of ${N} tasks), and ${above} of the ${ms.length} score above this report's best of ${pct(paperBest)}.`,
        `（数据截至 ${cli.as_of}）：${ms.length} 个模型中 ${a.name} 最高，成功率 ${pct(a.solved.size)}（${N} 题完成 ${a.solved.size} 题）；其中 ${above} 个模型超过了本报告的最高成功率 ${pct(paperBest)}。`)],
      t(`${N - any.size} of ${N} tasks remain unsolved by all ${ms.length} models; in this report, ${N - paperAny} were unsolved by all ${MODELS.length}. The least solved domain is ${least.name}: ${least.n} of ${least.ks.length} tasks.`,
        `${N} 题中仍有 ${N - any.size} 题，${ms.length} 个模型都没有完成；本报告的 ${MODELS.length} 个模型都没完成的有 ${N - paperAny} 题。完成最少的领域是${least.name}：${least.ks.length} 题完成 ${least.n} 题。`),
    ];
  }

  function narrative(R, cli) {
    const put = (key, text) => document.querySelectorAll(`[data-summary="${key}"]`).forEach(n => n.textContent = text);
    const scoreText = MODELS.map(m => {
      const rs = R.filter(r => r.model === m);
      return `${RWPlayer.fullName(m)} ${(100 * rs.filter(r => r.score === 1).length / rs.length).toFixed(1)}%`;
    }).join(' · ');
    const key = r => `${r.bench}/${r.task}`;
    const a = R.filter(r => r.model === 'Astra'), o = R.filter(r => r.model === 'Opus');
    const A = new Set(a.filter(r => r.score === 1).map(key)), O = new Set(o.filter(r => r.score === 1).map(key));
    const both = [...A].filter(k => O.has(k)).length;
    const overlapText = t(`GPT-6 Astra and Opus 5.5 share ${both} successful tasks. GPT-6 Astra alone solves ${A.size-both}, Opus 5.5 alone solves ${O.size-both}; neither solves ${a.length-A.size-O.size+both}.`,
      `GPT-6 Astra 与 Opus 5.5 共同解出 ${both} 题；GPT-6 Astra 独有成功 ${A.size-both} 题，Opus 5.5 独有成功 ${O.size-both} 题，两者均未解出 ${a.length-A.size-O.size+both} 题。`);
    put('scores', (cli ? t('This report: ', '本报告：') : '') + scoreText); put('overlap', overlapText);
    const coverage = t(`${R.filter(r => r.score !== null).length} selected task results across ${MODELS.length} models.`, `${MODELS.length} 个模型共 ${R.filter(r => r.score !== null).length} 条已计分结果。`);
    const lines = cli ? [...latest(R, cli), [el('b', {}, t('This report', '本报告')), t(': ', '：') + scoreText], overlapText] : [coverage, scoreText, overlapText];
    document.querySelectorAll('[data-summary="tldr"]').forEach(n => n.replaceChildren(...lines.map(s => el('li', {}, s))));
    put('failures', MODELS.map(m => {
      const n = R.filter(r => r.model === m && (r.stop || '').includes('nonaction')).length;
      return t(`${RWPlayer.fullName(m)}: ${n} attempts stopped at a non-action limit`, `${RWPlayer.fullName(m)}：${n} 条尝试因非动作上限结束`);
    }).join(' · '));
    put('early', [a,o].map(rs => t(`${RWPlayer.fullName(rs[0].model)}: ${rs.filter(r => r.steps != null && r.limit && r.steps < r.limit/2).length} attempts used less than half the control-step budget.`,
      `${RWPlayer.fullName(rs[0].model)} 有 ${rs.filter(r => r.steps != null && r.limit && r.steps < r.limit/2).length} 条尝试使用不到一半控制步预算。`)).join(' '));
    const adjudicated = R.filter(r => r.adjudicated);
    put('adjudicated', t(`${adjudicated.length} selected results use protocol-rule adjudication; this is distinct from a native checker result.`, `当前有 ${adjudicated.length} 条采用结果按协议规则裁定，与原生评分器结果区分。`));
    put('time', t('The homepage reports tokens and estimated token inference cost at public list prices. Wall-clock time includes simulation, reasoning and API waits, and is not a model-only speed measure.',
      '主页提供 tokens 与按公开标价估算的 token 推理费用。运行时长包含仿真、推理和 API 等待，不等于模型本身的速度。'));
  }

  // Without the latest results the post shows this report's figures only.
  const cliData = fetch('/data/cli-agents.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null);
  Promise.all([fetch('/data/data.json', {cache: 'no-cache'}).then(r => r.json()), cliData]).then(([data, cli]) => {
    const R = data.runs;
    narrative(R, cli); models(R); domains(R); overlap(R); clips(R);
    const iso = data.opusk3_generated || data.astra_generated;
    if (iso) document.querySelectorAll('[data-updated]').forEach(n => n.textContent =
      new Date(iso).toLocaleString('sv-SE', {timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'}) + t(' (UTC+8)', '（北京时间）'));
  }).catch(e => document.querySelectorAll('.chart-body').forEach(b => b.textContent = 'Failed to load data: ' + e));

  // Headings, figures and recording rows fade in the first time they scroll into view (styles in v2.css);
  // chart bars that already grew while off screen grow again as their figure appears.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => {
      const n = e.target, d = Math.min(i, 4);
      io.unobserve(n);
      n.getAnimations({subtree: true}).forEach(a => { if (a instanceof CSSAnimation) a.currentTime = 0; });
      n.style.setProperty('--d', d);
      n.classList.add('v2-in');
      setTimeout(() => { n.classList.remove('v2-reveal', 'v2-in'); n.style.removeProperty('--d'); }, 1000 + d * 90);
    }), {rootMargin: '0px 0px -8% 0px'});
    document.querySelectorAll('.post > section > :is(h2, figure, .clips, .finding-list, .table-scroll)').forEach(n => {
      if (n.getBoundingClientRect().top < innerHeight) return;
      n.classList.add('v2-reveal');
      io.observe(n);
    });
  }
})();
