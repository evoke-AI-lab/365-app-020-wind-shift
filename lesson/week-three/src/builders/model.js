// Geometry stays in the bundled atlas. Work files contain only choices and progress.
import rows from '../../data/places.json' with {type:'json'}
import sheets from '../../data/maps.json' with {type:'json'}

export const areas=rows
export const maps=sheets.areas
export const overview=sheets.hk
export const topics=['play','atlas','collection']
export const areasByRegion=[
  [1,4,7,11], [0,5,8,12,15], [2,6,9,10,13,14,16,17], [3],
]
export const region=d=>areasByRegion.findIndex(group=>group.includes(d))
export const types=[...new Set(areas.flatMap(r=>r.places.slice(1).map(p=>p.kind)))]
export const total=areas.length*3
export const home=17, police=14
export const format='HK-Map-Builders/3'
const urban='HK-Map-Builders/2'
const legacy='HK-Map-Builders/1'
const orders=[[1,2,3],[2,3,1],[3,1,2],[2,1,3],[3,2,1],[1,3,2]]
const order=j=>!j.round&&j.policeFirst?orders[2]:orders[j.round%6]
const seed=(_,d)=>({round:0,step:0,stage:'pick',hint:false,trace:0,policeFirst:d===police})
// The sandbox never jumps ahead in a classroom exercise. The two activities
// contribute to a single collection, without reordering a single historic job.
export const vehicles=['balloon','biplane','airship']
export const maxStops=6
export const idOf=(d,i)=>d*3+i-1
export const siteOf=id=>[Math.floor(id/3),id%3+1]
export const siteKind=id=>{const[d,i]=siteOf(id);return areas[d].places[i].kind}
export const allSites=Array.from({length:total},(_,n)=>n)
export const blankCity=(d=0)=>({area:d,lesson:false,extra:[],route:[],craft:vehicles[0],night:false,
  scene:Array(total).fill(0),baskets:0,riders:0})
export const initial=()=>({kind:format,mode:'play',district:home,jobs:areas.map(seed),city:blankCity()})
// The optional showcase is a fixed, editable city. Links cannot inject
// project data or complete any classroom exercise.
export function showcase(){
  const s=initial()
  s.mode='atlas'
  s.city.area=12
  s.city.extra=[0,1,2,3,4,5,6,36,44,51,52,53]
  s.city.route=[0,1,4,36]
  return s
}
export function livingCity(){
  const s=initial()
  s.city.area=home
  s.city.extra=[42,43,44,51,52,53]
  return s
}
export const active=s=>s.jobs[s.district]
export const siteOrder=j=>[...order(j)]
export const siteIndex=j=>order(j)[j.step]
export const builtNow=j=>order(j).slice(0,j.step+Number(j.stage==='built'||j.stage==='quiz'))
export const earned=j=>j.round?[1,2,3]:builtNow(j)
export const complete=j=>j.step===2&&(j.stage==='built'||j.stage==='quiz')
export const inTown=(s,d,i)=>earned(s.jobs[d]).includes(i)||s.city.extra.includes(idOf(d,i))
export const skyline=(s,d)=>{
  const list=earned(s.jobs[d])
  for(const id of s.city.extra){
    const [a,b]=siteOf(id)
    if(a===d&&!list.includes(b))list.push(b)
  }
  return list
}
export const founded=s=>allSites.filter(id=>inTown(s,...siteOf(id)))
export const placed=s=>founded(s).length
export const finished=s=>s.jobs.filter((_,d)=>skyline(s,d).length===3).length
export const studied=s=>s.jobs.filter(j=>earned(j).length===3).length
export const position=s=>s.city.lesson?s.district:s.city.area
export function construct(s,id) {
  if(!integer(id,total-1)||inTown(s,...siteOf(id)))return false
  s.city.extra.push(id)
  return true
}
const sceneLimit=k=>['pier','rail','fire','police','pool','mail'].includes(k)?2:3
export function operate(s,id,hit=false) {
  if(!integer(id,total-1)||!inTown(s,...siteOf(id)))return false
  const k=siteKind(id)
  const slots=sceneLimit(k)
  s.city.scene[id]=s.city.scene[id]%slots+1
  if(k==='sport'&&hit)s.city.baskets=Math.min(999,s.city.baskets+1)
  return true
}
export function routeStop(s,id){
  if(!integer(id,total-1)||!inTown(s,...siteOf(id)))return false
  const list=s.city.route,index=list.indexOf(id)
  if(index>=0)list.splice(index,1)
  else if(list.length<maxStops)list.push(id)
  else return false
  return true
}
export function reorder(s,from,to){
  const trail=s.city.route
  if(!integer(from,trail.length-1)||!integer(to,trail.length-1)||from===to)return false
  const [id]=trail.splice(from,1);trail.splice(to,0,id)
  return true
}
export function plan(s){
  const sites=founded(s),first=sites.find(id=>siteOf(id)[0]===s.city.area)??sites[0]
  if(first===undefined)return false
  // Alternate long and short hops, prioritising fresh districts.
  const sorted=[first],seen=new Set([siteOf(first)[0]])
  const location=id=>areas[siteOf(id)[0]].places[siteOf(id)[1]]
  while(sorted.length<Math.min(maxStops,sites.length)){
    const last=location(sorted.at(-1))
    const rank=id=>{
      const p=location(id)
      return (seen.has(siteOf(id)[0])?0:120000)+(sorted.length%2?1:-1)*Math.hypot(p.x-last.x,p.y-last.y)
    }
    const id=sites.filter(n=>!sorted.includes(n)).sort((a,b)=>rank(b)-rank(a))[0]
    sorted.push(id);seen.add(siteOf(id)[0])
  }
  s.city.route=sorted
  return true
}
export const destination=s=>areas[s.district].places[siteIndex(active(s))]

// A teaching grid on each neighbourhood sheet, unrelated to official survey IDs.
// X increases eastward. Screen y increases DOWN, so count northings from y = 560.
// A point exactly on an internal line is in the square to its east or north.
export const two=n=>String(n).padStart(2,'0')
export const eastings=Array.from({length:6},(_,i)=>two(i))
export const northings=Array.from({length:4},(_,i)=>two(3+i))
export const grid=([x,y])=>two(Math.floor(x/140))+two(3+Math.floor((560-y)/140))
export const corner=ref=>[Number(ref.slice(0,2))*140,(7-Number(ref.slice(2)))*140]
export const cells=[...northings].reverse().flatMap(n=>eastings.map(e=>e+n))
export const address=(d,i)=>grid(maps[d].xy[i])
export const parts=ref=>[ref.slice(0,2),ref.slice(2)]
export const reverse=ref=>parts(ref).reverse().join('')
export const directions=['north','ne','east','se','south','sw','west','nw']
export function bearing(from,to){
  return (Math.atan2(to.x-from.x,to.y-from.y)*180/Math.PI+360)%360
}
export function direction(d,i){
  const places=areas[d].places
  return directions[Math.round(bearing(places[0],places[i])/45)%8]
}
export function clearDirection(d,i){
  const P=areas[d].places
  const arc=bearing(P[0],P[i])
  const center=45*Math.round(arc/45)
  const distance=k=>Math.abs((bearing(P[0],P[k])-center+540)%360-180)
  return distance(i)<=18.5&&[1,2,3].every(k=>k===i||distance(k)>=26.5)
}
export const street=(d,i)=>maps[d].streets[i-1]
export function clue(d,j){
  const i=siteIndex(j)
  if(j.stage==='quiz')return 'read'
  if(!j.round){
    if(d===home&&i===1)return 'grid'
    if(d===police&&i===3)return 'read'
    if(d===0&&j.step<2)return 'direction'
    if(d===1&&i===2)return 'road'
    if(d===1&&i===3)return 'grid'
  }
  // No last turn should be a forced tap on the only surviving plot.
  if(j.step===2)return (d+j.round)%2===0?'grid':'read'
  let next=['direction','road','grid','read'][(d+j.step+j.round)%4]
  if(next==='road'&&!street(d,i)?.unique)next='direction'
  if(next==='direction'&&!clearDirection(d,i))next=street(d,i)?.unique?'road':'grid'
  return next
}
export const gridded=(d,j)=>['read','grid'].includes(clue(d,j))
export function choices(d,j){
  const places=areas[d].places
  let keys=places.slice(1).map(p=>p.kind)
  const i=siteIndex(j)
  const target=places[i].kind
  if(j.round){
    const others=types.filter(t=>t!==target)
    const first=(d*7+i+j.round)%others.length
    keys=[target,others[first],others[(first+5)%others.length]]
  }else if(d===home&&i===1)return ['mail','medical','police']
  else if(d===police&&i===3)return ['police','fire','medical']
  return orders[(d+j.round+2)%6].map(p=>keys[p-1])
}
const integer=(n,hi)=>Number.isInteger(n)&&n>=0&&n<=hi
const fields=(v,names)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length===names.length&&names.every(k=>Object.hasOwn(v,k))
const oldFields=['round','step','stage','hint']
function validJob(j,d,old){
  if(!fields(j,old?oldFields:[...oldFields,'trace','policeFirst'])||!integer(j.round,6)||
     !integer(j.step,2)||typeof j.hint!=='boolean')return false
  if(old)return ['pick','place','built'].includes(j.stage)&&(!j.hint||j.stage==='place')
  if(typeof j.policeFirst!=='boolean'||j.policeFirst&&d!==police||!integer(j.trace,2))return false
  if(j.stage==='quiz')return j.trace<=1
  if(j.stage==='place')return j.trace===0||gridded(d,j)
  return ['pick','built'].includes(j.stage)&&j.trace===0&&!j.hint
}
function validList(list,limit){
  return Array.isArray(list)&&list.length<=limit&&new Set(list).size===list.length&&
    Array.from(list).every(id=>integer(id,total-1))
}
function validCity(v) {
  const c=v.city
  if(!fields(c,Object.keys(blankCity()))||!integer(c.area,areas.length-1)||typeof c.lesson!=='boolean'||
     typeof c.night!=='boolean'||!vehicles.includes(c.craft)||!integer(c.baskets,999)||
     !validList(c.extra,total)||!validList(c.route,maxStops)||!Array.isArray(c.scene)||c.scene.length!==total)return false
  if(!integer(c.riders,9999)||c.riders>0&&!inTown(v,0,2))return false
  if(!c.route.every(id=>inTown(v,...siteOf(id)))||!Array.from(c.scene).every((n,id)=>
    integer(n,sceneLimit(siteKind(id)))&&(!n||inTown(v,...siteOf(id)))))return false
  return !c.baskets||c.scene.some((n,id)=>n&&siteKind(id)==='sport')
}
export function clean(v){
  const base=['kind','mode','district','jobs']
  if(!fields(v,v?.kind===format?[...base,'city']:base)||![format,urban,legacy].includes(v.kind)||!topics.includes(v.mode)||
    !integer(v.district,areas.length-1)||!Array.isArray(v.jobs)||v.jobs.length!==areas.length)return null
  const old=v.kind===legacy
  if(!Array.from(v.jobs).every((j,d)=>validJob(j,d,old)))return null
  // Preserve the market-first order from v1 and every recorded line in v2.
  // An unfinished exercise resumes explicitly. The overview opens in free play.
  if(v.kind!==format){
    const jobs=old?v.jobs.map(j=>({...j,trace:0,policeFirst:false})):structuredClone(v.jobs)
    const city=blankCity(v.district)
    city.lesson=v.mode==='play'&&['quiz','place'].includes(jobs[v.district].stage)
    return {...v,kind:format,jobs,city}
  }
  return validCity(v)?structuredClone(v):null
}
export function match(s,key){
  const j=active(s)
  if(j.stage!=='pick'||!choices(s.district,j).includes(key)||key!==destination(s).kind)return false
  j.stage='place'
  return true
}
function finish(j){
  j.stage='built';j.hint=false;j.trace=0
  return true
}
export function build(s,i){
  const j=active(s)
  if(j.stage!=='place'||gridded(s.district,j)||i!==siteIndex(j))return false
  return finish(j)
}
export function chooseCell(s,ref){
  const j=active(s),d=s.district
  if(j.stage!=='place'||!gridded(d,j)||ref!==address(d,siteIndex(j)))return false
  if(clue(d,j)==='read'&&j.trace!==2)return false
  return finish(j)
}
export function readLine(s,axis,value){
  const j=active(s),d=s.district
  if(!['place','quiz'].includes(j.stage)||!gridded(d,j)||j.trace>1)return 'inactive'
  const [e,n]=parts(address(d,siteIndex(j)))
  if(!j.trace){
    if(axis==='n')return 'orderTry'
    if(axis!=='e'||value!==e)return 'eastTry'
    j.trace=1
    return 'eastOK'
  }
  if(axis==='e')return 'needNorth'
  if(axis!=='n'||value!==n)return 'northTry'
  if(j.stage==='quiz'){finish(j);return 'readOK'}
  j.trace=2
  return 'pairOK'
}
export function quiz(s){
  const j=active(s)
  if(j.stage==='quiz')return finish(j)
  if(j.stage!=='built')return false
  j.stage='quiz';return true
}
export function hint(s){
  const j=active(s)
  if(j.stage==='place'||j.stage==='quiz')j.hint=!j.hint
}
export function visit(s,d){
  if(!integer(d,areas.length-1))return false
  s.district=d;s.mode='play'
  return true
}
export function link(s){
  const j=active(s),a=s.jobs[home],b=s.jobs[police]
  if(j.stage!=='built'||j.round||j.step||!b.policeFirst)return -1
  if(s.district===home&&!b.round&&!b.step&&b.stage==='pick')return police
  if(s.district===police&&!a.round&&a.step===1&&a.stage==='pick')return home
  return -1
}
export function advance(s){
  const j=active(s)
  if(j.stage!=='built')return false
  if(!complete(j)){
    const next=link(s)
    j.step++;j.stage='pick'
    return next<0||visit(s,next)
  }
  if(studied(s)===areas.length){s.mode='atlas';return true}
  for(let n=1;n<areas.length;n++){
    const d=(n+s.district)%areas.length
    if(!complete(s.jobs[d]))return visit(s,d)
  }
  s.mode='atlas'
  return true
}
export function replay(s,d=s.district){
  if(!integer(d,areas.length-1)||!complete(s.jobs[d]))return false
  s.jobs[d]={...seed(null,d),round:(s.jobs[d].round%6)+1}
  return visit(s,d)
}
