import { book, traceRoutes, endingIds } from '../story.mjs'
const $ = (id) => document.getElementById(id),
  q = (s) => document.querySelector(s)
const steps = {
  pier: [64, 181, 'Pier', '渡口'],
  tower: [204, 88, 'Lamp', '灯塔'],
  smith: [204, 274, 'Bell', '钟铺'],
  chart: [344, 88, 'Chart', '海图'],
  bell: [344, 274, 'Tuned', '调音'],
  smithLate: [487, 130, 'Bell', '钟铺'],
  towerLate: [487, 232, 'Lamp', '灯塔'],
  crossing: [623, 181, 'Quay', '零号码头'],
  windows: [625, 35, 'I', '一'],
  flotilla: [625, 326, 'II', '二'],
  door: [750, 118, 'III', '三'],
  morning: [750, 244, 'IV', '四'],
}
const { routes, problems, reached } = traceRoutes()
let selected = 0,
  language = 0,
  fault = false
const t = (a, b) => (language ? b : a)
const title = (k) => book[k].heading[language]
function paint() {
  const route = routes[selected]
  const edges = [],
    nodes = []
  const hot = '#ffd18c',
    cold = '#56818f'
  for (const [k, [x, y, en, zh]] of Object.entries(steps)) {
    for (const { to } of book[k].next || []) {
      const [tx, ty] = steps[to]
      const active = route.includes(k) && route.includes(to)
      const removed = fault && to === 'windows'
      edges.push(
        `<path d="M${x} ${y}C${(x + tx) / 2} ${y} ${(x + tx) / 2} ${ty} ${tx} ${ty}" stroke="${removed ? '#ec8168' : active ? hot : cold}" stroke-width="${active ? 5 : 2.5}" ${removed ? 'stroke-dasharray="7 7"' : ''} fill="none"/>`,
      )
    }
    const active = route.includes(k)
    const fill = fault && k === 'windows' ? '#ec8168' : active ? hot : '#214759'
    nodes.push(
      `<g transform="translate(${x} ${y})"><title>${title(k)}</title><rect x="-53" y="-24" width="106" height="48" rx="${book[k].end ? 24 : 10}" fill="${fill}"/><text text-anchor="middle" y="8" font-size="22" font-weight="600" fill="${active ? '#092433' : '#eff8f7'}">${t(en, zh)}</text></g>`,
    )
  }
  $('graph').innerHTML =
    `<svg role="img" aria-label="${t('All ferry routes', '渡船路线全图')}" viewBox="0 0 816 362">${edges.join('')}${nodes.join('')}</svg>`
  $('detail').textContent = route.map(title).join(' → ')
  Array.from($('choices').children).forEach((b, i) =>
    b.setAttribute('aria-pressed', String(selected === i)),
  )
}
function validate() {
  const copy = JSON.parse(JSON.stringify(book))
  if (fault) copy.chart.next.pop()
  const check = traceRoutes(copy)
  $('fault').setAttribute('aria-pressed', String(fault))
  $('fault').textContent = fault
    ? t('Restore the route', '恢复路线')
    : t('Disconnect ending I', '断开结局一')
  $('trace').className = check.problems.length ? 'fail' : ''
  $('trace').textContent = check.problems.length
    ? t('Failed. ', '检查失败。') +
      check.problems
        .map((x) => (language && x === 'Unreachable windows' ? '无法抵达「潮水里的窗」' : x))
        .join(', ') +
      t('. Reachable paths left: ', '。剩余通路 ') +
      check.routes.length
    : t(
        'Passed. All endings are reachable. No dead ends, missing links or cycles.',
        '通过。所有结局可达，没有死路、断链或循环。',
      )
  paint()
}
function render() {
  document.documentElement.lang = t('en', 'zh-CN')
  $('lang').textContent = t('中文', 'EN')
  $('return').textContent = t('Play the game', '返回游戏')
  q('h1').textContent = t('Six ways across the bay', '穿过海湾的六条路径')
  $('lead').textContent = t(
    'Spoilers ahead. Choose a route to follow the story graph from the ticket office to one of four endings. The graph reads the same scenes as the game.',
    '下方含剧透。选择一条路线，查看从售票处通往四种结局的故事图。路线图与游戏使用同一份场景数据。',
  )
  $('stats').innerHTML = [
    [reached, t('scenes', '场景')],
    [routes.length, t('routes', '路线')],
    [endingIds.length, t('endings', '结局')],
    [problems.length, t('baseline errors', '原始错误')],
  ]
    .map(([n, s]) => `<span><b>${n}</b> ${s}</span>`)
    .join('')
  $('choices').innerHTML = routes
    .map(
      (r, i) =>
        `<button data-path="${i}">${i + 1}. ${title(r.at(-1))}<span>${r
          .slice(1, -1)
          .filter((k) => book[k].puzzle)
          .map((k) => steps[k][language + 2])
          .join(' → ')} · ${r.length} ${t('scenes', '个场景')}</span></button>`,
    )
    .join('')
  q('h2').textContent = t('Test a broken route', '模拟一条断开的路线')
  $('explain').textContent = t(
    'Temporarily remove the choice that leads from the chart to ending I. The checker walks the edited copy from the pier and flags any scene it cannot visit. This leaves saved games untouched.',
    '从海图场景的副本中临时移除通往结局一的选择。检查器从渡口出发，报告无法访问的场景，不改变实际存档。',
  )
  $('scope').textContent = t(
    'The graph counts successful choices. Retry and rewind are player controls outside this graph. The test suite separately checks all 125 hammer settings and all 27 ordered glass triples, including repeated symbols.',
    '图中记录通关选择，不含重试和回退操作。测试另行枚举 125 组钟锤设置和含重复符号的 27 组玻璃顺序。',
  )
  validate()
}
$('choices').onclick = (e) => {
  const b = e.target.closest('[data-path]')
  if (b) {
    selected = +b.dataset.path
    paint()
  }
}
$('lang').onclick = () => {
  language = 1 - language
  render()
}
$('fault').onclick = () => {
  fault = !fault
  validate()
}
render()
