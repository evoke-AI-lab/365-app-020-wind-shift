// Semantic zoom. The view can group neighbours to keep taps comfortable;
// no geographic point or journey endpoint is nudged to make room for a label.
import {maps,areas,idOf,siteOf,skyline} from './model.js'
export const locationOf=id=>{
 const [d,i]=siteOf(id),p=areas[d].places[i]
 return [(p.x-2450)/64,(45700-p.y)/64]
}
const island=[4,1,7,11],kowloon=[0,5,8,12,15]
const shape=(ids,x,y,w)=>({ids,x,y,w})
const point=(d,w)=>shape([d],...maps[d].overview,w)
const harbour=shape([...kowloon,...island],548,467,221)
const western=shape([17,16],217,202,158)
const expansion=shape([2,9,13],433,291,159)
const east=shape([14],703,272,128)
const bay=shape([10,6],474,102,146)
const lantau=shape([3],151,462,147)
const k=shape(kowloon,547,420,145),h=shape(island,550,526,146),mills=shape([9,13],435,327,116)
const broad=[point(10,102),point(17,127),point(6,113),point(16,126),point(14,121),point(2,102),mills,k,point(3,145),h]
const small=[western,bay,expansion,east,lantau,harbour]
export const fullBox=[-100,-25,1160,750]
export function camera(d,level,narrow){
 const home=narrow?small:broad
 const wide=narrow?[-20,-25,1000,750]:fullBox
 if(!level)return {zones:home,box:wide,level:0}
 const area=home.find(z=>z.ids.includes(d))
 const group=area===harbour&&level>1?(kowloon.includes(d)?k:h):
   area===expansion&&level>1&&d!==2?mills:area
 const [x,y,w]=group===k?[544,406,164]:group===h?[563,495,228]:
  group===harbour?[552,441,300]:group===mills?[440,325,102]:
  group===expansion?[485,311,270]:group===western?[225,216,281]:group===bay?[476,129,246]:
  [...maps[d].overview,199]
 let zones
 if(group===harbour)zones=[k,h]
 else if(group===expansion)zones=[point(2,62),mills]
 else{
   zones=group.ids.map(a=>point(a,w*(group.ids.length===1?.49:group===k?.192:group===h?.194:.296)))
 }
 const height=w*wide[3]/wide[2]
 return {box:[x-w/2,y-height*.55,w,height],zones,level}
}
export const inFrame=([x,y,w,h],a,b)=>a>=x&&a<=x+w&&b>=y&&b<=y+h
export const coords=([x,y,w,h],[a,b])=>[(a-x)*100/w,(b-y)*100/h]
export const toStyle=(box,xy)=>{
 const [x,y]=coords(box,xy)
 return `left:${x.toFixed(3)}%;top:${y.toFixed(3)}%`
}
export const listOf=(s,z)=>z.ids.flatMap(d=>skyline(s,d).map(i=>idOf(d,i)))
export function separated(zones){
 // Maintain an open Victoria Harbour even when a small display combines its
 // two shores into a single touch target. Insets keep each district separate.
 return zones.flatMap(z=>z===harbour?[k,h]:z===expansion?[point(2,108),mills]:
   z===western?[point(17,121),point(16,116)]:z===bay?[point(10,90),point(6,104)]:
   z===east?[point(14,124)]:z===lantau?[point(3,140)]:[z])
}
export function groupLayout(z,ids){
 if(!ids.length)return []
 const rows=ids.length<=3?1:ids.length<=8?2:3
 const columns=Math.ceil(ids.length/rows)
 const size=Math.min(z.w*.69,z.w/columns*1.07,z.w*(z===h?.438:.575)/(.69+(rows-1)*.585))
 const spacing=size*.927
 return ids.map((id,index)=>{
   const line=Math.floor(index/columns)
   const offset=index-line*columns
   const ll=Math.min(columns,ids.length-line*columns)
   const stagger=ll===3&&offset===1?size*.13:ll===2&&offset===0?-size*.09:0
   return {id,site:siteOf(id),x:z.x+(offset-(ll-1)/2)*spacing,y:z.y-(rows-1-line)*size*.59+stagger,size}
 })
}
export function clusterTitle(z,d){
 if(z===k)return 'region1'
 if(z===h)return 'region0'
 if(z===harbour)return 'ctHarbour'
 if(z===western)return 'ctWest'
 if(z===expansion)return 'ctCentre'
 if(z===mills)return 'ctMills'
 if(z===bay)return 'ctNorth'
 return ''
}
