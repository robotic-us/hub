// 공용 UI: 아이콘, 탭(해시), 코드 복사, 이스케이프
const P = {
  robot: 'M4 5.5h8a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1z M8 5.5V3 M6 9h.01 M10 9h.01',
  repo: 'M3 13V3a1 1 0 0 1 1-1h8.5v9.5H4.5A1.5 1.5 0 0 0 3 13a1.5 1.5 0 0 0 1.5 1.5H6 M8 13v2l1-.7 1 .7v-2',
  book: 'M2 3h4a2 2 0 0 1 2 2v8.5A1.5 1.5 0 0 0 6.5 12H2z M14 3h-4a2 2 0 0 0-2 2v8.5A1.5 1.5 0 0 1 9.5 12H14z',
  package: 'M8 1.5l6 3v7l-6 3-6-3v-7z M2 4.5l6 3 6-3 M8 7.5v7',
  play: 'M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M6.5 5.5v5l4-2.5z',
  database: 'M2.5 4c0-1.1 2.5-2 5.5-2s5.5.9 5.5 2-2.5 2-5.5 2-5.5-.9-5.5-2z M2.5 4v8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2V4 M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2',
  history: 'M2.5 8A5.5 5.5 0 1 0 4.1 4.1 M2 2v3h3 M8 5v3l2 1.5',
  download: 'M8 2v8 M4.5 6.5 8 10l3.5-3.5 M2.5 13.5h11',
  copy: 'M5.5 5.5h7v8h-7z M3.5 10.5v-8h7',
  check: 'M3.5 8.5l3 3 6-7',
  lock: 'M4 7.5h8v6H4z M5.5 7.5V5a2.5 2.5 0 0 1 5 0v2.5',
  tag: 'M2.5 2.5h5l6 6-5 5-6-6z M5.5 5.5h.01',
  link: 'M7 9a3 3 0 0 0 4 0l2-2a3 3 0 0 0-4-4l-.5.5 M9 7a3 3 0 0 0-4 0l-2 2a3 3 0 0 0 4 4l.5-.5',
  external: 'M9.5 2.5h4v4 M13.5 2.5 7.5 8.5 M11.5 9.5v4h-9v-9h4',
  cpu: 'M4.5 4.5h7v7h-7z M6.5 2v2.5 M9.5 2v2.5 M6.5 11.5V14 M9.5 11.5V14 M2 6.5h2.5 M2 9.5h2.5 M11.5 6.5H14 M11.5 9.5H14',
  cube: 'M8 1.5l6 3.25v6.5L8 14.5l-6-3.25v-6.5z M2 4.75 8 8l6-3.25 M8 8v6.5',
  file: 'M4 1.5h5l3.5 3.5v9.5h-8.5z M9 1.5V5h3.5',
  info: 'M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M8 7.5v4 M8 5h.01',
  alert: 'M8 2 1.5 13.5h13z M8 6.5v3 M8 11.5h.01',
  people: 'M5.5 7a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5z M1.5 13.5a4 4 0 0 1 8 0 M11 7a2 2 0 1 0 0-4 M12 9.5a3.5 3.5 0 0 1 2.5 4',
  upload: 'M8 13V5 M4.5 8.5 8 5l3.5 3.5 M2.5 2.5h11',
  sliders: 'M2.5 4h7 M12.5 4h1 M2.5 12h1 M6.5 12h7 M11 2.5v3 M5 10.5v3',
  scale: 'M8 2.5v11 M4 13.5h8 M3 5h10 M3 5l-1.5 4a1.5 1.5 0 0 0 3 0z M13 5l-1.5 4a1.5 1.5 0 0 0 3 0z',
  bolt: 'M9 1.5 3.5 9H8l-1 5.5L12.5 7H8z',
  search: 'M7 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M10.5 10.5l3 3',
  calendar: 'M2.5 3.5h11v10h-11z M2.5 6.5h11 M5.5 2v3 M10.5 2v3',
  dotfill: 'M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z',
  circle: 'M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z',
  checkcircle: 'M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M5.25 8.25l2 2 3.5-4',
};
export const icon = (n, cls = '') =>
  n === 'dir'
    ? `<svg class="ic dir ${cls}" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.75 2.5h4.1l1.4 1.5h7a.75.75 0 0 1 .75.75v8.5a.75.75 0 0 1-.75.75H1.75a.75.75 0 0 1-.75-.75v-10A.75.75 0 0 1 1.75 2.5z"/></svg>`
    : n === 'now'
    ? `<svg class="ic ${cls}" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><circle cx="8" cy="8" r="2.5" fill="currentColor" stroke="none"/></svg>`
    : `<svg class="ic ${cls}" viewBox="0 0 16 16" aria-hidden="true"><path d="${P[n]}"/></svg>`;

export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// 정적 HTML의 <i data-ic="name"></i> 자리를 SVG로 바꾼다
export function paintIcons(root = document) {
  root.querySelectorAll('i[data-ic]').forEach(i => { i.outerHTML = icon(i.dataset.ic); });
}

// 표 머리 칸에 scope (스크린리더가 칸마다 머리를 읽게). 여러 열을 묶는 칸은 colgroup.
export function scopeHeads(root = document) {
  root.querySelectorAll('thead th:not([scope])').forEach(th => th.setAttribute('scope', th.colSpan > 1 ? 'colgroup' : 'col'));
}

// 해시로 패널 전환 (#build → data-panel="build")
export function tabs(def) {
  const panels = [...document.querySelectorAll('[data-panel]')];
  const links = [...document.querySelectorAll('[data-tab]')];
  const show = first => {
    let id = location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    // 패널 안의 앵커(#bom 같은)면 그 패널을 연다
    const owner = target?.closest('[data-panel]')?.dataset.panel;
    const panel = panels.some(p => p.dataset.panel === id) ? id : owner || def;
    panels.forEach(p => { p.hidden = p.dataset.panel !== panel; });
    links.forEach(a => a.dataset.tab === panel ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    if (!first) (owner && owner !== id ? target : document.body).scrollIntoView({ block: 'start' });
  };
  addEventListener('hashchange', () => show(false));
  show(true);
}

export function copyButtons(root = document) {
  root.querySelectorAll('.code').forEach(box => {
    if (box.querySelector('.copy')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn copy'; b.setAttribute('aria-label', '복사'); b.innerHTML = icon('copy');
    b.addEventListener('click', async () => {
      await navigator.clipboard.writeText(box.querySelector('pre').innerText);
      b.classList.add('ok'); b.innerHTML = icon('check');
      setTimeout(() => { b.classList.remove('ok'); b.innerHTML = icon('copy'); }, 1500);
    });
    box.append(b);
  });
}

// 재현 사다리: "다른 팀이 이 로봇을 다시 만들 수 있기까지" 6단. card.json에 근거가 있는 단만 채운다.
// state: done(근거 있음) · part(일부, 비율 표시) · todo(근거 없음 — 지어내지 않음)
export function ladder(card) {
  const st = n => card.stages.find(s => s.name === n) || {};
  const sourced = card.bom.filter(b => b.source).length, nb = card.bom.length;
  const design = st('설계'), order = st('부품 발주'), asm = st('조립'), walk = st('보행');
  return [
    { name: '설계 확정', state: design.state === 'done' ? 'done' : 'todo',
      note: design.note || '', sub: `CAD 원본은 보행 검증 후 공개 · 시뮬 모델 ${card.sim_version} 공개` },
    { name: '부품 발주 가능', state: order.state === 'done' ? 'done' : sourced ? 'part' : 'todo', frac: sourced / nb,
      note: `${nb}줄 중 ${sourced}줄 구매처 확정`, sub: nb - sourced ? `${nb - sourced}줄 구매처 미정` : '' },
    { name: '조립 완료', state: asm.state === 'done' ? 'done' : 'todo', note: asm.note ? `${asm.note.replace(/부터$/, '')} 시작 예정` : '', sub: '조립 순서서 미작성' },
    { name: '시뮬 보행', state: 'todo', note: '기록 없음', sub: '보행 정책 미공개' },
    { name: '실물 보행', state: walk.state === 'done' ? 'done' : 'todo', note: walk.state === 'done' ? walk.note : '기록 없음', sub: '' },
    { name: '타 팀 재현', state: 'todo', note: '기록 없음', sub: '저장소 공개 전' },
  ];
}
export function ladderHTML(card) {
  const rungs = ladder(card), done = rungs.filter(r => r.state === 'done').length;
  const lbl = { done: '달성', part: '일부', todo: '미달성' };
  return `<div class="ld-head"><span class="tb-k">재현 사다리</span><span class="muted">다른 팀이 이 로봇을 다시 만들기까지 · 근거가 있는 단만 채움</span><span class="ld-key"><i class="k done"></i>달성 <i class="k part"></i>일부 <i class="k todo"></i>기록 없음</span><b class="mono">${rungs.length}단 중 ${done}단</b></div>
  <ol class="ld">${rungs.map((r, i) => `<li class="${r.state}">
    <span class="bar" aria-hidden="true"><i style="width:${r.state === 'done' ? 100 : r.state === 'part' ? Math.round(r.frac * 100) : 0}%"></i></span>
    <span class="no">${String(i + 1).padStart(2, '0')}</span><b>${esc(r.name)}</b> <span class="sr-only">(${lbl[r.state]})</span>
    <small>${esc(r.note)}</small>${r.sub ? `<small class="sub">${esc(r.sub)}</small>` : ''}</li>`).join('')}</ol>`;
}

// 홈 카드용 짧은 사다리: 막대 + 단 이름만 (설명은 카드 페이지에)
export function ladderMiniHTML(card) {
  const rungs = ladder(card), done = rungs.filter(r => r.state === 'done').length;
  const lbl = { done: '달성', part: '일부', todo: '미달성' };
  return `<div class="ld-head"><span class="tb-k">재현 사다리</span><span class="ld-key"><i class="k done"></i>달성 <i class="k part"></i>일부 <i class="k todo"></i>기록 없음</span><b class="mono">${rungs.length}단 중 ${done}단</b></div>
  <ol class="ld mini">${rungs.map((r, i) => `<li class="${r.state}" title="${esc(r.note)}">
    <span class="bar" aria-hidden="true"><i style="width:${r.state === 'done' ? 100 : r.state === 'part' ? Math.round(r.frac * 100) : 0}%"></i></span>
    <span class="no">${String(i + 1).padStart(2, '0')}</span><b>${esc(r.name)}</b> <span class="sr-only">(${lbl[r.state]}: ${esc(r.note)})</span></li>`).join('')}</ol>`;
}

// 부품표 줄 → 몸 부위. card.json에 링크 필드가 없으므로 설명에 위치 단서가 '글자로' 있는 줄만 묶는다.
// 단서 없는 줄(나사 대부분, 구동기 등)은 null — 추측해서 붙이지 않는다. 링크 이름은 시뮬 모델 URDF 기준.
export const REGIONS = [
  { id: 'pelvis', name: '골반', links: ['pelvis'], re: /골반|트레이|배터리/ },   // 트레이는 '트레이 판 → 골반판'
  { id: 'knee', name: '무릎', links: ['L_thigh', 'R_thigh', 'L_shank', 'R_shank'], re: /무릎|허벅지/ },
  { id: 'ankle', name: '발목', links: ['L_ankle', 'R_ankle'], re: /발목/ },
  { id: 'foot', name: '발', links: ['L_foot', 'R_foot'], re: /발 채널|발바닥|뒤꿈치/ },
];
export const bomRegion = desc => REGIONS.find(r => r.re.test(desc)) || null;
export const linkRegion = link => REGIONS.find(r => r.links.includes(link)) || null;

// card.json 버전 제목 → {title, date}
export function splitVersion(v) {
  const m = v.title.match(/\((\d{4}-\d{2}-\d{2})\)\s*$/);
  let t = (m ? v.title.slice(0, m.index) : v.title).trim();
  t = t.replace(/^(biped\s+)?v[\d.]+[a-z]?(-[a-z])?\s*[—:–-]?\s*/i, '').trim();
  return { title: t, date: m ? m[1] : '' };
}
