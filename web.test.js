const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = path => fs.readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
const script = read('RadCheck-Viewer.user.js')
const section = (start, end) => {
  const left = script.indexOf(start), right = script.indexOf(end, left)
  assert(left >= 0 && right > left, start)
  return script.slice(left, right)
}
assert.equal(section('// lexicon-v4:start', 'const palette=').trim(),
  read('Core.js').split('function runLocal(')[0].slice(read('Core.js').indexOf('// lexicon-v4:start')).trim())
assert.equal(section('function languageProfile()', 'const weekly=').trim(),
  read('language.js').split('function learnLocal(')[0].trim())
assert.equal(section('const choiceKey=', 'function drawWeekly(').trim(), read('web-memory.js').trim())
assert.deepEqual(script.match(/^\/\/ @(?:match|include)\s+.+/gm), ['// @match        https://www.imagingunion.com/*'])
assert(!/(?:[0-9]{1,3}\\?\.){3}[0-9]{1,3}|(?:consulGroupId:|groupId=)\d+/.test(script))
let controls = []
const doc = {querySelectorAll: () => controls}
const {currentGroup, matchingTeam, auditParams, viewerAddress} = vm.runInNewContext(
  section('const directOrigin=', 'let pendingAudit') +
  section('function auditParams(', 'function sameStudy(') +
  section('function viewerAddress(', 'function addViewer(') +
  ';({currentGroup,matchingTeam,auditParams,viewerAddress})', {doc, URLSearchParams, URL})
const params = () => auditParams('测试', 1, ['2023-01-01','2026-01-01'])
for (const ids of [[], [''], ['0'], ['1&x'], ['7','8']]) {
  controls = ids.map(value => ({value}))
  assert.equal(currentGroup(), '')
  assert.throws(params, /missing team/)
  assert(!matchingTeam({consulGroupId:''}))
}
controls = [{value:' 7 '}]
assert.equal(params().get('consulGroupId'), '7')
assert(matchingTeam({consulGroupId:7}))
controls[0].value = '8'
assert(!matchingTeam({consulGroupId:7}))
const view = url => viewerAddress({result:true,resultdesc:url}, '1.2.3', '0')
const path = '/IUVIEWER/viewer/1.2.3/demo'
assert.equal(view(path), 'https://www.imagingunion.com'+path)
assert(!view('https://example.invalid'+path))
assert(!view(path+'?unexpected'))
assert(!view(path.replace('1.2.3','1.2.4')))
console.log('Web build, team selection and viewer checks passed')
