import { $, $$, icon, cleanup, listen, reduced } from '../shared/ui.js'
import { t } from './labels.js'
import { siteKind,skyline,idOf } from './model.js'
import { g,pen,rect,dot,ellipse,ink,many } from './city-art.js'
import { services,footways,carPose,walkPose,ferryPose,circuit,strollPose } from './neighbours.js'
import { vehicleArt,neighbour,shelter,ferryArt,layer,item } from './street-art.js'

const round=n=>Math.round(n*100)/100
const plot=pts=>'M'+pts.map(p=>p.join(',')).join(' ')
const amber='#ffdc73',white='#fffcf4'
// Motion runs entirely in the view. Repainting the shell, moving to another
// district or opening a modal does not reset a travelling car to the depot.
const localTimes=new Map(),boosts=new Map()
let paused=false,controller=null
const age=id=>localTimes.get(id)??(id===51?.48:id===44?.7:id===1?.54:id===53?4.1:1.2+(id%5)*.83)
export function sendCar(id,fresh){
 if(!services[id])return
 if(fresh)localTimes.set(id,.1)
 else if(!reduced()&&!paused)boosts.set(id,3)
 else localTimes.set(id,age(id)+1.7)
}
export const motionTitle=()=>t(reduced()?'ctMoment':paused?'ctLive':'ctFreeze')
export const motionIcon=()=>reduced()?'ChevronRight':paused?'Play':'Pause'
export const isPaused=()=>paused
export const changeMotion=()=>controller?.()
function pavement(id,night){
 const {points}=footways[id]
 const transit=services[id],p=plot(points)
 if(id===1)return pen('M185,354 217,344','#674b3c',17)+pen('M185,354 217,344','#efbd82',13)+pen(p,'#654f3f',21)+pen(p,'#f4c489',17)+pen(p,'#bb7d4e',16,'stroke-dasharray="2 8"')+
    many(4,n=>dot(176+n%2*15,380+Math.floor(n/2)*40,3,white,ink,1.4))
 const bricks=pen(p,night?'#4b6e82':'#c79f71',13)+pen(p,night?'#7c91a1':'#fef2c7',10)+
    pen(p,night?'#d4ac73':'#ebc389',9,'stroke-dasharray="1.2 8"')
 if(!transit)return bricks
 const [u,v]=transit.lane.points.at(-1)
 const [x,y]=transit.stop
 const start=plot(transit.lane.points.slice(0,transit.lane.points.length-transit.publicLane.points.length+1))
 const bay=pen(`M${u},${v} ${x},${y}`,night?'#485b70':'#fef2c7',11)+ellipse(x,y,19,6,night?'#bccd99':'#b5db84',ink,1.3)+
    g(x,y,.9,shelter(transit.kind,night))
 // A narrow lit driveway joins a building to its first mapped street node.
 return bricks+pen(start,night?'#1d3e57':'#aa8662',22)+pen(start,night?'#82979e':'#fffbef',19)+
    pen(start,night?'#4b647c':'#ecd4a5',14)+pen(start,night?amber:white,2.4,'stroke-dasharray="6 8"')+bay
}
const actor=(id,k,index,uniform=false,role='walk')=>`<g data-person="${id}" data-role="${role}" data-index="${index}">
  ${ellipse(0,0,10.7,3,'#142f4938')}${layer('face',neighbour(k,id*3+index,uniform))}</g>`
function vehicle(id,night){
 const k=siteKind(id),med=k==='medical',cop=k==='police'
 const staff=med?'':actor(id,k,4,true,'staff')
 const ride=med||cop?actor(id,k,5,false,'guest'):''
 const hose=k==='fire'?`<g data-hose="${id}">${pen('M0-10Q-12-43-30-13','#318ac4',5)}${pen('M0-11Q-13-43-30-14','#abedff',2)}</g>`:''
 return `<g data-van="${id}" data-kind="${k}">${vehicleArt(k,night)}</g>${ride}${staff}${hose}`
}
function pedestrians(id,night){
 const k=siteKind(id)
 if(k==='pier')return `<g data-vessel="${id}">${ferryArt()}</g>`+many(3,i=>actor(id,k,i))
 return many(2,i=>actor(id,k,i,i===0&&!!services[id]))+(services[id]?vehicle(id,night):'')
}
function promenade(ids,night){
 if(ids.length<2)return {trail:'',walker:''}
 const plan=circuit(ids)
 const paths=[...new Map(plan.legs.map(leg=>[leg.key,leg.lane])).values()]
 const trail=paths.map(lane=>{
   const d=plot(lane.points)
   return pen(d,night?'#a7c4c2':'#b8875c',9,'opacity=".48"')+
      pen(d,night?'#51677d':'#ffedc6',6.4)+pen(d,night?'#ffcf8b':'#e9b57a',4.6,'stroke-dasharray="1.2 11"')
 }).join('')
 const items=ids.map(id=>`<g data-carry="${id}">${item(siteKind(id))}</g>`).join('')
 const body=ellipse(0,0,12,4,'#21374238')+layer('face',neighbour('rail',10,false,items))
 return {trail,walker:`<g data-person="${ids[0]}" data-index="9" data-stroll="${ids.join(',')}" data-role="visitor">${body}</g>`}
}
export function dailyStreet(s,d,freeze=false){
 const ids=skyline(s,d).map(i=>idOf(d,i))
 const link=promenade(ids,s.city.night)
 const base=link.trail+ids.map(id=>pavement(id,s.city.night)).join('')
 const body=link.walker+ids.map(id=>pedestrians(id,s.city.night)).join('')
 if(freeze&&body){
   // Make a fresh, unmounted vector at this view's exact clock reading.
   // No UI markup, saved data, timers or external assets enter the export.
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
   svg.innerHTML=body
   const actors=ensemble(svg)
   paint(actors,0)
   return {entrances:base,people:svg.innerHTML,traffic:false}
 }
 return {entrances:base,people:body,traffic:ids.some(id=>services[id])}
}
// The world view is schematic. Movement follows each little model's own
// front street. Individual road geometry only appears on the district board.
export function districtLife(z,list,night,poster,current){
 if(!list.length)return ''
 const cars=list.filter(i=>services[i]).reverse()
 if(cars.includes(current))cars.unshift(...cars.splice(cars.indexOf(current),1))
 const walker=(i,x,y)=>g(x,y,.46,neighbour(siteKind(i),i,false,''))
 const body=walker(list[0],-19,3)+(list.length>1?walker(list[1],-33,2):'')
 const walk=poster?body:layer('street',body)
 const travel=(poster?cars.slice(0,1):cars).map(id=>
   g(13,1,.51,vehicleArt(siteKind(id),night,true),`data-small-car="${id}"`)
 ).join('')
 return g(z.x,z.y,z.w/122,walk+travel,`data-community="${list[0]}" data-highlight="${cars.includes(current)?current:''}"`)
}
const move=(el,x,y,more='')=>el.setAttribute('transform',`translate(${round(x)} ${round(y)})${more}`)
const turn=(el,angle,x,y)=>el.setAttribute('transform',`rotate(${round(angle)} ${x} ${y})`)
const fade=(el,a)=>el.setAttribute('opacity',round(a))
const part=(el,key)=>$(`[data-part="${key}"]`,el)
function walking(el){
 const id=Number(el.dataset.person),role=el.dataset.role,n=Number(el.dataset.index),k=siteKind(id)
 const face=part(el,'face'),left=part(el,'left'),right=part(el,'right'),arm=part(el,'arm'),goods=part(el,'goods')
 const childScale=n===1?.9:n===2?.84:n===9?1.08:1
 const plan=el.dataset.stroll?circuit(el.dataset.stroll.split(',').map(Number)):null
 const holds=$$('[data-carry]',el)
 const swap=k==='medical'||k==='police'||k==='fire'||k==='mail'
 const pack=k==='mall'||k==='market'||k==='library'||k==='hotel'||k==='temple'
 return (time,travel)=>{
   let x,y,visible,direction,stride,action,hold,stage
   if(plan){
     const pose=strollPose(plan,time+plan.legs[0].walk*.23)
     ;({x,y,visible,direction,stride,action,hold,stage}=pose)
     if(el.dataset.from!==String(pose.from)){
       el.dataset.from=pose.from;el.dataset.to=pose.to
       for(const e of holds)fade(e,Number(e.dataset.carry)===pose.from?1:0)
     }
   }else if(role==='walk'){
     ;({x,y,visible,direction,stride,action,hold,stage}=walkPose(id,n,time))
   }else{
     const staff=role==='staff',service=services[id]
     const [a]=service.lane.points.at(-1)
     ;[x,y]=staff?travel.staff:travel.visitor
     visible=staff?travel.size:travel.alpha
     direction=service.stop[0]<a?1:-1
     if(staff)direction*=-1
     if(k==='medical'&&travel.phase==='home')direction=-1
     stride=travel.turning?Math.sin(time*15):0
     action=travel.lean
     hold=Number(travel.carry)
     stage=travel.phase
   }
   if(el.dataset.activity!==stage)el.dataset.activity=stage
   fade(el,visible)
   if(visible===0)return
   const size=childScale*(.72+.28*visible)
   move(el,x,y,` scale(${round(size)})`)
   move(face,0,-Math.abs(stride)*1.8,` scale(${direction} 1)`)
   turn(left,30*stride,-3,-11)
   turn(right,-30*stride,3,-11)
   turn(arm,-34*stride-78*action,5,-15)
   const prop=plan?1:role==='walk'?pack||swap?hold:1:k==='police'?Number(!!hold!==!!(role==='staff')):hold
   fade(goods,prop)
   if(prop){
     const bounce=!plan&&k==='sport'?Math.abs(Math.cos(time*5.6))*12:0
     const float=!plan&&k==='pool'
     const dy=k==='library'||k==='museum'||k==='heritage'?9:k==='sport'?5:0
     move(goods,float?1:11,float?-10:-9-bounce-action*dy+.6*stride)
   }
 }
}
function driver(el){
 const id=Number(el.dataset.van),halo=part(el,'halo'),cargo=part(el,'aboard'),tyres=part(el,'tyres')
 const hose=$(`[data-hose="${id}"]`,el.parentElement)
 return (time,v)=>{
   if(el.dataset.activity!==v.phase)el.dataset.activity=v.phase
   move(el,...v.pos,` rotate(${round(v.angle)}) scale(1.07)`)
   move(tyres,Math.sin(v.distance*.5)*2,0)
   fade(halo,.48+.25*Math.sin(time*2.1))
   fade(cargo,v.onboard?1:0)
   if(hose){
     fade(hose,v.lean)
     if(v.lean>0)move(hose,...v.staff,` scale(${services[id].stop[0]<v.pos[0]?1:-1} ${.88+.1*Math.sin(time*6)})`)
   }
 }
}
function boat(el){
 const riders=[0,1,2].map(n=>part(el,'f'+n))
 const wake=part(el,'wake')
 return (time)=>{
   const r=ferryPose(time)
   if(el.dataset.activity!==r.phase)el.dataset.activity=r.phase
   move(el,r.x,r.y+Math.sin(time*2.4)*1.7)
   riders.forEach((q,i)=>fade(q,r.passengers[i]))
   fade(wake,r.phase==='out'||r.phase==='back'?1:0)
   wake.setAttribute('transform',r.phase==='back'?'scale(-1 1)':'')
 }
}
function ensemble(scene){
 const all=new Map()
 for(const el of $$('[data-person],[data-van],[data-vessel]',scene)){
   const id=Number(el.dataset.van??el.dataset.person??el.dataset.vessel)
   if(!all.has(id))all.set(id,[])
   all.get(id).push(el.dataset.van?driver(el):el.dataset.person?walking(el):boat(el))
 }
 return all
}
function paint(all,dt){
 for(const [id,actors]of all){
   const extra=boosts.get(id)||0
   if(extra>0&&dt)boosts.set(id,Math.max(0,extra-dt))
   const seconds=age(id)+dt*(extra>0?1.65:1)
   if(dt)localTimes.set(id,seconds)
   const travel=services[id]?carPose(id,seconds):null
   for(const fn of actors)fn(seconds,travel)
 }
}
function modelStreet(el){
 const people=part(el,'street'),cars=$$('[data-small-car]',el)
 const phase=Number(el.dataset.community)%6
 const birth=el.dataset.highlight?overviewSeconds:0
 return time=>{
   const walk=Math.sin(time*.62+phase)*13
   move(people,walk+6,Math.cos(time*6)*.75)
   const age=time-birth,span=5.25,u=(age%span)/span,left=u<.5
   cars.forEach((car,j)=>{
     const visible=j===Math.floor(age/span)%cars.length
     car.setAttribute('visibility',visible?'visible':'hidden')
     if(visible){
       const x=16*Math.cos(u*2*Math.PI)+12
       move(car,x,2,` scale(${left?-.47:.47} .47)`)
       fade(car,cars.length===1?1:Math.min(1,(1-u)*10))
     }
   })
 }
}
let overviewSeconds=0
export function mountLife(){
 const city=$('.ct-city'),scene=$('.ct-board'),button=$('[data-act="ambient"]')
 if(!city||!scene||!button)return
 const svg=$('.ct-art',scene)
 const small=$$('.ct-traffic',scene).length>0
 const all=ensemble(scene)
 const blocks=$$('[data-community]',scene).map(modelStreet)
 const hasActors=!!(all.size||blocks.length)
 const advance=dt=>{
   paint(all,dt)
   if(blocks.length){
     overviewSeconds+=dt
     for(const draw of blocks)draw(overviewSeconds)
   }
 }
 if(reduced()&&!hasActors){button.remove();return}
 let frame=0,prev=0,onscreen=true,running=false
 const render=now=>{
   if(!running||!scene.isConnected)return
   if(now-prev>=(blocks.length?75:40)){
     advance(Math.max(0,Math.min(.125,(now-prev)/1000)))
     prev=now
   }
   frame=requestAnimationFrame(render)
 }
 const sync=()=>{
   if(!scene.isConnected)return
   const freeze=paused||reduced()||document.hidden||!onscreen||!!$('dialog[open],dd365-desk[open]')
   // A paused street may still receive a building. Never freeze construction
   // at the first flattened frame or restart it on the next press of Play.
   if(freeze){
     for(const block of $$('.ct-rise',scene))block.classList.remove('ct-rise')
   }
   city.closest('.ct-frame').classList.toggle('ct-suspended',freeze)
   if(svg&&small){
     if(freeze)svg.pauseAnimations?.()
     else svg.unpauseAnimations?.()
   }
   cancelAnimationFrame(frame)
   running=!freeze&&hasActors
   if(running){prev=performance.now();frame=requestAnimationFrame(render)}
 }
 advance(0)
 controller=()=>{
   if(reduced()){advance(1.45);return}
   paused=!paused
   button.setAttribute('aria-pressed',String(paused))
   button.setAttribute('aria-label',motionTitle())
   button.title=motionTitle()
   button.innerHTML=icon(motionIcon(),19)
   sync()
 }
 const io=new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;sync()})
 io.observe(scene)
 const watch=new MutationObserver(sync)
 watch.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
 listen(document,'visibilitychange',sync)
 sync()
 cleanup(()=>{running=false;cancelAnimationFrame(frame);io.disconnect();watch.disconnect();controller=null})
}
