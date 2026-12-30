// The plane follows imaginary arcs, not public transport connections. A short
// intra-neighbourhood hop uses the real local projection at a larger scale.
import {siteOf,maps} from './model.js'
import {locationOf} from './districts.js'
const length=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export function arc(a,b,rise=85){
 const [x,y]=a,[u,v]=b,dist=length(a,b)
 if(!dist){
   const dy=y<286?rise*1.36:-rise*1.36
   return `M${x} ${y}c${rise} ${dy} -${rise} ${dy} 0 0`
 }
 const mid=(x+u)/2,offset=(y+v)/2-(Math.min(y,v)<rise*.67?-1:1)*Math.min(rise,Math.max(dist*.33,rise*.58))
 return `M${x} ${y}Q${mid} ${offset} ${u} ${v}`
}
export function hop(route,n){
 if(!route.length||n<0||n>=route.length)return null
 const from=route[n],to=route[(n+1)%route.length]
 const [d,i]=siteOf(from),[z,j]=siteOf(to)
 const local=d===z
 const a=local?maps[d].xy[i]:locationOf(from)
 const b=local?maps[d].xy[j]:locationOf(to)
 const short=!local&&length(a,b)<188
 const wide=short?Math.max(144,length(a,b)*1.9):1160
 const box=local?[0,0,840,560]:short?[(a[0]+b[0]-wide)/2,(a[1]+b[1]-wide*.65)/2,wide,wide*.65]:[-100,-25,1160,750]
 const curve=arc(a,b,local?167:short?wide*.26:117)
 return {from,to,a,b,curve,local,d,short,box}
}
export function paths(route,local=-1){
 if(route.length<2)return ''
 const at=id=>local<0?locationOf(id):maps[local].xy[siteOf(id)[1]]
 return route.map((id,i)=>{
   const next=route[(i+1)%route.length]
   if(route.length===2&&i===1)return ''
   if(local>=0&&[id,next].some(n=>siteOf(n)[0]!==local))return ''
   const a=at(id),b=at(next)
   return arc(a,b,local>=0?167:80)
 }).join('')
}
export const travelTime=(type,near)=>({biplane:3450,airship:4900,balloon:5850}[type]||4000)*(near?.91:1)
export const stopCount=route=>route.length<=2?1:route.length
export const advanceFlight=(trip,route)=>{
 if(trip.leg+1>=stopCount(route))return {leg:trip.leg,fraction:1,paused:true,done:true}
 return {leg:trip.leg+1,fraction:0,paused:trip.paused,done:false}
}
// The shadow follows the real coordinate. Keep the body of all three
// vehicles visible even when a one-stop loop approaches an edge.
export function cabinOffset([x,y,w,h],at){
 const k=w/960*1.68
 const lift=Math.max(-38,(y-at.y)/k+38)
 const shift=Math.max((x-at.x)/k+49,Math.min((x+w-at.x)/k-49,0))
 return [shift,Math.min((y+h-at.y)/k-34,lift)]
}
