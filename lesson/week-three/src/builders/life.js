// The mechanics live on the map. All effects are decorative vectors. There is
// no wall clock in the work file, so a saved game reopens in a stable pose.
import {siteOf,siteKind,maps} from './model.js'
import {g,many,path,pen,rect,dot,ellipse,glow,star,vehicle,pennants,sparkBurst,ink} from './city-art.js'
const gold='#ffca46',cream='#fffad6',red='#ed523a',cyan='#54d4e8',green='#20af83'
const group=(cls,body,attrs='')=>`<g class="${cls}" ${attrs}>${body}</g>`
const palette=[red,gold,'#55dab0','#c792ee']
const heart=(x,y,k,c)=>g(x,y,k,path('M0 15Q-21-1-13-9Q-5-16 0-7Q8-17 14-8Q20 0 0 15Z',c,'#823343',2))
const lanterns=(n)=>many(5,i=>g((i-2)*29,-72+Math.abs(i-2)*-4,1,group('ct-lamp',
 pen('M0 7v12',gold,2.8)+ellipse(0,0,9,12,palette[(i+n)%4],ink,2)+ellipse(0,0,4.3,11,'none',cream,1.4)+
 rect(-5,-13,10,4,1,ink)+rect(-5,9,10,4,1,ink),`style="animation-delay:-${i*.31}s"`)))
const spotlight=(tone,n)=>many(3,i=>g((i-1)*34,-8,1,group('ct-beam',path('M-4 0 -19-110 19-110 4 0Z',tone[(n+i)%tone.length],'none',0,'opacity=".47"')+dot(0,0,6,gold,ink),`style="animation-delay:-${i*.53}s"`)))
const roundel=(n,k='light')=>many(5,j=>{
 const x=-45+j*22,y=-8-Math.abs(2-j)*3
 return g(x,y,1,group('ct-dance',k==='fans'?dot(0,-7,6,'#f8bb78',ink)+rect(-5,-2,11,11,3,palette[(n+j)%4],ink)+pen('M-5 2l-7-10M5 2l7-10',ink,2.5):star(0,0,.75,palette[(n+j)%4]),`style="animation-delay:-${j*.19}s"`))
})
export const isPitch=id=>siteKind(id)==='sport'&&[10,11,13].includes(siteOf(id)[0])
export const verb=(id,n)=>{
 const [d]=siteOf(id),k=siteKind(id)
 if(k==='sport')return isPitch(id)?'kick':'shoot'
 if(k==='museum'&&!d)return 'launch'
 if(k==='museum'&&d===6)return 'trainRide'
 if(k==='pier'&&n===1)return 'sailBack'
 if(k==='rail'&&n===1)return 'railBack'
 return 'play'+k
}
export function groundLife(id,n,night,width=160){
 const k=siteKind(id)
 if(!n)return ''
 const colour=palette[n%4]
 let marks=''
 if(k==='hotel'||k==='mall'||k==='medical'||k==='theatre'){
   marks=many(3,j=>many(6,i=>rect(-45+i*16,-54+j*10,6,6,1,k==='hotel'?palette[(i+j+n)%3]:night?'#ffe983':colour,'none',0,`class="ct-window" style="animation-delay:-${(i+j)*.32}s"`)))
 }else if(k==='heritage'||k==='community'||k==='temple'||k==='market')marks=g(0,-15,.81,lanterns(n))
 else if(k==='sport'||k==='library'||k==='arts')marks=g(0,-82,.8,pennants(0,0,1))
 else if(k==='rail')marks=g(n===1?46:-43,2,.72,vehicle(k,n))
 else if(k==='pool')marks=pen('M-46-20q12-7 24 0t24 0t24 0t24 0M-32-10q12-7 24 0t24 0t24 0',cyan,4)
 else if(k==='museum')marks=glow(-34,-77,1.6)+glow(22,-86,1.3)+glow(49,-62,.9)
 return g(0,0,width/160,marks)
}
function rocket(n){
 return group('ct-launch',path('M-7 30Q-8 42 0 62Q11 41 7 30Z',gold,'#ed543d',3)+
  path('M-9-8L-19 26-7 20H7L19 26 9-8Z',red,ink,2.7)+
  path('M0-38Q-17-22-8 24H8Q17-22 0-38Z',cream,ink,2.9)+
  path('M-10-16Q-8-27 0-38Q9-24 10-16Z',red,ink,2)+dot(0,-4,6,cyan,ink,2)+rect(-9,21,18,6,1,ink)+
  many(3+n,i=>glow((i%2?1:-1)*(16+i*6),10+i*9,1.3)))
}
function basketball(hit,pitch,live){
 const target=pitch?rect(30,-59,72,50,3,'#ffffff80',ink,2)+many(6,j=>pen(`M${35+12*j}-57v45`,cream,2))+pen('M31-43h69M31-25h69',cream,2):
  rect(61,-84,6,82,2,ink)+rect(34,-101,55,36,4,cream,ink,3)+rect(49,-91,25,19,1,'none',red)+
  path('M38-69H66L62-46H43Z','#fffef299',ink,1.5)+pen('M41-66L60-46M51-67L62-54M63-66L44-46M52-66L41-52','#ffffff',1.7)+ellipse(51,-68,16,4,'none',red,4)
 const ball=pitch?dot(0,0,12,cream,ink,2.5)+path('M0-6 6-2 4 5-4 5-6-2Z',ink)+pen('M0-6v-6M6-2l6-2M-6-2l-6-2M4 5l5 5M-4 5l-5 5'):
   dot(0,0,12,'#fd9839',ink,2.3)+pen('M-12 0h24M0-12v24M-9-8q10 9 0 16M9-8Q0 0 9 8',ink,1.6)
 return target+group(!live?'ct-ready-ball':hit?'ct-basket':'ct-miss-ball',ball)+
   (hit&&live?sparkBurst(51,pitch?-37:-73,1.3)+roundel(1,'fans'):'')
}
function running(k,n){
 const track=k==='rail'?pen('M-97 11H97M-97 16H97','#515665',2.8)+many(14,i=>pen('M'+(-89+i*14)+' 9v10',ink,1.6)):''
 return track+group(n===2?'ct-left-run':'ct-runner',g(0,5,1,`<g transform="scale(${n===2?-1:1} 1)">${vehicle(k,n)}${k==='rail'?g(-65,0,1,vehicle('rail')):''}</g>`))
}
function throughBooks(n){
 return group('ct-book',path('M0-35Q-24-48-57-34V15Q-24 1 0 16Z',cream,ink,3)+path('M0-35Q24-48 57-34V15Q24 1 0 16Z',cream,ink,3)+
   pen('M-44-16h27m-27 8h17m40-8h26m-26 8h24','#689783',3)+star(20,-29,.95,palette[n]))
}
const gallery=(n)=>many(6,j=>g((j-2.5)*23,-52,1,group('ct-bubble',
 dot(0,0,10+(j+n)%4,palette[(j+n)%4],ink,2)+glow(-2,-3,.4),`style="animation-delay:-${j*.16}s"`)))
const showEvent=(k,n,d,hit,live,id)=>{
 switch(k){
 case 'museum':
  if(d===0)return g(0,-71,1,rocket(n))+sparkBurst(0,-43,1.5)
  return d===6?running('rail',n):throughBooks(n)+glow(34,-90,2)
 case 'sport':return basketball(hit,isPitch(id),live)
 case 'rail':return running(k,n)
 case 'medical':return many(4,j=>g(-50+j*29,-75,1,group('ct-bubble',heart(0,0,1.04,j%2?red:'#f28199'),`style="animation-delay:-${j*.34}s"`)))
 case 'library':return throughBooks(n)+roundel(n)
 case 'pool':return g(0,-23,1,group('ct-splash',many(8,j=>g(-58+j*16,0,1,group('ct-bubble',dot(0,0,7,cyan,'#fffcea',2.5),`style="animation-delay:-${j*.23}s"`)))+
   ellipse(0,0,28,11,'none','#ec5c32',10)+ellipse(0,0,28,11,'none',cream,10,'stroke-dasharray="21 21"')))
 case 'theatre':return spotlight(palette,n)+roundel(n,'fans')+g(0,-87,1,pennants(0,0,1))
 case 'arts':return gallery(n)+g(0,-100,1,pennants(0,0,1))
 case 'community':return lanterns(n)+roundel(n,'fans')
 case 'temple':return lanterns(n)+many(4,i=>glow(-52+i*32,-34,1))
 case 'heritage':return lanterns(n)+g(0,-96,1,pennants(0,0,1))
 case 'hotel':return spotlight([gold,cream,cyan],n)+g(0,-104,1,roundel(n))
 case 'market':return many(4,j=>g(-45+j*31,-20,1,group('ct-dance',
  dot(0,0,13,j%2?'#eb6b3c':gold,ink,2.5)+path('M0-12Q-10-27-14-20Q-11-11 0-12Z',green,ink),`style="animation-delay:-${j*.21}s"`)))
 case 'mall':return many(3,j=>g(-34+j*34,-40,1,group('ct-bubble',rect(-13,-8,26,26,3,palette[j],ink,2)+
  pen('M-7-8q0-14 7-14t7 14',ink,2.6)+star(0,4,.57,cream),`style="animation-delay:-${j*.26}s"`)))
 default:return ''
 }
}
export function attraction(id,n,hit=false,live=true,local=true){
 const [d,i]=siteOf(id),k=siteKind(id)
 if(!n&&k!=='sport')return ''
 const [x,y]=maps[d].xy[i]
 const yOffset=local?Math.max(0,140-y):0
 return g(local?Math.max(96,Math.min(x,744)):0,local?y+yOffset:0,1,showEvent(k,n,d,hit,live,id))
}
