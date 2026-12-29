// Entries are [English, Simplified Chinese]. Each choice advances by one scene.
const lightPuzzle = {
  place: 'tower',
  puzzle: 'lens',
  heading: ['The shutter wheel', '灯塔里的遮光轮'],
  body: [
    'The keeper sets three glass plates on the sill. “That old chart only shows up in the right light.” A line is scratched into the wheel.',
    '守灯人把三块玻璃摆在窗台上。“那张旧海图，光打对了才看得见。”遮光轮上刻着一行字。',
  ],
  clue: [
    'The moon comes before the wave. The gull flies after the wave.',
    '月亮先于浪花，海鸥追着浪花。',
  ],
  hint: ['Start with the moon. Put the wave between sky and wing.', '先点月亮，浪花在月亮和海鸥之间。'],
}
const bellPuzzle = {
  place: 'smith',
  puzzle: 'tune',
  heading: ['The brass workshop', '黄铜钟铺'],
  body: [
    'The bellmaker knows the handwriting. She gives you three little hammers and an untuned bell. “Give it the voice she remembers.”',
    '铸钟人一眼就认出了信上的字迹。她递来三支小锤和一口没调好音的钟。“让它唱出她记得的声音。”',
  ],
  clue: [
    'Nine strikes in all. The left count is twice the right. The middle is one less than the left.',
    '一共敲九下。左边是右边的两倍，中间比左边少一下。',
  ],
  hint: [
    'Try two strikes on the right. Double it for the left, then count what is left for the middle.',
    '试试把右边调成二，左边翻倍，再算出中间还差几下。',
  ],
}
const transition = (to, en, zh) => ({ to, label: [en, zh] })
const solve = (to) => ({ to, gate: true, label: ['Check the mechanism', '启动机关'] })
export const book = {
  pier: {
    place: 'pier',
    heading: ['The Last Ferry', '雾港末班船'],
    body: [
      'A letter slips under your ticket window just before midnight. It smells of salt. The return address is Quay Zero, a street that went underwater eighteen years ago.',
      '午夜前，一封带着海盐味的信从售票窗下塞了进来。回信地址写着零号码头。十八年前，那条街就沉入了海底。',
    ],
    quote: ['“Please bring back our bell. Just for one night.”', '“请把我们的钟带回来。就一晚。”'],
    next: [
      transition('tower', 'Find the old chart at the lighthouse', '去灯塔找旧海图'),
      transition('smith', 'Ask the bellmaker about the letter', '带着信去问铸钟人'),
    ],
  },
  tower: { ...lightPuzzle, next: [solve('chart')] },
  smith: { ...bellPuzzle, next: [solve('bell')] },
  chart: {
    place: 'tower',
    heading: ['A street made of light', '光铺成的街'],
    body: [
      'A blue line rises out of blank paper. It runs between the drowned rooftops, then bends around a house marked with your family name. A faint note says the route will fade at sunrise.',
      '蓝线从白纸里浮现，穿过水下的屋顶，在一座写着你家姓氏的老宅旁拐弯。角落里有行小字，这条路会在日出时消失。',
    ],
    next: [
      transition('smithLate', 'Stop for the bell before sailing', '开船前去钟铺把钟带上'),
      transition('windows', 'Follow the chart alone', '只带海图，沿蓝线出发'),
    ],
  },
  bell: {
    place: 'smith',
    heading: ['A familiar voice', '熟悉的声音'],
    body: [
      'The bell answers with a soft, low note. People open their windows. A woman across the lane finishes a song your mother used to sing while she mended fishing nets.',
      '钟发出低柔的一声。街坊们推开了窗，对巷的女人接着哼完了一首歌。母亲从前一边补网一边唱的，正是这支曲子。',
    ],
    next: [
      transition('towerLate', 'Fetch the lighthouse chart first', '先去灯塔找旧海图'),
      transition('flotilla', 'Sail out and let the bell guide you', '只带钟，循着声音出发'),
    ],
  },
  towerLate: {
    ...lightPuzzle,
    body: [
      'The bell hums against the railing. “I know that tune,” the keeper says. “Now show me the signal.” He places three glass plates beside an empty chart.',
      '钟靠着栏杆，发出细微的共鸣。“我记得这个调子。”守灯人拿出一张空白海图和三块玻璃。“现在给我看看信号。”',
    ],
    next: [solve('crossing')],
  },
  smithLate: {
    ...bellPuzzle,
    body: [
      'The bellmaker traces your blue route with a soot-stained thumb. “I cast a bell for that house once. Help me make this one sound the same.”',
      '铸钟人用沾着烟灰的拇指描过蓝线。“我给那座房子铸过一口钟。来，我们把这口钟也调成当年的声音。”',
    ],
    next: [solve('crossing')],
  },
  crossing: {
    place: 'water',
    heading: ['Quay Zero', '零号码头'],
    body: [
      'The blue line ends at a door just above the tide. A brass hook waits beside it. The writing on the letter matches the nameplate. It is your mother’s childhood hand.',
      '蓝线尽头，一扇门刚好露出水面。门边空着一只铜钩。信上的笔迹和门牌一模一样。那是母亲小时候的字。',
    ],
    quote: [
      'Below the hook, she carved six words. “Ring it where we live now.”',
      '铜钩下，她又歪歪扭扭地刻了一句。“在我们现在住的地方敲响它。”',
    ],
    next: [
      transition('door', 'Hang it on the old door', '把钟挂回老宅'),
      transition('morning', 'Bring the bell back up the hill', '把钟带回山上的新家'),
    ],
  },
  windows: {
    end: 1,
    place: 'water',
    heading: ['Windows in the tide', '潮水里的窗'],
    body: [
      'Your lamp finds a row of windows under the boat. Each pane holds a room from a different year. In the last, your mother is still a girl, writing a letter. You leave her a drawing of the town on the hill.',
      '船灯照见水下一排窗。每一扇都留着不同年份的房间。最后一扇里，年幼的母亲正在写信。你给她留下一幅画，画的是山上如今的小镇。',
    ],
  },
  flotilla: {
    end: 2,
    place: 'water',
    heading: ['A hundred little boats', '百舟夜航'],
    body: [
      'There is no path through the fog. You strike the bell once. All along the hillside, old neighbors push off in little boats. They have brought thermoses, blankets and eighteen years of stories.',
      '雾里找不到路。你敲了一声钟，山脚的旧邻们纷纷撑起小船。他们带着热茶、毛毯，还有攒了十八年没讲的故事。',
    ],
  },
  door: {
    end: 3,
    place: 'water',
    heading: ['Borrowed midnight', '借来的一夜'],
    body: [
      'One clear note opens every door on Quay Zero. The ferry waits while families walk their old street for a night. At dawn you bring back the bell, its rim lined with small, wet fingerprints.',
      '一声清响，零号码头家家户户都开了门。渡船静静等着，让人们在旧街上走了一夜。黎明时你带回那口钟，钟沿上满是湿漉漉的小手印。',
    ],
  },
  morning: {
    end: 4,
    place: 'pier',
    heading: ['The first morning', '新镇的第一声钟'],
    body: [
      'You hang the bell over the ticket window. When it rings, a girl in a faded photograph turns her head. By breakfast the neighbors have painted a name on your new pier. Quay Zero.',
      '你把钟挂在售票窗上。钟声响起，褪色相片里的女孩回过头来。早饭前，街坊已在新码头漆好了名字。零号码头。',
    ],
  },
}
export const endingIds = Object.keys(book).filter((k) => book[k].end)
export const items = {
  chart: ['Blue chart', '蓝色海图'],
  bell: ['Harbor bell', '港口铜钟'],
}
export const kit = (log) => {
  const set = new Set()
  for (const { from } of log) {
    if (book[from].puzzle === 'lens') set.add('chart')
    if (book[from].puzzle === 'tune') set.add('bell')
  }
  return [...set]
}
export function accepts(puzzle, answer) {
  if (!puzzle) return answer == null
  if (!Array.isArray(answer) || answer.length !== 3) return false
  if (puzzle === 'lens') return answer.every((v, i) => v === ['moon', 'wave', 'gull'][i])
  const [l, m, r] = answer
  return (
    puzzle === 'tune' &&
    answer.every((v) => Number.isInteger(v) && v >= 1 && v <= 5) &&
    l + m + r === 9 &&
    l === r * 2 &&
    m === l - 1
  )
}
export function replay(log) {
  if (!Array.isArray(log) || log.length > 10) throw Error('Invalid journey')
  let at = 'pier'
  for (const hop of log) {
    if (
      hop?.from !== at ||
      !book[at].next?.some((e) => e.to === hop.to) ||
      !accepts(book[at].puzzle, hop.answer)
    )
      throw Error('Invalid transition')
    at = hop.to
  }
  return at
}
export function advance(log, to, answer) {
  const next = [...log, { from: replay(log), to, answer }]
  replay(next)
  return next
}
export function traceRoutes(graph = book) {
  const routes = [],
    reached = new Set(),
    problems = new Set()
  function go(key, path) {
    if (!Object.hasOwn(graph, key)) {
      problems.add('Missing scene ' + key)
      return
    }
    if (path.includes(key)) {
      problems.add('Loop at ' + key)
      return
    }
    reached.add(key)
    const scene = graph[key]
    const way = [...path, key]
    if (scene.end) {
      routes.push(way)
      if (scene.next) problems.add('Exit from ending ' + key)
      return
    }
    if (!scene.next?.length) {
      problems.add('Dead end ' + key)
      return
    }
    for (const e of scene.next) go(e.to, way)
  }
  go('pier', [])
  for (const key of Object.keys(graph)) if (!reached.has(key)) problems.add('Unreachable ' + key)
  return { routes, problems: [...problems], reached: reached.size }
}
