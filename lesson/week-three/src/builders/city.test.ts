import { expect, test } from 'vitest'
// @ts-expect-error The game is shipped as local browser JavaScript.
import * as game from './model.js'
// @ts-expect-error The same pure camera functions run in the browser.
import { camera, listOf, separated, groupLayout, locationOf } from './districts.js'
// @ts-expect-error Travel math has no document or clock dependencies.
import { hop, advanceFlight, cabinOffset, stopCount, paths } from './voyage.js'
// @ts-expect-error Pure game logic used by timed and reduced-motion crossings.
import { newFerry, steer, piers, passengers, boarded, settle, crossing } from './crossing.js'
// @ts-expect-error This is the shared Week 3 file format.
import { workbook } from '../../../profile.mjs'

const { initial, showcase, clean, construct, operate, skyline, placed, finished, studied, routeStop, plan, reorder } = game
test('a new game opens on the three Tsim Sha Tsui plots, with optional classes independent', () => {
  const s=initial()
  expect(s.city.area).toBe(0)
  expect(s.city.lesson).toBe(false)
  expect([s.district,placed(s),studied(s)]).toEqual([17,0,0])
  expect(plan(s)).toBe(false)
  expect(construct(s,51)).toBe(true)
  expect(construct(s,51)).toBe(false)
  expect(routeStop(s,51)).toBe(true)
  expect(game.active(s).stage).toBe('pick')
  expect(game.match(s,'medical')).toBe(true)
  expect(game.chooseCell(s,'0105')).toBe(true)
  expect(skyline(s,17)).toEqual([1])
  expect(placed(s)).toBe(1)
  expect(game.advance(s)).toBe(true)
  expect(game.destination(s).zh).toBe('西貢警署')
  expect(clean(s)).toEqual(s)
})
test('the showcase contains twelve free buildings and a four-stop route, without answers', () => {
  const s=showcase()
  expect([s.mode,s.city.area,placed(s),finished(s),studied(s)]).toEqual(['atlas',12,12,3,0])
  expect(s.city.route).toEqual([0,1,4,36])
  expect(s.jobs).toEqual(initial().jobs)
  expect(clean(s)).toEqual(s)
  expect(construct(s,37)).toBe(true)
  expect(routeStop(s,37)).toBe(true)
  expect(showcase().city.route).toHaveLength(4)
  expect(placed(initial())).toBe(0)
})
test('all plots work independently in any order, including after a complete free city', () => {
  const s=initial()
  for(let id=53;id>=0;id--){
    expect(routeStop(s,id)).toBe(false)
    expect(operate(s,id)).toBe(false)
    expect(construct(s,id)).toBe(true)
    expect(placed(s)).toBe(54-id)
    for(let j=0;j<6;j++)expect(operate(s,id,j%2===1)).toBe(true)
    expect(clean(s)).toEqual(s)
  }
  expect(finished(s)).toBe(18)
  expect(studied(s)).toBe(0)
  expect(s.city.baskets).toBe(game.allSites.filter((id:number)=>game.siteKind(id)==='sport').length*3)
  expect(game.match(s,'medical')).toBe(true)
  expect(game.chooseCell(s,'0105')).toBe(true)
  expect(game.advance(s)).toBe(true)
  expect(s.district).toBe(14)
  expect(placed(s)).toBe(54)
})
test('six ordered stops can be changed, removed, suggested and saved through the workbook', () => {
  const s=showcase(),w=workbook('020',s,clean)
  expect(reorder(s,0,2)).toBe(true)
  expect(s.city.route).toEqual([1,4,0,36])
  expect(routeStop(s,44)).toBe(true)
  expect(routeStop(s,52)).toBe(true)
  expect(routeStop(s,53)).toBe(false)
  expect(routeStop(s,44)).toBe(true)
  expect(routeStop(s,53)).toBe(true)
  expect(reorder(s,0,6)).toBe(false)
  expect(routeStop(s,54)).toBe(false)
  s.city.night=true
  s.city.craft='airship'
  operate(s,36,true)
  w.remember(s)
  const restored=w.read(w.request().text)
  expect(restored).toEqual(s)
  expect(w.undo()).toEqual(showcase())
  expect(w.redo()).toEqual(s)
  expect(plan(restored)).toBe(true)
  expect(restored.city.route).toHaveLength(6)
  expect(restored.city.route[0]).toBe(36)
  expect(new Set(restored.city.route)).toHaveLength(6)
  expect(clean(restored)).toEqual(restored)
})
test('v2 stays intact in play, overview and collection, including half-read lines', () => {
  const s=initial()
  game.match(s,'medical')
  game.readLine(s,'e','01')
  for(const mode of game.topics){
    const old={kind:'HK-Map-Builders/2',jobs:s.jobs,district:17,mode}
    const fresh=clean(old)
    expect(fresh.jobs).toEqual(old.jobs)
    expect(fresh.city.lesson).toBe(mode==='play')
    expect(fresh.city.area).toBe(17)
    expect(fresh.kind).toBe('HK-Map-Builders/3')
    expect(fresh.city.extra).toEqual([])
    expect(game.readLine(fresh,'n','05')).toBe('pairOK')
    expect(old.jobs[17].trace).toBe(1)
  }
})
test('foreign or inconsistent city data cannot replace the live map', () => {
  const s=showcase()
  for(const patch of [
    {area:18},{route:[0,0]},{route:[0,12]},{route:[1,2,3,4,5,6,36]},{extra:[0,0,36]},
    {riders:10000},{extra:[0],route:[0],riders:1},{scene:[]},{craft:'<svg>'},{night:1},{lesson:1},
    {baskets:1},{arbitrary:true},{extra:[1.5]},{route:[null]},
  ]){
    expect(clean({...s,city:{...s.city,...patch}})).toBeNull()
  }
  for(const [id,n] of [[1,3],[7,1],[0,-1],[6,4]]){
    const invalid=structuredClone(s)
    invalid.city.scene[id]=n
    expect(clean(invalid)).toBeNull()
  }
  expect(clean({...s,kind:'HK-Map-Builders/2'})).toBeNull()
})
test('all 54 landmarks have one place in the panorama for both screen sizes', () => {
  const s=initial()
  for(const id of game.allSites)construct(s,id)
  for(const narrow of [false,true]){
    const {zones}=camera(0,0,narrow)
    const all=separated(zones).flatMap((z:object)=>groupLayout(z,listOf(s,z)))
    expect(all.map((p:{id:number})=>p.id).sort((a:number,b:number)=>a-b)).toEqual(game.allSites)
    for(let d=0;d<18;d++){
      const zoom=camera(d,2,narrow)
      expect(zoom.zones.some((z:{ids:number[]})=>z.ids.length===1&&z.ids[0]===d)).toBe(true)
    }
  }
})
test('the ferry pays once after reaching the final pier in timed and step modes', () => {
  let runs=0
  for(let round=0;round<6;round++)for(const step of [true,false])for(let pattern=0;pattern<27;pattern++){
    const s=initial(),f=newFerry(round)
    construct(s,1)
    let expected=0
    for(let i=0;i<3;i++){
      expect(settle(s,f)).toBe(false)
      const lane=Math.floor(pattern/3**i)%3
      steer(f,lane,step)
      if(!step)crossing(f,i===2?1:(piers[i]-79)/682)
      if(lane===passengers(round)[i])expected+=i+1
    }
    expect(boarded(f)).toBe(expected)
    expect(settle(s,f)).toBe(true)
    const last=structuredClone(f)
    for(const lane of [0,1,2,3]){
      steer(f,lane,step)
      crossing(f,1)
      expect(settle(s,f)).toBe(false)
    }
    expect(f).toEqual(last)
    expect(s.city.riders).toBe(expected)
    expect(clean(s)).toEqual(s)
    runs++
  }
  expect(runs).toBe(324)
})
test('one stop makes a local loop, two go one way, longer trips return to the start', () => {
  for(const route of [[2],[0,1],[0,1,4,36],[0,1,4,36,44,53]]){
    const n=route.length===2?1:route.length
    expect(stopCount(route)).toBe(n)
    let j={leg:0,fraction:0,paused:false,done:false}
    for(let i=0;i<n;i++){
      expect(hop(route,j.leg).from).toBe(route[i])
      expect(hop(route,j.leg).to).toBe(route[(i+1)%route.length])
      j=advanceFlight(j,route)
      expect(j.done).toBe(i===n-1)
    }
  }
  expect(hop([0,1],0).local).toBe(true)
  expect(hop([0,1],0).a).toEqual(game.maps[0].xy[1])
  expect(hop([0,51],0).a).toEqual(locationOf(0))
  expect(paths([0,1,36],0).match(/M/g)).toHaveLength(1)
})
test('the aircraft and ground shadow remain visible for all 2916 ordered hops and loops', () => {
  let samples=0
  for(const source of game.allSites)for(const dest of game.allSites){
    const {a:[x,y],b:[u,v],curve,box}=hop(source===dest?[source]:[source,dest],0)
    const [left,top,w,h]=box,k=w/960*1.68
    const [, ,p,q,r,s]=curve.match(/-?\d+(?:\.\d+)?/g).map(Number)
    for(let i=0;i<=64;i++){
      const t=i/64,z=1-t
      const at=source===dest?{x:x+3*z*z*t*p+3*z*t*t*r,y:y+3*z*z*t*q+3*z*t*t*s}:
        {x:z*z*x+2*z*t*p+t*t*u,y:z*z*y+2*z*t*q+t*t*v}
      const [dx,dy]=cabinOffset(box,at)
      const cx=at.x+dx*k,cy=at.y+dy*k
      const margin=Math.min(at.x-left,at.y-top,left+w-at.x,top+h-at.y,
        cx-left-48*k,left+w-cx-48*k,cy-top-37*k,top+h-cy-33*k)
      if(!(margin>=0))throw Error(`${source} → ${dest} at ${i}: ${margin}`)
      samples++
    }
  }
  expect(samples).toBe(189540)
})
