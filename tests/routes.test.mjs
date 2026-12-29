import { test } from 'node:test'
import assert from 'node:assert/strict'
import { traceRoutes, advance, replay, accepts, kit, endingIds, book } from '../story.mjs'
const lens = ['moon', 'wave', 'gull'],
  tune = [4, 3, 2]
test('a single solution for each mechanism', () => {
  const answers = []
  for (let l = 1; l <= 5; l++)
    for (let m = 1; m <= 5; m++)
      for (let r = 1; r <= 5; r++) if (accepts('tune', [l, m, r])) answers.push([l, m, r])
  assert.deepEqual(answers, [tune])
  const triples = []
  for (const a of lens)
    for (const b of lens) for (const c of lens) if (accepts('lens', [a, b, c])) triples.push([a, b, c])
  assert.deepEqual(triples, [lens])
})
test('all six paths replay forward and backward with the right items', () => {
  const { routes, problems, reached } = traceRoutes()
  assert.deepEqual(problems, [])
  assert.equal(reached, 12)
  assert.equal(routes.length, 6)
  assert.deepEqual(new Set(routes.map((r) => r.at(-1))), new Set(endingIds))
  for (const path of routes) {
    let log = []
    for (const next of path.slice(1)) {
      const { puzzle } = book[replay(log)]
      log = advance(log, next, puzzle === 'lens' ? lens : puzzle === 'tune' ? tune : null)
      assert.equal(replay(JSON.parse(JSON.stringify(log))), next)
    }
    const inventory = kit(log).sort()
    const expected = {
      windows: ['chart'],
      flotilla: ['bell'],
      door: ['bell', 'chart'],
      morning: ['bell', 'chart'],
    }
    assert.deepEqual(inventory, expected[path.at(-1)])
    for (let i = log.length; i >= 0; i--) assert.equal(replay(log.slice(0, i)), path[i])
  }
})
test('invalid saves and wrong answers cannot skip a gate', () => {
  assert.throws(() => advance([], 'morning'))
  assert.throws(() => advance(advance([], 'tower'), 'chart', ['moon', 'gull', 'wave']))
  assert.throws(() => advance(advance([], 'smith'), 'bell', [1, 2, 3]))
  assert.throws(() => replay([{ from: 'pier', to: '__proto__' }]))
  assert.throws(() => replay(new Array(12)))
  assert.throws(() => replay('bad save'))
})
test('the graph guard detects holes, dangling links, cycles and disconnected scenes', () => {
  const modified = structuredClone(book)
  modified.bell.next = []
  modified.chart.next[1].to = 'nowhere'
  modified.smithLate.next[0].to = 'pier'
  const problems = traceRoutes(modified).problems
  for (const p of ['Dead end bell', 'Missing scene nowhere', 'Loop at pier', 'Unreachable crossing'])
    assert(problems.includes(p))
})
test('every scene and interaction has two nonempty labels', () => {
  for (const scene of Object.values(book)) {
    const pairs = [
      scene.body,
      scene.heading,
      scene.clue,
      scene.quote,
      scene.hint,
      ...(scene.next || []).map((c) => c.label),
    ]
    for (const pair of pairs.filter(Boolean)) {
      assert.equal(pair.length, 2)
      assert(pair[0].trim() && /[\u4e00-\u9fff]/.test(pair[1]))
    }
  }
})
