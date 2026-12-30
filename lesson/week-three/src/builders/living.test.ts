import { expect, test } from 'vitest'
// @ts-expect-error The classroom runs these same modules as local JavaScript.
import * as game from './model.js'
// @ts-expect-error Motion is independent of the DOM and the workbook.
import { services, carPose, walkPose, ferryPose, footways, circuit, strollPose } from './neighbours.js'
// @ts-expect-error Local geometry in the common 840 by 560 viewport.
import { roads } from './routes.js'
// @ts-expect-error Pairs of neighbouring buildings on one street map.
import { strolls } from './strolls.js'

type Point = [number, number]
const distance=(a:Point,b:Point)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function segments(d:number){
 const lanes:Array<[Point,Point]>=[]
 for(const row of game.maps[d].paths){
  for(const stroke of row.split('M').filter(Boolean)){
   const points=[...stroke.matchAll(/(-?\d+),(-?\d+)/g)].map(q=>[+q[1],+q[2]] as Point)
   for(let i=1;i<points.length;i++)lanes.push([points[i-1],points[i]])
  }
 }
 return lanes
}
function offset(p:Point,a:Point,b:Point){
 const dx=b[0]-a[0],dy=b[1]-a[1]
 const f=Math.min(1,Math.max(0,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)))
 return distance(p,[a[0]+dx*f,a[1]+dy*f])
}
const fleet=Object.keys(services).map(Number)
test('the editable six-site sample has no answers, no timestamps and no city-trip edits',()=>{
 const s=game.livingCity(),original=JSON.stringify(s)
 expect(s.city.extra).toEqual([42,43,44,51,52,53])
 expect([s.city.area,s.mode,s.kind,game.placed(s),game.studied(s)]).toEqual([17,'play','HK-Map-Builders/3',6,0])
 expect(s.jobs).toEqual(game.initial().jobs)
 expect(s.city.route).toEqual([])
 expect(game.clean(s)).toEqual(s)
 for(let i=0;i<150;i++){carPose(51,i/2);walkPose(52,1,i/3);ferryPose(i)}
 expect(JSON.stringify(s)).toEqual(original)
 expect(game.initial().city.extra).toEqual([])
 expect(game.showcase().city.extra).toHaveLength(12)
})
test('each response and postal facility owns a road and a short separate driveway',()=>{
 expect(fleet).toEqual(game.allSites.filter((id:number)=>['medical','police','fire','mail'].includes(game.siteKind(id))))
 expect(fleet).toHaveLength(13)
 for(const id of fleet){
  const {lane,door,publicLane}=services[id]
  expect(distance(door,lane.at(0))).toBeLessThan(38)
  expect(lane.length-publicLane.length).toBeLessThan(110)
  expect(publicLane.length).toBeGreaterThan(185)
  const network=segments(game.siteOf(id)[0])
  let furthest=0
  for(let r=0;r<=publicLane.length;r+=2){
    const p=publicLane.at(r)
    let d=Infinity
    for(const [a,b] of network)d=Math.min(d,offset(p,a,b))
    furthest=Math.max(d,furthest)
  }
  expect(furthest).toBeLessThan(2.5)
 }
})
test('a vehicle leaves its own building, meets a visitor, turns, and comes home smoothly',()=>{
 for(const id of fleet){
   const {lane,trip,wait,cycle}=services[id]
   const target=roads[id].street.at(-1)
   const start=carPose(id,0)
   const half=carPose(id,trip/2)
   const checkpoint=carPose(id,trip+.43*wait)
   expect(start.phase).toBe('out')
   expect(start.pos).toEqual(lane.at(0))
   expect(checkpoint.phase).toBe('stop')
   expect(checkpoint.pos).toEqual(target)
   expect(carPose(id,trip+wait+.001).phase).toBe('back')
   expect(carPose(id,cycle-.5).phase).toBe('home')
   expect(carPose(id,cycle).pos).toEqual(start.pos)
   const back=carPose(id,1.5*trip+wait)
   expect(distance(half.pos,back.pos)).toBeLessThan(.001)
   expect(Math.abs(half.angle-back.angle)).toBeCloseTo(180,2)
   let previous=start
   for(let i=1;i<=Math.round(cycle*20);i++){
     const pose=carPose(id,i/20)
     if(distance(pose.pos,previous.pos)>4||!Number.isFinite(pose.angle))throw Error('vehicle continuity '+id)
     previous=pose
   }
 }
})
test('the ambulance boards a patient only after the stop and lets them out at the hospital',()=>{
 for(const id of [5,34,51]){
   const {trip,wait,home,cycle}=services[id]
   expect(carPose(id,trip*.9).alpha).toBe(1)
   expect(carPose(id,trip+.38*wait).onboard).toBe(false)
   expect(carPose(id,trip+.9*wait).alpha).toBe(0)
   expect(carPose(id,trip+wait+1).onboard).toBe(true)
   const arrival=carPose(id,cycle-.59*home)
   expect([arrival.phase,arrival.onboard,arrival.alpha]).toEqual(['home',false,1])
   expect(carPose(id,cycle-.1).alpha).toBe(0)
   // Keep the passenger's feet on the pavement beside the returned van.
   for(let i=4;i<70;i++){
     const frame=carPose(id,cycle-home+home*i/100)
     const angle=frame.angle*Math.PI/180
     const dx=frame.visitor[0]-frame.pos[0],dy=frame.visitor[1]-frame.pos[1]
     const across=dx*Math.cos(angle)+dy*Math.sin(angle)
     const along=-dx*Math.sin(angle)+dy*Math.cos(angle)
     expect(Math.abs(across)>=31||Math.abs(along)>=14).toBe(true)
   }
 }
})
test('the Sai Kung patrol stops for a handover and returns with the recovered bag',()=>{
 const {trip,wait,stop}=services[44]
 const at=(q:number)=>carPose(44,trip+wait*q)
 expect(at(.05).carry).toBe(true)
 expect(at(.44).size).toBe(1)
 expect(distance(at(.44).staff,stop)).toBeLessThan(20)
 expect(at(.62).carry).toBe(false)
 expect(at(.95).size).toBe(0)
 expect(carPose(44,trip+wait+1).phase).toBe('back')
})
test('all 54 sites have visitors and the ferry loads three people before leaving',()=>{
 expect(footways).toHaveLength(54)
 for(const id of game.allSites){
   const [d,i]=game.siteOf(id)
   expect(distance(game.maps[d].xy[i],footways[id].at(0))).toBeLessThan(21)
   const steps=new Set<string>()
   for(let n=0;n<130;n++)steps.add(walkPose(id,0,n/10).stage)
   expect([...steps].sort()).toEqual(id===1?['board']:['enter','inside','leave','use'])
 }
 expect(ferryPose(0).passengers).toEqual([0,0,0])
 expect(ferryPose(4.8).passengers).toEqual([1,1,1])
 expect(ferryPose(9).phase).toBe('out')
 expect(ferryPose(14).phase).toBe('landing')
 expect(ferryPose(17).passengers).toEqual([0,0,0])
 expect(ferryPose(24)).toEqual(ferryPose(0))
})
test('every same-district pair connects and the return trip uses the same door',()=>{
 expect(Object.keys(strolls)).toHaveLength(54)
 for(let d=0;d<18;d++){
  const first=d*3
  for(const order of [[0,1],[0,2],[1,2],[0,1,2],[0,2,1],[2,1,0]]){
    const ids=order.map(i=>first+i)
    const tour=circuit(ids)
    for(const leg of tour.legs){
      const a=strollPose(tour,leg.start)
      const b=strollPose(tour,leg.start+leg.walk+.35)
      const c=strollPose(tour,(leg.start+leg.duration+.00001)%tour.duration)
      expect(a.from).toEqual(leg.from)
      expect(b.stage).toBe('inside')
      expect(b.visible).toBe(0)
      expect(c.from).toEqual(b.to)
      expect(distance([b.x,b.y],[c.x,c.y])).toBeLessThan(.02)
    }
  }
 }
})
