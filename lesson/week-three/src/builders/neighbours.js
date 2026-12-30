// A read-only timetable, in seconds. It never consumes a turn or edits a work file.
import {strolls} from './strolls.js'
import {siteKind,siteOf,maps} from './model.js'
import {roads,pathsToDoor} from './routes.js'
const clamp=n=>Math.max(0,Math.min(1,n))
const smooth=n=>{const p=clamp(n);return p*p*(3-2*p)}
const blend=(a,b,p)=>a+(b-a)*p
const between=(a,b,p)=>[blend(a[0],b[0],p),blend(a[1],b[1],p)]
export function lineOf(points){
 const ends=[0]
 for(let i=1;i<points.length;i++)ends.push(ends[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]))
 const length=ends.at(-1)
 const at=distance=>{
   if(distance<=0)return points[0]
   if(distance>=length)return points.at(-1)
   const i=ends.findIndex(n=>n>=distance)
   return between(points[i-1],points[i],(distance-ends[i-1])/(ends[i]-ends[i-1]))
 }
 return {points,at,length}
}
const entries=Object.keys(roads).map(Number)
export const footways=pathsToDoor.map(lineOf)
export const fairway=lineOf([[195,469],[282,475],[364,487],[491,490],[603,484],[704,478]])
export const services=Object.fromEntries(entries.map(id=>{
 const {apron,street,stop}=roads[id]
 const publicLane=lineOf(street),lane=lineOf([...apron,...street]),[d,i]=siteOf(id),kind=siteKind(id)
 const trip=lane.length/(kind==='police'?63:kind==='mail'?52:65)
 const wait=kind==='police'?4.6:kind==='medical'?3.3:3.7,home=2.55
 const door=maps[d].xy[i]
 // Patients get out on the pavement and walk around the vehicle to the door.
 // The Grantham driveway has a steeper approach than the other two hospitals.
 const [x,y]=door,[u,v]=apron[0]
 const arrival=kind==='medical'?lineOf(id===34?[[592,154],[562,145],[562,116],[570,105]]:
    [[u+1,v+26],[x-11,v+24],[x-12,y+3],[x-8,y-3]]):null
 return [id,{id,lane,kind,stop,door,arrival,publicLane,trip,wait,home,cycle:2*trip+wait+home}]
}))
// Soft braking and pull-away. The centre remains exactly on the drawn lane.
// Estimate a heading over roughly a wheelbase, so a junction never jitters.
function progress(t){
 const q=clamp(t),a=.095
 return (q<a?q*q/(2*a):q>1-a?1-a-(1-q)**2/(2*a):q-a/2)/(1-a)
}
export function carPose(id,time){
 const {kind,stop,arrival,lane,trip,wait,home,cycle}=services[id]
 const t=time%cycle
 const phase=t<trip?'out':t<trip+wait?'stop':t<2*trip+wait?'back':'home'
 const turning=phase==='stop'||phase==='home'
 const q=phase==='stop'?(t-trip)/wait:phase==='home'?(t-2*trip-wait)/home:0
 const distance=lane.length*progress(t<trip?t/trip:phase==='stop'?1:phase==='home'?0:(2*trip+wait-t)/trip)
 const pos=lane.at(distance),a=lane.at(distance-15),b=lane.at(distance+15)
 const turn=phase==='out'?0:phase==='back'?1:(phase==='home'?1:0)+smooth((q-.72)/.28)
 const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+turn*180
 const to=lane.points.at(-1),patient=kind==='medical',mail=kind==='mail',cop=kind==='police'
 let visitor=stop,alpha=0,staff=to,size=0,carry=false,lean=0
 if(phase==='out'){
   alpha=smooth(t/1.2)
   if(!patient&&!cop)alpha=0
   carry=cop
 }else if(phase==='stop'){
   // The door opens, a passenger boards or an officer/postman meets the visitor.
   const walk=smooth((q-.02)/.32)-smooth((q-.54)/.24)
   const hop=smooth((q-.15)/.54)
   const toward=between(to,stop,walk*.78)
   staff=[toward[0],toward[1]-3*walk]
   size=patient?0:smooth(walk*2.7)
   visitor=patient?between(stop,to,hop):stop
   alpha=patient?1-smooth((hop-.74)/.26):cop?1-smooth((q-.67)/.32):0
   carry=cop?q<.44:mail&&q<.5
   lean=smooth((q-.23)/.18)-smooth((q-.5)/.12)
 }else if(patient&&phase==='home'){
   const p=smooth((q-.04)/.69)
   // Stand just outside the coachwork, then walk under the entrance canopy.
   visitor=arrival.at(p*arrival.length)
   alpha=smooth(q/.16)*(1-smooth((q-.5)/.24))
 }
 return {phase,q,distance,angle,pos,turning,visitor,alpha,staff,size,carry,lean,
  onboard:patient&&(phase==='back'||phase==='stop'&&q>.67||phase==='home'&&q<.12)}
}
const harbourPeriod=24
export function ferryPose(time){
 const t=time%harbourPeriod
 const phase=t<5?'boarding':t<13?'out':t<16?'landing':'back'
 const position=progress(phase==='boarding'?0:phase==='out'?(t-5)/8:phase==='landing'?1:(24-t)/8)
 const [x,y]=fairway.at(fairway.length*position)
 return {phase,x,y,passengers:[0,1,2].map(n=>smooth((t-2.5-n*.86)/.32)*(1-smooth((t-13.15-n*.66)/.49)))}
}
// Citizens approach with a purpose, disappear indoors, emerge with books,
// groceries or equipment, and use them before the next visit.
export function walkPose(id,index,time){
 const path=footways[id],pier=id===1
 const length=path.length
 let stage,visible=1,progress,hold=0,action=0
 if(pier){
   const t=(time%harbourPeriod)-index*.86
   progress=smooth((t+.46)/3.34)
   stage='board'
   visible=smooth((t+.53)/.6)*(1-smooth((progress-.9)/.1))
   hold=1
 }else{
   const duration=9+(id%5)*.52
   const t=(time/duration+((id*11)%19)/19+index*.47)%1
   stage=t<.33?'enter':t<.44?'inside':t<.81?'leave':'use'
   progress=t<.33?1-smooth(t/.33):t<.44?0:t<.81?smooth((t-.44)/.37):1
   visible=smooth(Math.min(1,progress/.17))
   hold=t>.43?1:0
   action=t>.81?Math.sin((t-.81)/.19*Math.PI):0
 }
 const direction=(stage==='enter'?-1:1)*(path.points.at(-1)[0]>=path.points[0][0]?1:-1)
 const [x,y]=path.at(progress*length)
 // Two pedestrians pass on separate sides of the same little footway.
 const stagger=!pier&&index===1?Math.sin(progress*Math.PI)*(id===6?-10:10):0
 const walking=progress>.003&&progress<.997
 const stride=walking?Math.sin(progress*length/3.4):0
 return {x,y:y+stagger,visible,direction,stage,hold,action,stride}
}
// One neighbour walks between any two built facilities. A third adds a stop.
// The same doorway is used on entering and leaving. Dwell time is spent inside.
const links=Object.fromEntries(Object.entries(strolls).map(([pair,points])=>[pair,lineOf(points)]))
export function circuit(ids){
 let start=0
 const legs=ids.map((from,i)=>{
   const to=ids[(i+1)%ids.length],key=[from,to].sort((a,b)=>a-b).join('-')
   const lane=links[key],walk=lane.length/36,stay=1.35,duration=walk+stay
   const leg={from,to,lane,walk,duration,start,key}
   start+=duration
   return leg
 })
 return {legs,duration:start}
}
export function strollPose(plan,time){
 const t=time%plan.duration
 const leg=plan.legs.find(q=>t<q.start+q.duration)??plan.legs.at(-1)
 const {from,to,lane,walk,start,key}=leg
 const p=clamp((t-start)/walk),distance=p*lane.length
 const sign=from<to?1:-1
 const u=sign>0?distance:lane.length-distance
 const [x,y]=lane.at(u)
 const facing=(lane.at(u+9)[0]-lane.at(u-9)[0])*sign>=0?1:-1
 const visible=smooth(Math.min(distance,lane.length-distance)/18)
 return {x,y,direction:facing,from,to,key,visible,stage:p<1?'walk':'inside',hold:1,stride:Math.sin(distance/3.55),action:0}
}
