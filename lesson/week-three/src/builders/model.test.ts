import { expect, test } from 'vitest'
// @ts-expect-error The game ships as browser JavaScript.
import * as game from './model.js'
// @ts-expect-error The shared notebook is also used without TypeScript.
import { workbook } from '../../../profile.mjs'
// @ts-expect-error Original vector drawings.
import { building } from './landmarks.js'
// @ts-expect-error Original key symbols.
import { keyArt } from './symbols.js'
import { mapWords, activity, dd365Lessons } from '../../../../lib/i18n'
import places from '../../data/places.json'
import maps from '../../data/maps.json'
import walkthrough from '../../../walkthrough.json'

const { active, match, build, address, bearing, clean, advance, initial, replay, visit, clue, siteIndex, complete, placed, finished } = game
const play = (s: ReturnType<typeof initial>) => {
  const j = active(s), i = siteIndex(j)
  expect(match(s, game.destination(s).kind)).toBe(true)
  if (!game.gridded(s.district,j)) return expect(build(s, i)).toBe(true)
  const ref=address(s.district,i)
  if (clue(s.district,j)==='read') {
    expect(game.readLine(s,'e',ref.slice(0,2))).toBe('eastOK')
    expect(game.readLine(s,'n',ref.slice(2))).toBe('pairOK')
  }
  expect(game.chooseCell(s,ref)).toBe(true)
}
test('the game has three bilingual classroom lessons and a dedicated project identity', () => {
  expect(dd365Lessons.main.type).toBe('game')
  expect(dd365Lessons.main.slug).toBe('wind-shift')
  expect(Object.keys(walkthrough)).toEqual(game.topics)
  expect(activity.tasks.map(task => task.code)).toEqual(game.topics)
  for (const [i, route] of Object.values(walkthrough).entries()) {
    expect(route).toHaveLength(3)
    expect(route.every(t => /^#[a-zA-Z]+$/.test(t))).toBe(true)
    expect(route).toContain(activity.tasks[i].target)
  }
})
test('actual eight-way bearings wrap north and use northings, not downward pixels', () => {
  const base = { x: 0, y: 0 }
  expect(bearing(base, { x: 0, y: 1 })).toBe(0)
  expect(bearing(base, { x: 1, y: 0 })).toBe(90)
  expect(bearing(base, { x: 0, y: -1 })).toBe(180)
  expect(bearing(base, { x: -1, y: 0 })).toBe(270)
  expect(bearing(base, { x: -1, y: 1 })).toBe(315)
})
test('18 distinct districts span all four regions with 54 buildings and 18 reference dots', () => {
  expect(new Set(places.map(row => row.district[0])).size).toBe(18)
  expect(new Set(places.flatMap(row => row.places.map(p => p.zh))).size).toBe(72)
  expect(game.areasByRegion.map((group: number[]) => group.length)).toEqual([4,5,8,1])
  expect([...game.areasByRegion.flat()].sort((a,b) => a-b)).toEqual(Array.from(places.keys()))
  expect(game.types).toHaveLength(18)
  expect(maps.areas).toHaveLength(18)
  expect(maps.hk).toHaveLength(5)
  for (const [d, row] of places.entries()) {
    expect(row.places).toHaveLength(4)
    expect(row.places.every(p => p.zh.length > 0 && p.en.length > 0 && p.lng > 113.8 && p.lng < 114.5 && p.lat > 22.1 && p.lat < 22.6)).toBe(true)
    expect(new Set(row.places.slice(1).map(p => p.kind)).size).toBe(3)
    expect(game.region(d)).toBeGreaterThanOrEqual(0)
  }
})
test('every illustrated dot matches its surveyed point on the map, with four different squares', () => {
  for (const [d, row] of places.entries()) {
    const sheet = maps.areas[d]
    const [left, top, m] = sheet.frame
    expect(new Set(sheet.xy.map(game.grid)).size).toBe(4)
    expect(sheet.overview).toEqual([Math.round((row.places[0].x-2450)/64),Math.round((45700-row.places[0].y)/64)])
    for (const [i,p] of row.places.entries()) {
      const [x,y] = sheet.xy[i]
      expect(Math.abs(x-(p.x-left)/m)).toBeLessThanOrEqual(.501)
      expect(Math.abs(y-(top-p.y)/m)).toBeLessThanOrEqual(.501)
      expect(address(d,i)).toMatch(/^0[0-5]0[3-6]$/)
      for (const [a,b] of sheet.xy) if (a!==x || b!==y) expect(Math.hypot(a-x,b-y)).toBeGreaterThan(118)
    }
  }
})
test('street clues use distance to the visible road, with a margin over both other plots', () => {
  let unique = 0
  for (const [d,sheet] of maps.areas.entries()) {
    for (const [index,lane] of sheet.streets.entries()) {
      expect(lane.name.every(v=>v && v!=='Slip Road')).toBe(true)
      const lines=lane.path.split('M').filter(Boolean).map(seg=>seg.split(' ').map(a=>a.split(',').map(Number)))
      const distances=sheet.xy.map(([x,y])=>Math.min(...lines.flatMap(line=>line.slice(1).map(([x2,y2],n)=>{
        const [x1,y1]=line[n],dx=x2-x1,dy=y2-y1
        const t=Math.min(1,Math.max(0,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy||1)))
        return Math.hypot(x-(x1+t*dx),y-(y1+t*dy))
      }))))
      expect(Number.isFinite(distances[1+index])).toBe(true)
      if(!lane.unique)continue
      unique++
      const others=distances.slice(1).filter((_,i)=>i!==index)
      expect(Math.min(...others)-distances[1+index],places[d].area[1]).toBeGreaterThan(40)
    }
  }
  expect(unique).toBe(49)
})
test('all 72 landmarks render offline, every key has a bilingual meaning', () => {
  for (const [d,row] of places.entries()) {
    for (const [i,p] of row.places.entries()) {
      expect(building(d,i)).not.toMatch(/undefined|NaN|https?:|<script|foreignObject/)
      expect(keyArt(p.kind)).toContain('<path')
      expect(mapWords[p.kind]['zh-HK']).toBeTruthy()
      expect(mapWords[p.kind].en).toBeTruthy()
    }
  }
})
test('the Clock Tower neighbourhood teaches east, west and north-east, with no duplicate answer', () => {
  const reference=places[0].places
  expect(reference.map(p=>p.zh)).toEqual(['前九廣鐵路鐘樓','香港太空館','天星渡輪碼頭','半島酒店'])
  expect([1,2,3].map(i=>game.direction(0,i))).toEqual(['east','west','ne'])
  expect([0,1,2,3].map(i=>address(0,i))).toEqual(['0204','0405','0104','0406'])
})
test('no unaided direction question near an octant boundary or an ambiguous neighbour',()=>{
  expect(game.clearDirection(7,1)).toBe(false)
  expect(game.clearDirection(11,1)).toBe(false)
  expect(game.clearDirection(16,3)).toBe(false)
  for (const [d,row] of places.entries()) for(let round=0;round<=6;round++)for(let step=0;step<3;step++){
    const j={round,step},i=siteIndex(j)
    const question=clue(d,j)
    if(question==='direction'){
      const a=bearing(row.places[0],row.places[i])
      expect(Math.abs(a%45-22.5)).toBeGreaterThanOrEqual(4)
      expect([1,2,3].filter(k=>game.direction(d,k)===game.direction(d,i))).toEqual([i])
    }else if(question==='road')expect(maps.areas[d].streets[i-1].unique).toBe(true)
    else expect(['grid','read']).toContain(question)
  }
})
test('cannot build early or twice, skip an unbuilt level or earn a sticker by guessing the wrong key',()=>{
  const s=initial()
  expect(build(s,1)).toBe(false)
  expect(match(s,'hotel')).toBe(false)
  expect(advance(s)).toBe(false)
  expect(replay(s)).toBe(false)
  expect(s).toEqual(initial())
  expect(match(s,'medical')).toBe(true)
  expect(build(s,2)).toBe(false)
  expect(match(s,'museum')).toBe(false)
  expect(placed(s)).toBe(0)
  game.hint(s);expect(active(s).hint).toBe(true)
  expect(game.chooseCell(s,'0105')).toBe(true)
  expect(active(s).hint).toBe(false)
  expect(build(s,1)).toBe(false)
  expect(placed(s)).toBe(1)
})
test('all 54 rounds can be played straight through from zero to the Hong Kong map',()=>{
  const s=initial()
  for(let n=0;n<54;n++){
    if(n<4)expect(s.district).toBe([17,14,17,17][n])
    expect(placed(s)).toBe(n)
    play(s);expect(clean(s)).toEqual(s)
    expect(advance(s)).toBe(true)
  }
  expect(s.mode).toBe('atlas')
  expect(placed(s)).toBe(54);expect(finished(s)).toBe(18)
})
test('free travel resumes interrupted selections without forcing a previous district',()=>{
  const s=initial()
  match(s,'medical');game.hint(s)
  expect(visit(s,18)).toBe(false);expect(visit(s,1.4)).toBe(false)
  visit(s,3);play(s);advance(s)
  visit(s,17);expect(active(s).stage).toBe('place');expect(active(s).hint).toBe(true)
  game.chooseCell(s,'0105');visit(s,3);expect(active(s).step).toBe(1)
  expect(placed(s)).toBe(2)
})
test('all 378 tasks across six mixed replays offer exactly one correct symbol, with a permanent album',()=>{
  const s=initial()
  for(let d=0;d<18;d++){
    visit(s,d)
    for(let r=0;r<7;r++){
      if(r)expect(replay(s)).toBe(true)
      for(let step=0;step<3;step++){
        const j=active(s),options=game.choices(d,j)
        expect(options).toContain(game.destination(s).kind)
        expect(new Set(options).size).toBe(3)
        expect(game.earned(j).length).toBe(r?3:step)
        play(s)
        if(step<2){advance(s);visit(s,d)}
      }
      expect(complete(active(s))).toBe(true)
    }
  }
  expect(placed(s)).toBe(54)
  replay(s);expect(active(s).round).toBe(1)
})
test('strict day, version and game checks never read the previous weather project as a city',()=>{
  const w=workbook('020',initial(),clean)
  const doc=JSON.parse(w.request().text)
  expect(w.read(JSON.stringify(doc))).toEqual(initial())
  for(const v of [
    {...doc,id:'019'}, {...doc,version:2}, {...doc,extra:1},
    {...doc,activity:{mode:'map',records:[],custom:null,focus:0}},
    {...doc,activity:{...initial(),kind:'wind-shift'}}, {...doc,activity:{...initial(),records:[]}},
  ])expect(()=>w.read(JSON.stringify(v))).toThrow()
  expect(w.dirty()).toBe(false)
})
test('reject inconsistent phases, unexpected fields and malformed rows',()=>{
  const s=initial()
  for (const patch of [{mode:'map'}, {district:-1}, {district:18}, {district:NaN}, {jobs:[]}, {jobs:Array(18).fill(null)}, {jobs:Array(18)}])
    expect(clean({...s,...patch})).toBeNull()
  for (const patch of [{stage:'done'}, {round:'2'}, {round:7}, {step:3}, {hint:true}, {hint:'false'}, {extra:'x'}]){
    const q=initial();Object.assign(active(q),patch)
    expect(clean(q)).toBeNull()
  }
})
test('receipt revision, undo, redo and a bilingual reopening round trip preserve exact progress',()=>{
  const s=initial(),w=workbook('020',s,clean)
  play(s);w.remember(s)
  const old=w.request()
  advance(s);w.remember(s);expect(old.confirm()).toBe(false)
  expect(active(w.undo()).stage).toBe('built');expect(active(w.redo()).stage).toBe('pick')
  const now=w.request();expect(now.confirm()).toBe(true);expect(w.dirty()).toBe(false)
  const copy=w.read(now.text);expect(copy).toEqual(s);expect(w.open(copy)).toBe(true)
  expect(w.canUndo()).toBe(false)
})

test('the 24 references identify the square above and right of its lower-left corner',()=>{
  expect(game.eastings).toEqual(['00','01','02','03','04','05'])
  expect(game.northings).toEqual(['03','04','05','06'])
  expect(new Set(game.cells).size).toBe(24)
  expect(game.cells.slice(0,2)).toEqual(['0006','0106'])
  expect(game.cells.slice(-2)).toEqual(['0403','0503'])
  for(const ref of game.cells){
    const [left,lower]=game.corner(ref)
    for(const dx of [0,1,70,139.999])for(const dy of [0,1,70,139.999]){
      expect(game.grid([left+dx,lower-dy])).toBe(ref)
    }
  }
  expect(game.grid([139,421])).toBe('0003')
  expect(game.grid([140,420])).toBe('0104')
  expect(address(17,1)).toBe('0105')
  expect(address(14,3)).toBe('0306')
  expect(address(3,1)).toBe('0105')
  expect(game.reverse('0305')).toBe('0503')
})
test('visit a relative in Tin Shui Wai then report a lost bag in Sai Kung in two turns',()=>{
  const s=initial()
  expect(s.district).toBe(17)
  expect(game.destination(s).zh).toBe('天水圍醫院')
  expect(clue(17,active(s))).toBe('grid')
  expect(match(s,'medical')).toBe(true)
  expect(build(s,1)).toBe(false)
  for(const code of ['0501','105','0106','0205','0105 ','00105',105,null])expect(game.chooseCell(s,code)).toBe(false)
  expect(placed(s)).toBe(0)
  expect(game.chooseCell(s,'0105')).toBe(true)
  expect(game.chooseCell(s,'0105')).toBe(false)
  expect(advance(s)).toBe(true)
  expect(s.district).toBe(14)
  expect(game.destination(s).zh).toBe('西貢警署')
  expect(clue(14,active(s))).toBe('read')
  expect(match(s,'police')).toBe(true)
  expect(game.readLine(s,'n','06')).toBe('orderTry')
  expect(game.readLine(s,'e','04')).toBe('eastTry')
  expect(game.readLine(s,'e','3')).toBe('eastTry')
  expect(active(s).trace).toBe(0)
  expect(game.readLine(s,'e','03')).toBe('eastOK')
  expect(game.readLine(s,'e','03')).toBe('needNorth')
  expect(game.readLine(s,'n','05')).toBe('northTry')
  expect(game.chooseCell(s,'0306')).toBe(false)
  expect(game.readLine(s,'n','06')).toBe('pairOK')
  expect(game.chooseCell(s,'0305')).toBe(false)
  expect(game.chooseCell(s,'0306')).toBe(true)
  expect(game.earned(active(s))).toEqual([3])
  expect(placed(s)).toBe(2)
  expect(advance(s)).toBe(true)
  expect(s.district).toBe(17)
  expect(game.destination(s).zh).toBe('天水圍體育館')
  expect(game.earned(s.jobs[17])).toEqual([1])
  expect(game.earned(s.jobs[14])).toEqual([3])
})
test('reverse practice cannot duplicate a sticker, reveal another site or discard a half-read number',()=>{
  const s=initial()
  expect(game.quiz(s)).toBe(false)
  play(s)
  const done=structuredClone(s)
  expect(game.quiz(s)).toBe(true)
  expect(game.builtNow(active(s))).toEqual([1])
  expect(advance(s)).toBe(false)
  expect(game.readLine(s,'e','01')).toBe('eastOK')
  const w=workbook('020',s,clean),saved=w.request()
  const reloaded=w.read(saved.text)
  expect(active(reloaded).trace).toBe(1)
  expect(game.readLine(reloaded,'n','05')).toBe('readOK')
  expect(reloaded).toEqual(done)
  expect(game.quiz(s)).toBe(true)
  expect(s).toEqual(done)
})
test('grid questions accept an entire square and rule out every other square on all 18 maps',()=>{
  const s=initial()
  const variants=new Set()
  for(let d=0;d<18;d++)for(let round=0;round<7;round++)for(let step=0;step<3;step++){
    s.district=d
    const j=active(s)
    Object.assign(j,{round,step,stage:'place',hint:false,trace:0})
    const task=clue(d,j)
    variants.add(task)
    if(step===2)expect(game.gridded(d,j)).toBe(true)
    if(!game.gridded(d,j))continue
    const ref=address(d,siteIndex(j))
    expect(build(s,siteIndex(j))).toBe(false)
    if(task==='read'){
      expect(game.chooseCell(s,ref)).toBe(false)
      expect(game.readLine(s,'e',ref.slice(0,2))).toBe('eastOK')
      expect(game.readLine(s,'n',ref.slice(2))).toBe('pairOK')
    }
    for(const cell of game.cells)if(cell!==ref)expect(game.chooseCell(s,cell)).toBe(false)
    expect(game.chooseCell(s,ref)).toBe(true)
    expect(clean(s)).toEqual(s)
  }
  expect(variants).toEqual(new Set(['grid','read','direction','road']))
})
test('v1 collection migration preserves all 1,512 valid job variants, including an unfinished Sai Kung album',()=>{
  const previous={kind:'HK-Map-Builders/1',district:14,mode:'play',jobs:places.map(()=>({round:0,step:0,stage:'pick',hint:false}))}
  const oldOrder=[[1,2,3],[2,3,1],[3,1,2],[2,1,3],[3,2,1],[1,3,2]]
  let count=0
  for(let d=0;d<18;d++)for(let round=0;round<=6;round++)for(let step=0;step<3;step++)for(const state of ['pick','place','hint','built']){
    const job={round,step,stage:state==='hint'?'place':state,hint:state==='hint'}
    previous.jobs[d]=job
    const upgraded=clean(previous),current=upgraded.jobs[d]
    const list=oldOrder[round%6].slice(0,step+Number(state==='built'))
    expect(siteIndex(current)).toBe(oldOrder[round%6][step])
    expect(game.builtNow(current)).toEqual(list)
    expect(game.earned(current)).toEqual(round?[1,2,3]:list)
    expect(current).toEqual({...job,trace:0,policeFirst:false})
    expect(previous.jobs[d]).toBe(job)
    count++
  }
  expect(count).toBe(1512)
  previous.jobs[14]={round:0,step:1,stage:'place',hint:true}
  const upgraded=clean(previous)
  expect(game.destination(upgraded).zh).toBe('西貢賽馬會大會堂')
  expect(game.earned(active(upgraded))).toEqual([1])
  expect(clean(upgraded)).toEqual(upgraded)
  previous.jobs[14].stage='quiz'
  expect(clean(previous)).toBeNull()
  expect(clean({...initial(),kind:'HK-Map-Builders/1'})).toBeNull()
})
test('only the two applicable lines can be pending in a saved city',()=>{
  for(const patch of [{trace:1},{trace:'01'},{policeFirst:true},{stage:'quiz',trace:2},{stage:'place',trace:3},{stage:'built',trace:1}]){
    const s=initial();Object.assign(active(s),patch)
    expect(clean(s)).toBeNull()
  }
  const s=initial()
  visit(s,0);match(s,'museum');active(s).trace=1
  expect(clean(s)).toBeNull()
})
