import {en,esc,icon} from '../shared/ui.js'
import {maps,areas,skyline,earned,siteIndex,builtNow,street,address,clue,gridded,corner,eastings,northings,cells,parts,home} from './model.js'
import {t,h,origin,shortCompass,shortDistrict,name,area,road} from './labels.js'
import {building,tree,ferry,picture} from './landmarks.js'
import {compass,keyArt,colour} from './symbols.js'

const ink='#244b57'
const path=(d,fill,stroke='none',w=0,attrs='')=>d?`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${attrs}/>`:''
const pen=(d,stroke,w,extra='')=>path(d,'none',stroke,w,extra)
const txt=(x,y,str,size=18,colour=ink,attrs='')=>`<text x="${x}" y="${y}" fill="${colour}" font-size="${size}" font-family="system-ui, sans-serif" text-anchor="middle" font-weight="750" ${attrs}>${esc(str)}</text>`
const dot=(x,y,r,fill,stroke='white',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const pos=([x,y],w=840,b=560)=>`left:${(x*100/w).toFixed(4)}%;top:${(y*100/b).toFixed(4)}%`
const move=(x,y,s=1)=>`translate(${x} ${y}) scale(${s})`
const paint=`paint-order="stroke" stroke="#fffef2" stroke-width="5" stroke-linejoin="round"`
const waves=(w,height,id)=>`<defs>
 <pattern id="${id}waves" patternUnits="userSpaceOnUse" width="146" height="56">
  <path d="M7 14q8-6 16 0t16 0M80 40q7-5 14 0t14 0M128 8h8M48 30h8" fill="none" stroke="#effffe" stroke-width="3" opacity=".6" stroke-linecap="round"/>
 </pattern>
 <linearGradient id="${id}sea" x1="0" x2=".25" y1="0" y2="1"><stop stop-color="#b4e7ed"/><stop offset="1" stop-color="#6dc7dd"/></linearGradient>
 </defs>
 <rect width="${w}" height="${height}" fill="url(#${id}sea)"/><rect width="${w}" height="${height}" fill="url(#${id}waves)"/>`
const surfaces=(layers,world=false)=>layers.map((a,i)=>path(a,
 (world?['#fae9bc','#b4df9e','#8bd0a1','#8fd2e4','#d2e5aa']:['#fef2cf','#bee6a2','#9bda9a','#8cd6df','#a3dc99'])[i],
 i===0?'#66adab':'none',i===0?(world?2:5):0,'fill-rule="evenodd"')).join('')
function base(d,highlight,id){
 const sheet=maps[d]
 const outlines=sheet.buildings.map((a,i)=>
  path(a,'#cebb9d','#d6bc9e',1.6,`transform="translate(0 ${4+i*2})"`)+path(a,['#efd9b8','#f6dfb9','#f0d6ad'][i],'#ddc2a0',1.55)+
  pen(a,'#fff2ce',.9)).join('')
 const strokes=sheet.paths.map((a,i)=>pen(a,'#bfaa8b',[7,13,18][i])).join('')+
  sheet.paths.map((a,i)=>pen(a,['#fffdf5','#fffefb','#ffda80'][i],[5,10,15][i])).join('')
 const focus=highlight?pen(highlight,'#fffbdd',21)+pen(highlight,'#b44b1a',16)+pen(highlight,'#ff872d',12,'data-lane="1"'):''
 const streets=d===0?
   txt(473,218,t('salisbury'),en()?19:20,'#6b5841',paint+' transform="rotate(-5 473 218)"')+
   txt(296,112,t('canton'),en()?17:18,'#695944',paint+' transform="rotate(80 296 112)"'):''
 const boats=sheet.water.filter(([x,y])=>y>425&&d===0&&x>160)
 return `<g stroke-linecap="round" stroke-linejoin="round">
 ${waves(840,560,id)}${surfaces(sheet.land)}${outlines}${strokes}
 ${sheet.trees.map(([x,y],i)=>tree(x,y,.79+i%2*.14,i%3===1)).join('')}${focus}${streets}
 ${d===0?boats.map(([x,y],i)=>`<g class="hk-boat boat${i}">${ferry(x,y,i===0?.99:.79)}</g>`).join('')+
  txt(420,522,t('harbour'),en()?21:22,'#1c6b82','letter-spacing="2"'):''}
 </g>`
}
export const northStar=()=>compass(...['north','east','south','west'].map(shortCompass))
// Grid numbers sit on lines, not in cell centres. The square is always above
// and to the right of the intersection of its easting and northing.
const ocean='#006aab', amber='#ba510b'
const gridMarks=(ref,level=0,preview=false)=>{
 const [x,y]=corner(ref)
 let lines=''
 const at=(line,hue,active,ghost=false)=>pen(line,'#fffdf7',active?9:5)+
   pen(line,hue,active?5.8:ghost?3.8:2.4,active?'stroke-linecap="round"':`stroke-dasharray="10 6" opacity="${ghost?1:.72}"`)
 for(let i=0;i<6;i++)lines+=at('M'+i*140+' 0V560',ocean,false)
 for(let i=1;i<=4;i++)lines+=at('M0 '+i*140+'H840',amber,false)
 if(level||preview)lines+=at('M'+x+' 0V560',ocean,level>0,true)
 if(level>1)lines+=at('M0 '+y+'H840',amber,true)
 const fill=level>1?`<rect x="${x+5}" y="${y-135}" width="130" height="130" fill="#ffdf48" fill-opacity=".49" stroke="#a2620a" stroke-width="5" rx="11"/>`:''
 const cross=level>1?pen(`M${x},${y-46}V${y}h46`,'#fff',18,'stroke-linejoin="round"')+
  pen(`M${x},${y-46}V${y}h46`,ink,8,'stroke-linejoin="round"')+dot(x,y,10,'#ffe04a',ink,3):''
 return fill+lines+(cross?'<g data-corner="true">'+cross+'</g>':'')
}
const axes=(ref,level,enabled,entry,wrong)=>{
 const labels=(list,a)=>list.map((v,index)=>{
  const e=a==='e',choice=v===parts(ref)[Number(!e)]
  const cls=`hk-line hk-${a} ${choice&&level>Number(!e)?'marked':choice&&entry&&e?'first-line':''} ${wrong===a+v?'wrong-line':''}`
  const style=e?'left:'+index/6*100+'%':'top:'+(1-index/4)*100+'%'
  const content=`<span>${v}</span>`
  return enabled?`<button type="button" data-act="line:${a}:${v}" aria-label="${h(e?'eastLabel':'northLabel',{v})}" class="${cls}" style="${style}">${content}</button>`:
    `<span class="${cls}" style="${style}">${content}</span>`
 }).join('')
 return `<div class="hk-axes" id="gridLines">${labels(eastings,'e')}${labels(northings,'n')}
 <span class="hk-goEast" aria-hidden="true">→</span><span class="hk-goNorth" aria-hidden="true">↑</span></div>`
}
const gridTargets=(miss,ready)=>`<div class="hk-gridTargets" role="group" aria-label="${h('pickSquare')}">
 ${cells.map(ref=>`<button type="button" class="hk-cell ${ready?'ready':''} ${ref===miss?'wrong-cell':''}" data-act="cell:${ref}" aria-label="${h('cellLabel',{ref})}">${ref===miss?icon('X'):''}</button>`).join('')}
 </div>`
const beacon=(d,i)=>`<div class="hk-beacon" style="${pos(maps[d].xy[i])};--hue:${colour(areas[d].places[i].kind)}" aria-hidden="true">
 <span>${keyArt(areas[d].places[i].kind)}</span><b></b></div>`
const guideLine=(ref,goal,full)=>{
 const dx=goal[0]-ref[0],dy=goal[1]-ref[1],dist=Math.hypot(dx,dy),len=full?dist-46:Math.min(125,dist*.56)
 return `<g transform="translate(${ref.join(' ')}) rotate(${Math.atan2(dy,dx)*180/Math.PI})" stroke-linecap="round">
 <path d="M10 0H${len}" stroke="#fff8da" stroke-width="14"/>
 <path d="M10 0H${len}" stroke="#d95127" stroke-width="7" stroke-dasharray="4 10"/>
 ${path('M'+(len-8)+' -12l22 12-22 12Z','#d95127','#fff8da',2.2)}</g>`
}
function mapArt(d,j,id,review=false){
 const i=siteIndex(j),mode=clue(d,j),show=!review&&j.stage!=='pick'
 const roadOn=show&&mode==='road'
 const xy=maps[d].xy
 const guide=show&&(mode==='direction'&&(j.stage==='built'||d===0&&j.round===0)||!gridded(d,j)&&j.hint)
 return base(d,roadOn?street(d,i).path:'',id)+(guide?guideLine(xy[0],xy[i],j.hint||j.stage==='built'):'')
}
export function localMap(d,j,{wrong=0,wrongLine='',flash=false,review=false,focus=-1,symbols=false,seen=null}={}){
 const active=siteIndex(j),activePlots=review?(seen??earned(j)):builtNow(j)
 const filled=[0,...activePlots]
 const mode=clue(d,j),inGrid=gridded(d,j)
 const gridOn=!review&&(inGrid||j.hint||j.stage==='built')
 const reading=!review&&mode==='read'
 const asking=!review&&inGrid&&['place','quiz'].includes(j.stage)
 const can=!review&&j.stage==='place'
 const entry=d===home&&j.round===0&&j.step===0
 const ref=address(d,active)
 const level=j.stage==='built'||j.hint&&(!reading||j.trace>0)?2:j.hint?1:j.trace
 const id=review?'detail':'game'
 const marks=maps[d].xy.map((point,i)=>{
   if(filled.includes(i)){
    const activeStamp=i>0&&active===i&&j.stage==='built'&&!review
    const title=i===0?origin(d):name(d,i)
    const pinned=!review&&(i===0||activeStamp)
    const which=i===0?'is-start':activeStamp?'is-new':'is-stamp'
    const isReading=reading&&j.stage==='quiz'&&i===active
    const simple=symbols
    const contents=`${simple?`<span class="hk-pinSymbol" style="--hue:${colour(areas[d].places[i].kind)}">${keyArt(areas[d].places[i].kind)}</span>`:picture(d,i,'hk-piece')}<b class="hk-dot"></b>
     ${pinned?`<span class="hk-label ${point[0]<155?'align-start':point[0]>660?'align-end':''}">${i===0?esc(origin(d)):esc(t(areas[d].places[i].kind))}</span>`:''}`
    const attrs=`style="${pos(point)};--max-figure:${Math.min(24,(point[1]-3)/6.4).toFixed(2)}cqw;--max-symbol:${Math.min(12,(point[1]-4)/9.6).toFixed(2)}cqw" class="hk-built ${d===0&&i===0?'hk-clock':''} ${simple?'symbol-only':''} ${which} ${activeStamp&&flash?'pop':''} ${isReading?'is-reading':''}"`
    if(isReading)return `<div ${attrs}>${contents}</div>`
    return `<button type="button" data-act="info:${d}:${i}" ${attrs} title="${esc(title)}" aria-label="${h('seePlace',{name:name(d,i)})}">${contents}</button>`
   }
   if(review||inGrid)return ''
   return `<button type="button" data-act="build:${i}" data-ref="${address(d,i)}" class="hk-plot ${can?'active':''} ${active===i&&j.hint?'reveal':''} ${wrong===i?'miss':''}" style="${pos(point)}" aria-label="${h('plot',{ref:address(d,i)})}" aria-disabled="${!can}">
     <span class="hk-plotBase"></span><b>${icon(wrong===i?'X':'Plus',28)}</b></button>`
 }).join('')
 const roadClue=!review&&mode==='road'&&j.stage!=='pick'
 const gridArt=gridOn?gridMarks(ref,level,entry&&asking&&!level):''
 return `<div class="hk-board ${gridOn?'has-grid':''} ${asking?'choosing':''}" id="${review?'albumMap':'localMap'}" role="group" aria-label="${h('mapTitle',{area:area(d)})}">
 <svg class="hk-ground" viewBox="0 0 840 560" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${mapArt(d,j,id,review)}${gridArt}</svg>
 ${marks}
 ${reading&&can?beacon(d,active):''}
 ${asking&&can?gridTargets(wrong,!reading||j.trace===2):''}
 ${gridOn?axes(ref,level,j.stage==='pick'||asking&&j.trace<2,entry&&asking,wrongLine):''}
 ${roadClue?`<div class="hk-street">${esc(road(d,active))}</div>`:''}
 </div>`
}
export function drawing(s,active){
 const j=s.jobs[active],p=maps[active],built=skyline(s,active)
 {
  const recent=built.at(-1)
  const grid=gridMarks(recent?address(active,recent):'0003',recent?2:0)+eastings.map((v,i)=>txt(140*i,593,v,23,ocean,paint)).join('')+
    northings.map((v,i)=>txt(-26,567-140*i,v,23,amber,paint)).join('')
  const back='<svg width="840" height="560" viewBox="0 0 840 560" overflow="hidden">'+mapArt(active,j,'paper',true)+'</svg>'
  return back+grid+[0,...built].map(i=>{
   const [x,y]=p.xy[i]
   return `<g transform="${move(x-66,y-97,.735)}">${building(active,i)}</g>${dot(x,y,8,i===0?'#de553d':'#006f64')}
   ${txt(x,y+28,i===0?t('inspectRef'):address(active,i),20,ink,paint)}`
  }).join('')
 }
}

// Place compact captions after the responsive board has its actual pixel dimensions.
// A caption may move. Its dot and the map below it may not. No place names are shortened in a detail card.
export function fitNames(board){
 if(!board)return
 const box=board.getBoundingClientRect()
 if(!box.width)return
 const origin=el=>{
   const b=el.getBoundingClientRect()
   return [b.left-box.left,b.top-box.top,b.width,b.height]
 }
 const inside=([x,y,w,h])=>x>=2&&x+w<=box.width-2&&y>=2&&y+h<=box.height-2
 const crosses=([x,y,w,h],[u,v,a,b])=>x+w>u-1&&x<u+a+1&&y+h>v-1&&y<v+b+1
 const blocked=Array.from(board.querySelectorAll('.hk-piece,.hk-dot,.hk-pinSymbol,.hk-plot,.hk-beacon span,.hk-beacon b,[data-corner]'),origin)
 const cap=board.parentElement.querySelector('.hk-compass')
 if(cap&&cap.clientWidth)blocked.push(origin(cap))
 function lanePositions(width,height){
   const route=board.querySelector('[data-lane]')
   if(!route)return []
   const length=route.getTotalLength(),scale=box.width/840
   const options=[]
   for(const at of [.5,.25,.75,.12,.88,.36,.64,.05,.95]){
     const pt=route.getPointAtLength(at*length)
     options.push([pt.x*scale-width/2,pt.y*scale-height/2])
   }
   return options
 }
 for(const label of board.querySelectorAll('.hk-label,.hk-street')){
   const lane=label.classList.contains('hk-street')
   label.hidden=false
   if(!label.dataset.full)label.dataset.full=label.textContent
   label.textContent=label.dataset.full
   const start=label.closest('.is-start')
   const pin=label.closest('button')
   const [u,v,b,h]=pin?origin(pin):[0,0,0,0]
   const x=u+b/2,y=v+h/2,gap=box.width<500?8:12
   const tryCaption=()=>{
     const [, ,w,height]=origin(label)
     const spots=lane?lanePositions(w,height):
       [[x-w/2,y+gap],[x+gap,y+gap],[x-w-gap,y+gap],[x-w*.22,y+gap],
        [x-w*.78,y+gap],[x+gap,y-height/2+6],[x-w-gap,y-height/2+6]]
     for(const [a,c] of spots){
       const trial=[a,c,w,height]
       if(!inside(trial)||blocked.some(other=>crosses(trial,other)))continue
       label.style.left=(a-u)+'px'
       label.style.top=(c-v)+'px'
       blocked.push(trial)
       return true
     }
     return false
   }
   if(tryCaption())continue
   if(start){
     label.textContent=t('inspectRef')
     if(tryCaption())continue
   }
   // The same clue remains in the task and the full title is on the landmark button.
   label.hidden=true
 }
}
