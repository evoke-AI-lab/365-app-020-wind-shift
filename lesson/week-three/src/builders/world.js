import {esc,en,icon,reduced} from '../shared/ui.js'
import {maps,areas,idOf,siteOf,siteKind,skyline,inTown} from './model.js'
import {t,h,classOf,shortDistrict,name,area} from './labels.js'
import {keyArt,colour} from './symbols.js'
import {tree} from './landmarks.js'
import {g,path,pen,rect,ink,ellipse,dot,many,house,glow,miniLandmark,craft,sparkBurst,art} from './city-art.js'
import {harbourScene,regionNames,streetScene,weatherArt} from './scenery.js'
import {dailyStreet,districtLife} from './residents.js'
import {groundLife,attraction} from './life.js'
import {locationOf,camera,separated,listOf,groupLayout,clusterTitle,toStyle,inFrame} from './districts.js'
import {paths,hop} from './voyage.js'
const seaInk='#115468'
const white='#fffbea'
const button=(act,title,style,cls,body,attrs='')=>`<button type="button" data-act="${act}" class="ct-touch ${cls}" aria-label="${esc(title)}" title="${esc(title)}" style="${style}" ${attrs}>${body}</button>`
const boardSvg=(box,content,cls='ct-art')=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${box.join(' ')}" stroke-linejoin="round" stroke-linecap="round" class="${cls}" aria-hidden="true">${content}</svg>`
const localBox=[0,0,840,560]
const pad=(x,y,r,night,on=false)=>g(x,y,r,ellipse(0,0,55,14,'#172d4638')+
 path('M-58-4L-31-20L43-17L57-7V2L38 13H-44L-58 4Z',on?'#bd702d':'#397652',ink,1.5)+
 path('M-58-4L-31-21L43-18L57-7L38 6H-44Z',on?'#ffd96d':night?'#558989':'#aad65b',ink,1.4)+
 path('M-44-5L-23-16L32-14L47-7L30 0H-32Z',night?'#ce9a62':'#ffe799'))
const pin=(x,y,scale,col='#fa5636')=>g(x,y,scale,ellipse(0,1,11,4,'#273a4c40')+
 path('M0 0C-5-8-15-14-15-23A15 15 0 1 1 15-23C15-14 5-8 0 0Z',col,'#fff',3.3)+dot(0,-23,5.4,white))
const groundDot=(x,y,k=1)=>g(x,y,k,dot(0,0,9,seaInk,white,3)+dot(0,0,3,white))
const routePath=(d,k=1)=>d?pen(d,ink,8*k,'opacity=".5"')+pen(d,'#ffb73c',5.5*k)+pen(d,white,4.2*k,`stroke-dasharray="${k*7} ${k*10}" class="ct-dashes"`):''
const bead=(x,y,n,k=1)=>g(x,y,k,dot(0,0,15,'#f75d36',white,3)+`<text y="6" font-size="18" font-weight="900" fill="white" text-anchor="middle" font-family="system-ui,sans-serif">${n+1}</text>`)
function worldGroup(s,z,active,v,id,poster){
 const list=listOf(s,z),night=s.city.night,k=z.w/122
 const placed=groupLayout(z,list)
 const isNew=v.pop>=0&&list.includes(v.pop)
 const buildings=placed.map(({x,y,site:[d,i],size,id:code})=>{
   const fx=v.pop===code?'ct-rise':''
   const art=miniLandmark(d,i,0,0,size,night)+groundLife(code,s.city.scene[code],night,size)
   return g(x,y,1,`<g class="${fx}" data-town-id="${code}">${art}</g>`)
 }).join('')
 const seed=z.ids[0],centre=z.w*.466,hgt=list.length?(z.y-Math.min(...placed.map(q=>q.y)))+z.w*.15:0
 const xx=centre,hh=hgt,edge=night?'#28596a':'#317964',hue=night?'#315e73':active?'#aae079':'#9acb67'
 const street=`M${-xx} -4l${xx*.19} ${-hh}l${xx*1.48} 0l${xx*.33} ${hh} -${xx*.25} 11h-${xx*1.49}Z`
 const plate=g(z.x,z.y,1,path(street,edge,edge,k*1.5,'transform="translate(0 3)"')+path(street,hue,edge,k*1.45)+
   pen(`M${-xx*.82} -1Q0 7 ${xx*.82} -2`,night?'#ffa953':'#fff1b6',k*4)+
   pen(`M${-xx*.65} 2H${xx*.65}`,night?'#fff2aa':'#ecb567',k*1.6,`stroke-dasharray="${k*7} ${k*5}"`))
 const base=list.length?plate+tree(z.x-xx,z.y,k*.54,true)+tree(z.x+xx,z.y-1,k*.46):''
 const site=night?'#ffdf78':'#fe8963'
 const town=g(z.x,z.y,k,
    ellipse(0,0,31,7,night?'#14395072':'#38745e44')+
    house(-23,-6,.66,seed,night,false)+tree(17,0,.71,true)+tree(28,2,.49)+
    pen('M0 2v-33',ink,3.3)+path('M1-33L24-26 1-18Z',site,ink,1.7)+
    (active?glow(-15,-33,1.2):''))
 const lights=night&&list.length?g(z.x,z.y,k,many(Math.min(8,list.length*2+2),j=>glow((j-4)*11,3+j%2,.54))):''
 const selected=placed.find(p=>p.id===v.current)
 const trigger=selected&&v.playing?g(selected.x,selected.y,k*.68,attraction(selected.id,s.city.scene[selected.id],v.hit,true,false)):''
 return `<g data-zone="${z.ids.join('-')}">${base}${list.length?buildings:town}${districtLife(z,list,night,poster,v.current)}${trigger}${lights}${isNew?sparkBurst(z.x,z.y-z.w*.18,k*1.15):''}</g>`
}
function worldControls(s,zones,box,d,level){
 return zones.map((z,n)=>{
  const key=clusterTitle(z,d)
  const title=key?t(key):area(z.ids[0])
  const count=listOf(s,z).length
  const label=t('ctZone',{title,n:count})
  const pick=z.ids.includes(d)?d:z.ids[0],inside=z.ids.includes(d)
  const act=level&&z.ids.length===1?'inspect:'+pick:'zoom:'+pick
  return button(act,label,toStyle(box,[z.x,z.y-z.w*.144])+`;--site:${z.w*100/box[2]}%`,
   'ct-zone '+(inside?'current':''),`<span>${esc(title)}</span>`,`data-cluster="${z.ids.join('-')}"`)
 }).join('')
}
function restingTrail(s,box,local=-1){
 const trail=s.city.route
 const base=local<0?box[2]/1150:.88
 const stack=[]
 const taken=[]
 for(const [index,id] of trail.entries()){
   const [d,i]=siteOf(id)
   if(local>=0&&d!==local)continue
   const pos=local>=0?maps[d].xy[i]:locationOf(id)
   if(inFrame(box,...pos))stack.push({index,pos})
 }
 const stops=stack.map(({index,pos})=>{
   const [a,b]=pos
   let x=a,y=b
   // Only the little numbered sign shifts. The flight path and pin stay at
   // the exact projected site, even for neighbours two map pixels apart.
   for(let q=0;q<35;q++){
     const radius=q===0?0:q<13?36:65,theta=q*Math.PI/6+Math.PI*.5
     x=a+radius*base*Math.cos(theta);y=b-radius*base*Math.sin(theta)
     if(x<box[0]+base*18||x>box[0]+box[2]-base*18||y<box[1]+base*18||y>box[1]+box[3]-base*18)continue
     if(taken.every(([u,v])=>Math.hypot(x-u,y-v)>base*33.5))break
   }
   taken.push([x,y])
   const lead=x!==a||y!==b?pen(`M${x} ${y}L${a} ${b}`,'#cf5224',base*3):''
   return {lead,token:bead(x,y,index,base)}
 })
 return routePath(paths(trail,local),base)+stops.map(r=>r.lead).join('')+stops.map(r=>r.token).join('')
}
export function worldArt(s,v,frame,id='views',poster=false){
 const d=s.city.area,night=s.city.night,{box,zones,level}=frame
 const scale=box[2]/1160
 const pos=v.current!==null&&v.current!==undefined?locationOf(v.current):maps[d].overview
 const selected=zones.find(z=>z.ids.includes(d))
 const mark=selected&&inFrame(box,...pos)?g(...pos,Math.min(1.16,scale),dot(0,0,8,'#e6582f',white,2.7)+dot(0,0,2,white)):''
 const town=separated(zones).map(z=>worldGroup(s,z,z.ids.includes(d),v,id,poster)).join('')
 const travel=restingTrail(s,box)
 const decorations=level?'':weatherArt(night)
 const craftIcon=!level&&s.city.route.length?g(59,93,.97,craft(s.city.craft)):''
 const regions=level?'':regionNames(night,!!frame.narrow)
 return harbourScene(night,id)+decorations+town+regions+craftIcon+travel+(poster||s.city.route.length?'':mark)
}
export function sampleTag(s,v){
 if(!v.demo||v.zoom||v.edit||v.current!==null)return ''
 return s.city.route.length?
   `<button type="button" class="ct-demo" data-act="takeoff">${icon('Play',18)}${h('ctSampleFlight')}</button>`:
   `<span class="ct-demo">${h('ctSample')}</span>`
}
export function world(s,v,narrow){
 const d=s.city.area
 const frame=camera(d,v.zoom,narrow)
 frame.narrow=narrow
 if(!narrow&&!v.zoom&&v.edit)frame.box=[-234,-25,1428,750]
 const {box,zones,level}=frame
 const controls=worldControls(s,zones,box,d,level)
 const tag=narrow?'':sampleTag(s,v)
 return `<div class="ct-board ct-hk ${level?'close-up':''}" id="islands" role="group" aria-label="${h('teamMap')}" style="aspect-ratio:${box[2]}/${box[3]}">
  ${boardSvg(box,worldArt(s,v,frame))}${controls}${tag}

 </div>`
}
const plotWidth=(d,i)=>{
 const p=maps[d].xy[i],near=Math.min(...maps[d].xy.filter((_,j)=>j!==i).map(q=>Math.hypot(q[0]-p[0],q[1]-p[1])))
 return Math.min(i?177:[11,14].includes(d)?96:151,(p[1]-6)/.705,(p[0]-2)*2,(838-p[0])*2,near*1.02)
}
function emptySite(d,i,x,y,night){
 const w=plotWidth(d,i)
 const k=classOf(d,i),logo=keyArt(k).replace('<svg ','<svg x="-18" y="-69" width="36" height="36" ')
 return pad(x,y,w/120,night)+g(x,y,w/156,
   path('M-62-8L-23-35 43-29 64-12 29 2H-42Z',night?'#34567a':'#69b2c6',ink,2)+
   pen('M-34-9L-8-29M-12-7L12-28M12-4L34-25M-44-17L41-13M-32-25L41-21','#c4f2e6',1.9)+
   pen('M-55-8V-62M50-12v-19',ink,4)+
   path('M-56-62V-86L-29-78L-56-65Z','#fd784a',ink,2.1)+
   rect(-28,-79,56,56,14,'#fffcde',colour(k),3)+rect(-24,-75,48,48,10,night?'#fef8ec':'#fffaf1')+logo+
   pen('M-59-21L-20-18M26-17L54-20','#fffbe8',7)+
   pen('M-59-21L-20-18M26-17L54-20','#dc5930',7,'stroke-dasharray="6 6"')+
   path('M39-12L45-31L52-12Z', '#f87037',ink,1.6)+pen('M44-23L48-23','#fffceb',2.7))
}
export function streetArt(s,d,v,id='town',still=false){
 const night=s.city.night
 const daily=still&&id!=='post'||v.symbols?null:dailyStreet(s,d,still)
 const art=streetScene(d,night,id,still||reduced()||v.symbols||daily?.traffic,d===0&&inTown(s,0,2),daily?.entrances)
 const list=maps[d].xy.map(([x,y],i)=>({x,y,i})).sort((a,b)=>a.y-b.y)
 const skyline=list.map(({x,y,i})=>{
   const code=idOf(d,i),built=!i||inTown(s,d,i),width=plotWidth(d,i)
   if(!built)return still?'':emptySite(d,i,x,y,night)
   const active=v.current===code&&!!i
   const item=miniLandmark(d,i,0,0,width,night,'',!!daily&&!!i)+
     (i?groundLife(code,s.city.scene[code],night,width):'')
   const visible=v.symbols&&!still?'':`<g class="${i&&v.pop===code?'ct-rise':''}">${item}</g>`
   return g(x,y,1,(active?ellipse(0,-5,width*.51,17,'#ffd14970','#fffce1',4):'')+visible+
       groundDot(0,0,i?.89:.78)+(i&&v.pop===code?sparkBurst(0,-35,1.6):''))
 }).join('')
 const current=v.current,[district,site]=current==null?[-1,0]:siteOf(current)
 const live=district===d&&site&&v.playing
 const effects=live?attraction(current,s.city.scene[current],v.hit,true):''
 return art+skyline+(still||live?'':restingTrail(s,localBox,d))+(v.symbols?'':effects)+(daily?.people||'')
}
function streetButtons(s,d,v){
 return maps[d].xy.map(([x,y],i)=>{
   const id=idOf(d,i),built=i===0||inTown(s,d,i)
   const k=classOf(d,i),kind=t(k)
   const nm=name(d,i)
   const width=plotWidth(d,i)
   const op=!i?'info:'+d+':0':'site:'+id
   const label=!i?nm:t(!built?'ctBuildOne':v.edit?'ctPickStop':'ctPlayOne',{name:nm})
   const chip=v.symbols&&built?`<span class="ct-symbol" style="--hue:${colour(k)}">${keyArt(k)}</span>`:
    !built?`<span class="ct-plus">${icon('Plus',24)}</span>`:''
   const tag=!i&&d===0?t('refClock'):kind
   return button(op,label,toStyle(localBox,[x,y])+`;--site:${width*100/840}%;--lift:${width*.33/840*100}cqw`,
     'ct-spot '+(built?'built':'vacant')+(id===v.current&&i?' current':''),
     chip+`<span class="ct-tag">${esc(tag)}</span>`,`data-place="${i}" data-width="${width}"`)
 }).join('')
}
export function streetBoard(s,v,atlas=false){
 const d=s.city.area
 return `<div id="${atlas?'islands':'streetMap'}" class="ct-board ct-local ${v.symbols?'ct-symbols':''}" role="group" aria-label="${h('mapTitle',{area:area(d)})}">
  ${boardSvg(localBox,streetArt(s,d,v))}${streetButtons(s,d,v)}
 </div>`
}
// A true ground coordinate anchors each stop, including groups of nearby
// sites where the display-scale silhouette is deliberately much larger.
export function flyBoard(s,v){
 const {from,to,a,b,curve,local,d,box,short}=hop(s.city.route,v.trip.leg)
 const k=box[2]/960,night=s.city.night
 const frame=camera(s.city.area,0,false)
 let art
 if(local)art=streetArt(s,d,{current:null,pop:-1,playing:false},'flight',true)
 else if(short){
   const visible=s.city.route.filter(id=>id===from||id===to)
   art=harbourScene(night,'flight')+visible.map(id=>{
    const [x,y]=locationOf(id)
    return miniLandmark(...siteOf(id),x,y,k*102,night)
   }).join('')
 }else art=harbourScene(night,'flight')+weatherArt(night)+
   frame.zones.map(z=>worldGroup(s,z,false,{current:-1,pop:-1},'flight',true)).join('')+regionNames(night,innerWidth<640)
 const reverse=b[0]<a[0]?-1:1
 const segment=routePath(curve,k)+pen(curve,'none',1,'id="ct-flight-line"')+
   (from===to?'':groundDot(...a,k*1.1))+groundDot(...b,k*1.35)
 const body=`<g id="ct-craft" transform="translate(${a[0]} ${a[1]})"><g transform="scale(${k*1.68})">
 ${ellipse(0,3,19,5,'#192d5c55')}${g(0,-38,1,craft(s.city.craft,reverse),'id="ct-flight-cabin"')}
 </g></g>`
 return `<div id="islands" class="ct-board ct-flight" style="aspect-ratio:${box[2]}/${box[3]}">${boardSvg(box,art+segment+body)}</div>`
}
