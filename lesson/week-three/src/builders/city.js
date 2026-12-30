import {mountLife,motionTitle,isPaused,motionIcon,changeMotion,sendCar} from './residents.js'
import {services,footways} from './neighbours.js'
import {surround} from './scenery.js'
import { $, $$, esc, en, btn, ib, chosen, icon, listen, cleanup, reduced, show, page, toast } from '../shared/ui.js'
import {areas,areasByRegion,vehicles,inTown,skyline,placed,finished,visit,home,police,construct,operate,siteKind,siteOf,idOf,routeStop,reorder,plan,maxStops} from './model.js'
import {t,h,area,shortDistrict,name,classOf} from './labels.js'
import {picture} from './landmarks.js'
import {keyArt,colour,pin} from './symbols.js'
import {sun,craftPicture} from './city-art.js'
import {verb} from './life.js'
import {streetBoard,world,flyBoard,sampleTag} from './world.js'
import {arcadeStage,ferryInteraction,sailing,newFerry} from './arcade.js'
import {hop,cabinOffset,travelTime,advanceFlight,stopCount} from './voyage.js'

// Focus, gesture timing, zoom and playback are views, never part of the
// child's score or save state. Building, day/night and stop order are edits.
export function view(){
 return {current:null,zoom:0,playing:false,pop:-1,hit:null,edit:false,trip:null,symbols:false,pick:0,sail:null,arena:false}
}
const compact=()=>innerWidth<640
const infoName=id=>name(...siteOf(id))
const runButton=(a,title,art,cls='',attrs='')=>`<button type="button" data-act="${a}" class="${cls}" title="${esc(title)}" aria-label="${esc(title)}" ${attrs}>${art}</button>`
function districts(d){
 return `<div id="districts" class="ct-picker">
   ${ib('shift:-1',t('selectArea')+' −','ChevronLeft','ct-prev')}
   <label class="ct-where">
    <span class="ct-whereArt">${pin}</span>
    <span class="ct-whereLabel"><small>${esc(shortDistrict(d))}</small><strong>${esc(area(d))}</strong></span>
    ${icon('ChevronDown',16)}
    <select id="districtList" aria-label="${h('selectArea')}">
    ${areasByRegion.map((ids,k)=>`<optgroup label="${h('region'+k)}">${ids.map(a=>`<option value="${a}" ${a===d?'selected':''}>${esc(shortDistrict(a))} · ${esc(area(a))}</option>`).join('')}</optgroup>`).join('')}
    </select>
   </label>
   ${ib('shift:1',t('selectArea')+' +','ChevronRight','ct-next')}
  </div>`
}
const dayButton=c=>runButton('light',t(c.night?'ctDay':'ctNight'),sun(c.night),'ct-light',chosen(c.night))
const stopsButton=(c,v)=>runButton('route',t('ctJourney'),craftPicture(c.craft)+`<span>${h('ctJourney')}</span>${c.route.length?`<b>${c.route.length}</b>`:''}`,'ct-route',chosen(v.edit))
export const lessonEntry=s=>`<div class="ct-school">
 ${btn('sandbox',t('ctFree'),'ArrowLeft','ct-return')}
 ${districts(s.district)}
 <div class="ct-resetLesson">${s.district!==home?btn('beginning',t('ctHospital'),'CircleDot'):''}</div>
</div>`
function header(s,v,atlas){
 const c=s.city
 return `<div class="ct-head">
  ${districts(c.area)}
  <div class="ct-alt">
  ${atlas?btn('street',t('ctStreet'),'ZoomIn','ct-goArea'):btn('challenge',t('ctChallenge'),'BookOpen','ct-study')}
  ${atlas?ib(v.zoom?'wide':'closer',t(v.zoom?'ctZoomBack':'ctZoom'),v.zoom?'ZoomOut':'ZoomIn','ct-small'):ib('symbols',t(v.symbols?'asBuildings':'asSymbols'),v.symbols?'Eye':'CircleDot','ct-small',chosen(v.symbols))}
  ${dayButton(c)}${v.arena?'':ib('ambient',motionTitle(),motionIcon(),'ct-small ct-motion',reduced()?'':chosen(isPaused()))}${stopsButton(c,v)}
  </div>
 </div>`
}
function dock(s,v,atlas){
 const d=s.city.area
 const options=[1,2,3].map(i=>{
  const id=idOf(d,i),built=inTown(s,d,i),k=classOf(d,i),ix=s.city.route.indexOf(id)
  const action=!built?'ctBuildOne':v.edit?'ctPickStop':'ctPlayOne'
  const label=t(action,{name:name(d,i)})
  const stamp=v.edit&&ix>=0?'✓':icon(built&&!v.edit?'Play':'Plus',17)
  return runButton('site:'+id,label,`<span class="ct-cutout">${picture(d,i)}</span>
   <span class="ct-siteName">${esc(name(d,i))}</span>
   <b class="ct-buildSign">${stamp}</b>`,
   'ct-card '+(built?'exists':'')+(v.edit&&ix>=0?' added':''),`data-site="${id}" style="--tone:${colour(k)}"`)
 }).join('')
 const sample=!atlas&&!v.edit&&[home,police].includes(d)&&
    (v.living||inTown(s,home,1)&&inTown(s,police,3))
 const tag=sample?btn('lifeArea',t(d===home?'ctLookPolice':'ctLookHospital'),'ArrowRight','ct-visit'):
   atlas&&compact()?sampleTag(s,v):''
 const line=v.edit?t('ctTapRoute'):skyline(s,d).length===3?t('ctHaveFun'):t(atlas?'ctBuildMore':'ctTapBuild')
 return `<div class="ct-dock" id="${atlas?'districtCard':'keyTray'}">
 <div class="ct-choose">${tag||`<b>${esc(line)}</b>`}<small>${v.living&&!atlas?h('ctExample')+' · ':''}${h('builtCount',{n:placed(s),total:54})}</small></div>
 <div class="ct-plans">${options}</div></div>`
}
function operation(s,v,atlas){
 const id=v.current,[d,i]=siteOf(id)
 const kind=siteKind(id),step=s.city.scene[id],joined=s.city.route.includes(id)
 const effect=v.sail?`<span class="ct-riderCount">${h('ctTotalRiders',{n:s.city.riders})}</span>`:''
 const title=services[id]&&(reduced()||isPaused())?'ctMoment':v.sail?v.sail.done?'ctSailAgain':reduced()?'ctSailNext':v.sail.paused?'playpier':'ctPause':
   !v.arena&&kind==='pier'?'ctCarry':!v.arena&&kind==='sport'?'playsport':verb(id,step)
 const button=btn('operate',t(title),v.sail&&!v.sail.paused?'Pause':'Play','ct-action')
 return `<div class="ct-operation" id="${atlas?'districtCard':'keyTray'}" data-live-site="${id}">
  <button type="button" data-act="info:${d}:${i}" class="ct-identity">
   ${picture(d,i)}<span><small>${esc(area(d))}</small><b>${esc(name(d,i))}</b></span>${icon('Info',15)}
  </button>
  <div class="ct-playground">${effect}${button}</div>
  <div class="ct-access">
  ${btn('stop:'+id,t(joined?'ctInRoute':'ctAddStop'),joined?'Check':'Plus','ct-add',chosen(joined))}
  ${v.arena||atlas?btn('moreSites',t(atlas?'atlas':'ctBackMap'),'ArrowLeft','ct-backMap'):ib('moreSites',t('ctOther'),'X','ct-small')}
  </div>
 </div>`
}
const way=(s,v)=>{
 const c=s.city,n=c.route.length
 const small=n>0?Math.min(v.pick,n-1):0
 const id=c.route[small]
 const cells=Array.from({length:maxStops},(_,j)=>{
  const code=c.route[j]
  return code===undefined?`<span class="ct-blank" aria-hidden="true">${icon('Plus',15)}</span>`:
    runButton('pick:'+j,t('ctStopN',{n:j+1,name:infoName(code)}),picture(...siteOf(code))+`<b>${j+1}</b>`,'ct-seal',chosen(small===j))
 }).join('')
 const vehicle=c.craft
 const ride=runButton('craft',t('ctVehicle',{vehicle:t(vehicle)}),craftPicture(vehicle)+icon('RefreshCw',14),'ct-ride')
 return `<div class="ct-plan" id="ctItinerary">
  <div class="ct-craft">${ride}<b>${h(vehicle)}</b></div>
  <div class="ct-seats">${cells}</div>
  <div class="ct-edit">
  ${n?`<span>${esc(infoName(id))}</span>
    ${ib('move:-1',t('ctEarlier'),'ChevronLeft','ct-small',small===0?'disabled':'')}
    ${ib('move:1',t('ctLater'),'ChevronRight','ct-small',small===n-1?'disabled':'')}
    ${ib('stop:'+id,t('ctRemove'),'Trash2','ct-small')}`:placed(s)?
      btn('plan',t('ctQuick'),'Shuffle','ct-random'):`<span>${h('ctNeedOne')}</span>`}
  </div>
  <div class="ct-leave">${btn('takeoff',t('ctTakeoff'),'Play','ct-action',n?'':'disabled')}
   ${ib('route',t('ctFold'),'X','ct-small')}</div>
 </div>`
}
const journey=(s,v)=>{
 const c=s.city,j=v.trip,leg=hop(c.route,j.leg)
 const length=stopCount(c.route)
 const title=j.done?t('ctArrived'):t(leg.from===leg.to?'ctLoop':'ctHeading',{name:infoName(leg.to)})
 const details=leg.from===leg.to?infoName(leg.from):infoName(leg.from)+' → '+infoName(leg.to)
 const step=t('ctStage',{n:j.leg+1,total:length})
 return `<section class="ct-city ct-travelling ${c.night?'night':''}">
 <div class="ct-head" id="districts">
  ${btn('land',t('ctEndTrip'),'ChevronLeft','ct-goArea')}
  <div class="ct-destination" aria-live="polite"><b>${esc(title)}</b><small>${esc(step)}</small></div>
  ${dayButton(c)}
 </div>
 ${flyBoard(s,v)}
 <div id="districtCard" class="ct-journey">
 <div class="ct-journeyLabel">${craftPicture(c.craft)}<div><b>${esc(details)}</b>
 <div class="ct-distance"><div id="ctMeter"></div></div></div></div>
 <div class="ct-controls">
  ${j.done?btn('takeoff',t('ctRepeat'),'RefreshCw','ct-goArea'):(reduced()?'':btn('pause',t(j.paused?'ctContinue':'ctPause'),j.paused?'Play':'Pause','ct-goArea'))}
  ${j.done?btn('arrival',t('ctVisitStop'),'ArrowRight','ct-action'):btn('skip',t(j.leg===length-1?'ctLand':'ctNextStop'),'ArrowRight','ct-action')}
 </div>
 </div>
 </section>${credits()}`
}
export const credits=()=>`<div class="hk-fine ct-fine"><span>${h('ctModelNote')}</span><span>${h('mapCredits')}</span></div>`
export function cityPage(s,v,atlas,demo=false,living=false){
 v.living=living
 v.demo=demo
 return `<div class="ct-frame">${surround(s.city.night)}${scene(s,v,atlas)}</div>`
}
function scene(s,v,atlas){
 if(v.trip&&atlas&&s.city.route.length)return journey(s,v)
 const d=s.city.area,c=s.city
 const full=v.current!==null&&siteOf(v.current)[0]===d&&inTown(s,...siteOf(v.current))
 const playing=full&&!v.edit
 const stage=playing&&v.arena?arcadeStage(s,v,atlas):
   atlas&&(!playing||v.pop!==-1)?world(s,v,compact()):streetBoard(s,v,atlas)
 const tray=playing?operation(s,v,atlas):dock(s,v,atlas)
 return `<section class="ct-city ${c.night?'night':''} ${atlas?'ct-atlas':'ct-block'}">
   <div id="mission">${header(s,v,atlas)}</div>
   ${v.edit?`<div class="ct-planFit">${way(s,v)}</div>`:''}
   ${stage}
   ${tray}
 </section>${credits()}`
}
function updateStop(s,v,id){
 const existed=s.city.route.indexOf(id)
 if(!routeStop(s,id)){toast(t('ctFull'));return}
 v.pick=existed<0?s.city.route.length-1:Math.max(0,Math.min(v.pick,s.city.route.length-1))
}
function playSite(s,v,id){
 const k=siteKind(id),already=inTown(s,...siteOf(id))&&v.pop!==id
 const inCourt=k==='sport'&&v.current===id&&v.arena
 v.current=id
 v.hit=null
 v.playing=true
 v.arena=(k==='pier'||k==='sport')&&already
 v.sail=v.arena&&k==='pier'?newFerry():null
 if(inCourt){
  const b=$('#ctBall'),m=$('.ct-meter span')
  if(b&&m){
   const ball=b.getBoundingClientRect(),arc=m.getBoundingClientRect(),p=ball.x+ball.width/2
   v.hit=p>=arc.x-2&&p<=arc.right+2
  }
 }
 if(k!=='sport'||inCourt)operate(s,id,v.hit)
}
function go(s,v,d,lesson=false){
 Object.assign(v,view());s.city.area=d;s.city.lesson=lesson;s.mode='play'
 if(lesson)visit(s,d)
 show('play',true)
}
export function districtChange(s,v,d){
 if(s.city.lesson&&page()==='play')visit(s,d)
 s.city.area=d;v.current=null;v.pop=-1;v.playing=false;v.sail=null;v.arena=false
 if(v.zoom)v.zoom=1
 show()
}
export function cityAction(s,v,key,arg,more){
 const c=s.city,d=c.area,n=+arg
 const clear=()=>{v.current=null;v.playing=false;v.hit=null;v.arena=false;v.sail=null}
 if(key==='ambient'){changeMotion();return true}
 if(key==='lifeArea'){districtChange(s,v,d===home?police:home);return true}
 if(key==='challenge'||key==='sandbox'||key==='beginning'||key==='street'||key==='visit'){
   const study=key==='challenge'||key==='beginning'
   go(s,v,study?(key==='beginning'?home:s.district):key==='visit'?n:key==='sandbox'?s.district:d,study)
   return true
 }
 if(key==='shift'){
  districtChange(s,v,((c.lesson&&page()==='play'?s.district:d)+n+areas.length)%areas.length)
  return true
 }
 if(!['site','operate','lane','light','symbols','stop','route','moreSites','inspect','zoom','closer','wide','move','pick','craft','plan','takeoff','land','arrival','pause','skip','viewSite'].includes(key))return false
 if(key==='symbols'&&c.lesson&&page()==='play')return false
 if(v.sail&&ferryInteraction(s,v,key,n))return true
 v.pop=-1
 if(key==='site'){
   const [district]=siteOf(n),fresh=construct(s,n)
   if(!v.edit&&fresh)sendCar(n,true)
   c.area=district
   v.symbols=false
   if(v.edit){updateStop(s,v,n);clear()}
   else{
     if(fresh)v.pop=n
     playSite(s,v,n)
     if(fresh)v.pop=n
   }
 }else if(key==='operate'){
   if(v.current!==null){sendCar(v.current,false);playSite(s,v,v.current)}
 }else if(key==='viewSite'){
   const code=idOf(n,+more[0])
   Object.assign(v,view())
   c.area=n;c.lesson=false;s.mode='play'
   if(inTown(s,n,+more[0]))playSite(s,v,code)
   show('play',true)
   return true
 }else if(key==='light')c.night=!c.night
 else if(key==='symbols')v.symbols=!v.symbols
 else if(key==='stop')updateStop(s,v,n)
 else if(key==='moreSites')clear()
 else if(key==='route'){
   v.edit=!v.edit;clear()
   v.pick=Math.max(0,c.route.length-1)
 }else if(key==='inspect'||key==='zoom'||key==='closer'){
   const a=key==='closer'?d:n
   if(key==='inspect'&&d===n){go(s,v,n);return true}
   c.area=a;clear()
   if(key!=='inspect')v.zoom=Math.min(2,v.zoom+1)
 }else if(key==='wide'){v.zoom=0;clear()}
 else if(key==='craft')c.craft=vehicles[(vehicles.indexOf(c.craft)+1)%vehicles.length]
 else if(key==='pick'){v.pick=n;c.area=siteOf(c.route[n])[0];v.zoom=0}
 else if(key==='move'){if(reorder(s,v.pick,v.pick+n))v.pick+=n}
 else if(key==='plan'){plan(s);v.pick=0}
 else if(key==='takeoff'){
   if(!c.route.length)return true
   v.trip={leg:0,paused:reduced(),fraction:0,done:false}
   s.mode='atlas';c.lesson=false;show('atlas',true);return true
 }else if(key==='land'){
   v.trip=null;v.zoom=0;v.edit=true;clear()
 }else if(key==='arrival'){
   const code=hop(c.route,v.trip.leg).to
   c.area=siteOf(code)[0];c.lesson=false;s.mode='play'
   Object.assign(v,view());playSite(s,v,code)
   show('play',true);return true
 }else if(key==='pause')v.trip.paused=!v.trip.paused
 else if(key==='skip'){
   v.trip=advanceFlight(v.trip,c.route)
 }
 show()
 return true
}
function flight(s,v){
 const c=s.city,j=v.trip
 const path=$('#ct-flight-line'),token=$('#ct-craft'),meter=$('#ctMeter')
 if(!path||!token)return
 const distance=path.getTotalLength(),leg=hop(c.route,j.leg),duration=travelTime(c.craft,leg.local||leg.short)
 const refresh=()=>{
   const at=path.getPointAtLength(distance*(.5-.5*Math.cos(j.fraction*Math.PI)))
   token.setAttribute('transform',`translate(${at.x} ${at.y})`)
   const [dx,dy]=cabinOffset(leg.box,at)
   $('#ct-flight-cabin').setAttribute('transform',`translate(${dx} ${dy})`)
   meter.style.width=(j.leg+j.fraction)*100/stopCount(c.route)+'%'
 }
 refresh()
 if(j.paused||j.done||reduced())return
 let raf,hold=0,prev=performance.now()
 const draw=now=>{
   if(!path.isConnected)return
   const dt=Math.min(100,now-prev)
   prev=now
   if(document.hidden||document.querySelector('dialog[open]')){raf=requestAnimationFrame(draw);return}
   if(j.fraction<1){
     j.fraction=Math.min(1,j.fraction+dt/duration)
     refresh()
   }else{
     hold+=dt
     if(hold>850){
       v.trip=advanceFlight(j,c.route)
       show()
       return
     }
   }
   raf=requestAnimationFrame(draw)
 }
 raf=requestAnimationFrame(draw)
 cleanup(()=>cancelAnimationFrame(raf))
}
// A tap target is separate from its caption. Hide the least important
// labels before allowing a caption to cover another building or its button.
function fitPlots(s){
 const map=$('.ct-local')
 if(!map)return
 const edge=map.getBoundingClientRect(),k=edge.width/840
 const hits=$$('.ct-spot',map)
 const boxes=hits.map(el=>el.getBoundingClientRect())
 const blocked=[]
 const block=([x,y],w,h)=>blocked.push({left:edge.left+(x-w)*k,right:edge.left+(x+w)*k,top:edge.top+(y-h)*k,bottom:edge.top+(y+6)*k})
 if(!map.classList.contains('ct-symbols')){
   for(const i of skyline(s,s.city.area)){
     const id=idOf(s.city.area,i),lane=services[id]?.lane
     for(const p of footways[id].points)block(p,19,39)
     if(lane){
       for(let q=0;q<=lane.length;q+=22)block(lane.at(q),27,27)
       block(services[id].stop,20,45)
     }
   }
 }
 const seen=[]
 for(const el of hits){
   const label=$('.ct-tag',el)
   label.hidden=false
   label.style.removeProperty('translate')
   const b=label.getBoundingClientRect()
   const anchorX=edge.left+edge.width*parseFloat(el.style.left)/100
   const anchorY=edge.top+edge.height*parseFloat(el.style.top)/100
   const w=Number(el.dataset.width)*k
   const above=[anchorX,anchorY-w*.706-b.height-4],below=[anchorX,b.top]
   const sides=[1,-1].flatMap(sign=>[.44,.24].map(n=>[anchorX+sign*(w*.46+b.width/2+3),anchorY-w*n-b.height/2]))
   const choices=blocked.length&&el.classList.contains('built')?[above,...sides,below]:[below,above,...sides]
   const found=choices.some(([cx,top])=>{
     const left=Math.max(edge.left+2,Math.min(edge.right-b.width-2,cx-b.width/2))
     const q={top,left,right:left+b.width,bottom:top+b.height}
     if(top<edge.top+2||q.bottom>edge.bottom-2||
       [...boxes,...seen,...blocked].some(o=>q.right>o.left&&q.left<o.right&&q.bottom>o.top&&q.top<o.bottom))return false
     label.style.translate=(left-b.left)+'px '+(top-b.top)+'px'
     seen.push(q)
     return true
   })
   if(!found)label.hidden=true
 }
}
export function cityMount(s,v){
 mountLife()
 if(v.trip)flight(s,v)
 if(v.sail)sailing(s,v)
 if($('.ct-local')){
   fitPlots(s)
   listen(window,'resize',()=>fitPlots(s))
 }
 const narrow=matchMedia('(max-width:639px)')
 listen(narrow,'change',()=>{v.zoom=0;show()})
 listen(matchMedia('(prefers-reduced-motion:reduce)'),'change',()=>{
   if(v.trip)v.trip.paused=true
   show()
 })
}
