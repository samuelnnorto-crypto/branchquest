import { book, endingIds, items, kit, advance, accepts, replay } from './story.mjs'
import { harbor } from './harbor.mjs'
const $ = (id) => document.getElementById(id)
const saveKey = 'branchquest.ferry.v1'
let log = [],
  discovered = [],
  language = 0,
  answer = [],
  showHint = false,
  notice = '',
  saved = true,
  ambience = null
const t = (en, zh) => (language ? zh : en)
const pick = (pair) => pair[language]
const icons = {
  tower: 'M8 20l2-12h4l2 12M7 20h10M9 8h6V5l-3-2-3 2Zm-3-2H2m16 0h4',
  smith: 'M4 17c3-3 3-4 3-7a5 5 0 0 1 10 0c0 3 0 4 3 7Zm6 3q2 2 4 0m-2-17V2',
  water: 'M3 13l9-3 9 3-4 6H7Zm9-3V2l6 5h-6M2 21q2-2 5 0t5 0t5 0t5 0',
  pier: 'M3 20h18M6 17V9l6-6 6 6v8M10 17v-5h4v5',
  chart: 'm3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6 2V5',
  moon: 'M18 17A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z',
  wave: 'M2 15q3 3 6 0t6 0t7 0M3 10Q9 0 15 8q-5-1-3 3M2 19q3 3 6 0t6 0t7 0',
  gull: 'M2 8q7-1 10 8 3-9 10-8m-20 0q7-5 10 2 4-7 10-2',
  album: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
  back: 'M4 9h10a6 6 0 0 1 0 12h-2M9 4 4 9l5 5',
  next: 'M4 12h15m-6-6 6 6-6 6',
  sound: 'M3 9h4l5-5v16l-5-5H3Zm12-1q4 4 0 8m3-12q8 8 0 16',
  mute: 'M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6',
  tick: 'M4 12l5 5L20 6',
  high: 'M6 15l6-6 6 6',
  low: 'M6 9l6 6 6-6',
  flag: 'M5 21V4q5-3 8 0t7 0v10q-4 2-8-1t-7 0',
}
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const places = {
  pier: ['Ticket office', '渡口售票处'],
  tower: ['Lighthouse', '灯塔'],
  smith: ['Bell workshop', '钟铺'],
  water: ['Moonwater Bay', '映月湾'],
}
const lenses = { gull: ['Gull', '海鸥'], moon: ['Moon', '月亮'], wave: ['Wave', '浪花'] }
const bells = [
  ['Left', '左'],
  ['Middle', '中'],
  ['Right', '右'],
]
function restore() {
  try {
    const state = JSON.parse(localStorage.getItem(saveKey))
    if (!state) return
    replay(state.log)
    log = state.log
    language = Number(state.language === 1)
    discovered = endingIds.filter((k) => Array.isArray(state.discovered) && state.discovered.includes(k))
  } catch {
    log = []
  }
}
function store() {
  try {
    localStorage.setItem(saveKey, JSON.stringify({ log, discovered, language }))
  } catch {
    saved = false
  }
  $('save').textContent = saved
    ? t('Saved on this device', '进度已保存在本机')
    : t('Session only', '仅保留本次进度')
}
function clear() {
  const s = book[replay(log)]
  answer = s.puzzle === 'tune' ? [1, 1, 1] : []
  notice = ''
  showHint = false
}
function move(to, value) {
  log = advance(log, to, value)
  if (book[to].end && !discovered.includes(to)) discovered.push(to)
  clear()
  render(true)
}
function rewind() {
  if (log.length) {
    log.pop()
    clear()
    render(true)
  }
}
function fresh() {
  log = []
  clear()
  render(true)
}
function feedback(s) {
  const lens = s.puzzle === 'lens'
  if (lens) {
    $('slots').innerHTML = [0, 1, 2]
      .map((i) => `<span>${answer[i] ? icon(answer[i]) : i + 1}</span>`)
      .join('')
    $('slots').setAttribute('aria-label', answer.map((k) => pick(lenses[k])).join(', '))
    document
      .querySelectorAll('[data-tile]')
      .forEach((b) => (b.disabled = answer.includes(b.dataset.tile) || answer.length === 3))
    $('check').disabled = answer.length !== 3
  } else {
    document.querySelectorAll('[data-value]').forEach((o, i) => (o.textContent = answer[i]))
    $('sum').textContent = t('Total ', '总计 ') + answer.reduce((a, b) => a + b, 0) + ' / 9'
  }
  $('hint').textContent = showHint ? t('Hide hint', '隐藏提示') : t('Get a hint', '查看提示')
  $('message').textContent = notice ? pick(notice) : showHint ? pick(s.hint) : ''
}
function puzzle(s) {
  const lens = s.puzzle === 'lens'
  const input = lens
    ? `<div class="plates">${Object.keys(lenses)
        .map((key) => `<button data-tile="${key}">${icon(key)}${pick(lenses[key])}</button>`)
        .join('')}</div><div id="slots" role="status"></div>`
    : `<div id="bells">${bells.map((b, i) => `<div><span>${pick(b)}</span><div class="dial"><button aria-label="${pick(b) + t(' up', '增加')}" data-bell="${i}" data-change="1">${icon('high')}</button><output data-value="${i}"></output><button aria-label="${pick(b) + t(' down', '减少')}" data-bell="${i}" data-change="-1">${icon('low')}</button></div></div>`).join('')}</div><div id="sum" role="status"></div>`
  return `<p class="clue">${pick(s.clue)}</p>${input}<div id="cluetray"><button id="clear">${t('Reset', '重置')}</button><button id="hint"></button><button id="check" class="solid">${lens ? t('Light the lamp', '点灯') : t('Test the bell', '试钟')} ${icon('next')}</button></div><p id="message" role="status"></p>`
}
function render(moved = false) {
  const here = replay(log),
    s = book[here],
    bag = kit(log)
  document.documentElement.lang = t('en', 'zh-CN')
  document.title = 'BranchQuest | ' + pick(s.heading)
  $('lang').textContent = t('中文', 'EN')
  $('book').innerHTML = icon('album') + `<span>${t('Endings', '结局')}</span> ${discovered.length} / 4`
  $('undo').innerHTML = icon('back') + t('Back', '上一步')
  $('undo').disabled = !log.length
  $('restart').textContent = t('Start over', '重新开始')
  $('restart').disabled = !log.length && !s.puzzle
  $('routes').textContent = t('Route checks ↗', '路线检查 ↗')
  $('location').innerHTML = icon(s.place) + pick(places[s.place])
  $('world').dataset.place = s.place
  $('world').dataset.end = s.end || 0
  $('world').classList.toggle('lit', bag.includes('chart'))
  $('markers').innerHTML = (s.next || [])
    .filter((c) => !c.gate)
    .map((c, i) => {
      const place = book[c.to].place
      return `<button class="pin ${place}" aria-label="${pick(c.label)}" data-to="${c.to}" title="${pick(c.label)}">${icon(place)}</button>`
    })
    .join('')
  const lead = s.end
    ? t('Ending ', '结局 ') + s.end + ' / 4'
    : here === 'pier'
      ? t('A short harbor mystery', '一段港湾谜事')
      : pick(book.pier.heading)
  const actions = s.end
    ? `<div class="endmenu"><button class="solid" id="again">${t('Play again', '再次启航')} ${icon('next')}</button><button id="collection">${t('View endings', '查看结局')}</button></div>`
    : s.puzzle
      ? puzzle(s)
      : `<div class="choices">${s.next.map((c) => `<button data-to="${c.to}">${icon(book[c.to].place)}<span>${pick(c.label)}</span>${icon('next')}</button>`).join('')}</div>`
  $('panel').className =
    (s.puzzle ? 'puzzle ' : '') + (here === 'pier' ? 'opening' : s.end ? 'finale' : '')
  $('panel').innerHTML =
    `<div class="cap">${lead}</div><h1 tabindex="-1">${pick(s.heading)}</h1><p class="prose">${pick(s.body)}</p>${s.quote ? `<blockquote>${pick(s.quote)}</blockquote>` : ''}${actions}`
  if (s.puzzle) feedback(s)
  $('kit').innerHTML = bag.length
    ? bag.map((k) => `<span>${icon(k === 'bell' ? 'smith' : k)}${pick(items[k])}</span>`).join('')
    : `<span>${icon('flag')} ${t('Letter carried', '携带信件')}</span>`
  $('sound').innerHTML = icon(ambience ? 'sound' : 'mute')
  $('sound').setAttribute('aria-pressed', String(!!ambience))
  $('sound').setAttribute('aria-label', t('Sea sounds', '海浪声'))
  $('sound').title = t('Sea sounds', '海浪声')
  store()
  if (moved) {
    $('panel').querySelector('h1').focus({ preventScroll: true })
    if (matchMedia('(max-width:880px)').matches)
      document.querySelector('main').scrollIntoView({ block: 'start' })
  }
}
function modal(restart = false) {
  const target = $('dialog').querySelector('section')
  target.innerHTML = restart
    ? `<h2>${t('Return to the pier?', '回到渡口？')}</h2><p>${t('Your collected endings will stay in the log.', '已收集的结局会保留。')}</p><button class="solid" id="confirm">${t('Start over', '重新出发')}</button>`
    : `<h2>${t('Ferry log', '渡船航志')}</h2><p>${t('Endings found', '已收集结局')} · ${discovered.length} / 4</p>${endingIds.map((k, i) => `<div class="entry ${discovered.includes(k) ? 'found' : ''}"><b>${i + 1}</b><div>${discovered.includes(k) ? '<strong>' + pick(book[k].heading) + '</strong><p>' + pick(book[k].body) + '</p>' : t('Still beyond the mist', '仍在雾中')}</div></div>`).join('')}`
  $('dialog').showModal()
}
function audio() {
  if (ambience) {
    ambience.close()
    ambience = null
    render()
    return
  }
  try {
    const ctx = new AudioContext(),
      n = ctx.sampleRate * 9
    const buffer = ctx.createBuffer(1, n, ctx.sampleRate),
      data = buffer.getChannelData(0)
    let a = 0
    for (let i = 0; i < n; i++) {
      a = 0.96 * a + 0.04 * (Math.random() * 2 - 1)
      data[i] = a * (0.06 + 0.11 * Math.sin((2 * Math.PI * i) / n) ** 2)
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(ctx.destination)
    source.start()
    ctx.resume()
    ambience = ctx
    render()
  } catch {
    $('sound').disabled = true
  }
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (!btn || btn.disabled) return
  const { tile, bell, change, to } = btn.dataset
  if (to) {
    move(to)
    return
  }
  const s = book[replay(log)]
  if (tile || bell !== undefined) {
    if (tile) answer.push(tile)
    else answer[bell] = ((answer[bell] + Number(change) + 4) % 5) + 1
    notice = ''
    feedback(s)
    return
  }
  switch (btn.id) {
    case 'again':
      fresh()
      break
    case 'restart':
      modal(true)
      break
    case 'confirm':
      $('dialog').close()
      fresh()
      break
    case 'lang':
      language = 1 - language
      render()
      break
    case 'book':
    case 'collection':
      modal()
      break
    case 'undo':
      rewind()
      break
    case 'sound':
      audio()
      break
    case 'hint':
      showHint = !showHint
      notice = ''
      feedback(s)
      break
    case 'clear':
      clear()
      feedback(s)
      break
    case 'check':
      if (accepts(s.puzzle, answer)) move(s.next[0].to, [...answer])
      else {
        if (s.puzzle === 'lens') answer = []
        notice =
          s.puzzle === 'lens'
            ? ['Only fog. Try the plates in a different order.', '只有浓雾。试着换个顺序。']
            : [
                'A dull thud. Check the total and both comparisons.',
                '只听到闷响。请核对总数和左右关系。',
              ]
        feedback(s)
      }
  }
})
$('painting').innerHTML = harbor()
restore()
clear()
render()
