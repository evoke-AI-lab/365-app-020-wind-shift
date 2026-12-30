import {run,$,$$,esc,btn,ib,chosen,icon,listen,cleanup,resize,show,modal,page,touchWork,toast,en} from '../shared/ui.js'
import {areas,inTown,position,skyline,studied,types,total,initial,showcase,livingCity,active,clean,visit,advance,hint,build,match,replay,complete,finished,placed,
  earned,siteIndex,siteOrder,builtNow,clue,directions,direction,street,clearDirection,address,choices,parts,gridded,quiz,link,home,police,cells,readLine,chooseCell,reverse} from './model.js'
import {t,h,name,area,district,shortDistrict,group,origin,classOf,road,use,purpose,evidence} from './labels.js'
import {pin,keyArt,colour,badge,arrow} from './symbols.js'
import {picture} from './landmarks.js'
import {northStar,localMap,fitNames} from './charts.js'
import {poster} from './poster.js'
import {cityAction,cityPage,cityMount,lessonEntry,view,districtChange} from './city.js'
import {readStep} from '../../../room/model.mjs'

let demo=location.search==='?city=demo'&&location.hash==='#atlas'
let living=location.search==='?city=life'&&location.hash==='#play'
let s=demo?showcase():living?livingCity():initial(),v=view()
s.city.lesson=readStep(location.search)>=0&&(!location.hash||location.hash==='#play')||new URLSearchParams(location.search).get('challenge')==='1'
let focus=home,filter='medical',selected=[home,1]
let wrongLine='',gridError='',readWin=false
let incorrect='',miss=0,flash=false,symbols=false
const resetFeedback=()=>{incorrect='';miss=0;flash=false;wrongLine='';gridError='';readWin=false}
const series=areas.flatMap((a,d)=>a.places.slice(1).map((_,i)=>[d,i+1]))
const collected=(d,i)=>inTown(s,d,i)
const filterCodes=['collected',...types]
const cards=()=>series.filter(([d,i])=>filter==='collected'?collected(d,i):filter===classOf(d,i))
const related=()=>series.find(([d,i])=>classOf(d,i)===classOf(...selected)&&(d!==selected[0]||i!==selected[1]))
function chooseCard(d,i){
  selected=[d,i]
  filter=classOf(d,i)
}
function setPage(key){
 resetFeedback()
 const d=position(s)
 if(s.city.lesson)s.city.area=d
 v=view()
 s.mode=key
 if(key==='atlas'){focus=d;s.city.lesson=false}
 if(key==='collection'){
   chooseCard(d,skyline(s,d).at(-1)??siteIndex(s.jobs[d]))
 }
}
const stars=n=>`<span class="hk-stars" aria-label="${h('builtCount',{n,total:3})}">${[1,2,3].map(i=>badge(i<=n)).join('')}</span>`
const counter=()=>`<span class="hk-counter">${badge()}<span>${placed(s)} / ${total}</span></span>`
const fineprint=()=>`<div class="hk-fine"><span>${h('mapFoot')}</span><span>${h('mapCredits')}</span></div>`
const missionIcon=(n,word)=>`<span class="hk-step">${n}</span><span>${h(word)}</span>`
const localHeading=d=>`<div class="hk-area"><span class="hk-pin">${pin}</span><div><p>${esc(group(d))} · ${esc(district(d))}</p><h1>${esc(area(d))}</h1></div></div>`
const legend=k=>`<span class="hk-chip" style="--hue:${colour(k)}">${keyArt(k)}${h(k)}</span>`
const guideChip=(d,i)=>`<span class="hk-chip">${icon('Move',17)}${address(d,i)}</span>`
const primary=(act,label)=>btn(act,t(label),'ArrowRight','hk-primary')
const note=(txt,cls='')=>`<p class="hk-response ${cls}" role="status" aria-live="polite">${esc(txt)}</p>`
const strip=(d,j,all=false)=>`<div class="hk-slots" aria-label="${h('myDistrict')}">${siteOrder(j).map(i=>{
 const has=all?collected(d,i):builtNow(j).includes(i)
 return has?`<button type="button" data-act="info:${d}:${i}" class="hk-earned" aria-label="${h('seePlace',{name:name(d,i)})}">${picture(d,i)}${badge()}</button>`:
 `<span class="hk-hole" aria-label="${h('todo')}">${i===siteIndex(j)?picture(d,i):icon('Plus')}</span>`
}).join('')}</div>`

function keyTray(d,j,k){
 const bad=incorrect&&incorrect!=='first'
 return `<div id="keyTray" class="hk-tray">
 <div class="hk-stepTitle">${missionIcon(1,'matchKey')}</div>
 <div class="hk-options">${choices(d,j).map(a=>`<button type="button" data-act="match:${a}" style="--hue:${colour(a)}" class="hk-option ${a===incorrect?'wrong':''}">
   <span>${keyArt(a)}</span><b>${h(a)}</b></button>`).join('')}</div>
 ${note(bad?t('keyTry',{kind:t(incorrect),use:use(incorrect)}):t(incorrect==='first'?'chooseNew':'placeKey'),incorrect?'try':'small')}
 </div>`
}
function clueTray(d,j,i){
 if(gridded(d,j))return gridTray(d,j,i)
 const kind=clue(d,j),dir=direction(d,i),grid=address(d,i)
 const label=kind==='direction'?t('answerCompass',{from:origin(d),dir:t(dir)}):
   t('questionStreet',{road:road(d,i)})
 const action=kind==='direction'?arrow(45*directions.indexOf(dir)):'<b class="hk-roadSwatch"></b>'
 const error=miss?kind==='direction'&&clearDirection(d,miss)?t('plotTry',{dir:t(direction(d,miss)),goal:t(dir)}):
   kind==='road'?t('roadTry'):t('gridTry',{spot:address(d,miss),goal:grid}):''
 let tip=t('placeOrDrag')
 if(error)tip=error
 else if(j.hint)tip=t('shown',{ref:grid})
 else if(d===0&&i===1&&kind==='direction')tip=t('museumClue')
 else if(kind==='direction')tip=t('questionCompass',{from:origin(d),way:t(dir+'Way')})
 return `<div id="keyTray" class="hk-tray">
  <div class="hk-stepTitle">${missionIcon(2,'choosePlot')}${legend(classOf(d,i))}</div>
  <div class="hk-clue ${kind}"><span class="hk-direction">${action}</span><b>${esc(label)}</b></div>
  <div class="hk-hints">${note(tip,error?'try':'')}${btn('hint',t(j.hint?'hideHint':'showHint'),'Eye','hk-hint',chosen(j.hint))}</div>
 </div>`
}
const codePair=(ref,level=2)=>`<span class="hk-code" aria-label="${level===2?ref:h('fourDigits')}"><b>${level?ref.slice(0,2):'··'}</b><b>${level===2?ref.slice(2):'··'}</b></span>`
function gridTray(d,j,i){
 const ref=address(d,i),[e,n]=parts(ref),read=clue(d,j)==='read',trial=j.stage==='quiz',ready=j.trace===2
 const show=read?j.trace:2
 const action=ready?'squareNow':read?j.trace?'readNorth':'readEast':j.trace?'followNorth':'findSquare'
 const tip=ready?'cornerTap':read?j.trace?'northTip':'eastTip':j.trace?'traceNorth':'traceEast'
 const vars={e,n,ref,name:name(d,i),kind:t(classOf(d,i))}
 const answer=gridError||t(tip,vars)
 return `<div id="keyTray" class="hk-tray hk-gridTray">
   <div class="hk-stepTitle">${missionIcon(trial?1:2,trial?'quizTitle':read?'takeReading':'pickSquare')}${legend(classOf(d,i))}</div>
   <div class="hk-clue grid">${codePair(ref,show)}<b>${h(action,vars)}</b></div>
   <div class="hk-hints">${note(answer,gridError?'try':'')}${btn('hint',t(j.hint?'hideHint':'showHint'),'Eye','hk-hint',chosen(j.hint))}</div>
   ${trial?btn('quiz',t('finishQuiz'),'ArrowLeft','hk-backQuiz'):''}
 </div>`
}
function builtTray(d,j,i){
 const end=complete(j),all=studied(s)===areas.length,next=link(s),ref=address(d,i)
 const text=next===police?'toPolice':next===home?'goHome':end?all?'viewMap':'nextDistrict':'next'
 const phrase=clearDirection(d,i)?t('answerCompass',{from:origin(d),dir:t(direction(d,i))}):t('near',{street:road(d,i)})
 return `<div id="keyTray" class="hk-tray hk-success">
  <div class="hk-result">${legend(classOf(d,i))}${codePair(ref)}</div>
  ${note(t(readWin?'readWin':'squareWon',{ref})+' '+phrase)}
  <div class="hk-next">${primary('advance',text)}${end?btn('replay',t('again'),'RefreshCw','hk-again'):''}</div>
  ${btn('quiz',t('tryReading'),'CircleDot','hk-readAgain')}
 </div>`
}
function hero(d,j,i){
 const done=j.stage==='built'
 const story=j.stage==='pick'&&!j.round&&(d===home&&i===1?'hospital':d===police&&i===3?'station':'')
 const end=complete(j)
 const lead=j.stage==='quiz'?t('tryReading'):story?t('localTask'):done&&end&&studied(s)===areas.length&&j.round===0?t('allDone'):
   end?t('districtDone',{area:area(d)}):done?t('done'):t('buildingNum',{n:j.step+1})+' / 3'
 return `<div class="hk-target ${done?'is-won':''}">
  <div class="hk-sky" id="parcel" data-grab="${j.stage==='place'&&(clue(d,j)!=='read'||j.trace===2)}">
    <span class="hk-cloud sky1"></span><span class="hk-cloud sky2"></span>
    ${picture(d,i,'hk-parcel')}
    ${done?`<span class="hk-prize">${badge()}</span>`:''}
  </div>
  <div class="hk-name">
   <div class="hk-tag">${j.round&&!done?h('revisit')+' · ':''}${esc(lead)}${j.stage==='pick'&&d===home&&i===1&&!j.round?codePair(address(d,i)):''}</div>
   <h2>${story?h(story==='hospital'?'visitTask':'lossTask'):esc(name(d,i))}</h2>
   <p>${story?h(story+'Story'):esc(purpose(d,i))}</p>
  </div>
 </div>`
}
function play(){
 const d=s.district,j=active(s),i=siteIndex(j)
 const stage=j.stage
 const tray=stage==='pick'?keyTray(d,j,i):stage!=='built'?clueTray(d,j,i):builtTray(d,j,i)
 return `${lessonEntry(s)}<section class="hk-play phase-${stage}">
  <div class="hk-mapTop">${localHeading(d)}<div class="hk-progress">${stars(builtNow(j).length)}
   ${btn('symbols',t(symbols?'asBuildings':'asSymbols'),symbols?'Eye':'BookOpen','hk-switch',chosen(symbols))}</div></div>
  <div class="hk-wrap" id="streetMap">${localMap(d,j,{wrong:miss,wrongLine,flash,symbols})}
   <div class="hk-compass" aria-label="${h('compass')}">${northStar()}</div></div>
  <aside id="mission" class="hk-mission">
    ${hero(d,j,i)}
    ${tray}
  </aside>
  <div class="hk-rack"><div class="hk-rackTitle"><b>${h('myDistrict')}</b>${strip(d,j)}</div>
   <button type="button" class="hk-collect" data-act="_tab:collection">${counter()}${icon('ChevronRight')}</button></div>
 </section>${fineprint()}`
}

function locationText(d,i){
 const site=d===home&&i===1?'hospitalAddress':d===police&&i===3?'stationAddress':''
 return site?h('addressLesson',{street:t(site),ref:address(d,i)}):i?h('near',{street:road(d,i)})+' · '+address(d,i):h('inspectRef')
}
function album(){
 const [d,i]=selected,k=classOf(d,i)
 const inBook=collected(d,i),display=cards()
 return `<section class="hk-album">
  <div class="hk-heading"><div><h1>${h('albumTitle')}</h1><p>${h('chooseSymbol')}</p></div>${counter()}</div>
  <div class="hk-book" id="symbolBook">
   ${ib('scrollKey:-1',t('showSymbols')+' −','ChevronLeft')}
   <label class="hk-keyPicker">
    ${filter==='collected'?badge():keyArt(filter)}
    <select id="keyPicker" aria-label="${h('myMapKey')}">${filterCodes.map(a=>`<option value="${a}" ${a===filter?'selected':''}>${h(a==='collected'?'myLandmarks':a)}</option>`).join('')}</select>
   </label><div id="keyScroll" class="hk-symbols" role="group" aria-label="${h('myMapKey')}">
    ${filterCodes.map(a=>`<button type="button" data-act="filter:${a}" style="--hue:${colour(a)}" ${chosen(a===filter)}>${a==='collected'?badge():keyArt(a)}<span>${h(a==='collected'?'myLandmarks':a)}</span></button>`).join('')}
   </div>
   ${ib('scrollKey:1',t('showSymbols')+' +','ChevronRight')}
  </div>
  <div class="hk-albumLayout">
    <div id="albumCards" class="hk-albumCards">${display.length?display.map(([a,b])=>`<button type="button" data-act="card:${a}:${b}" class="hk-sticker ${collected(a,b)?'full':''}" ${chosen(a===d&&b===i)}>
     <span class="hk-status">${collected(a,b)?badge():h('todo')}</span>
     ${picture(a,b)}<b>${esc(name(a,b))}</b><small>${esc(district(a))}</small></button>`).join(''):`<div class="hk-noCards"><p>${h('emptyAlbum')}</p>${primary('visit:'+d,'mapCTA')}</div>`}</div>
    <div id="albumFocus" class="hk-postcard">
      ${legend(k)}
      <h2>${esc(name(d,i))}</h2>
      <p>${esc(purpose(d,i))} ${h('landmarkFact',{name:name(d,i),district:district(d)})}</p>
      ${inBook?localMap(d,s.jobs[d],{review:true,focus:i,seen:skyline(s,d)}):`<div class="hk-sample">${picture(d,i)}</div>`}
      ${inBook?`<p>${locationText(d,i)}</p>`:''}
      ${primary('viewSite:'+d+':'+i,inBook?'ctVisitStop':'ctStreet')}
    </div>
  </div>
  <p class="hk-fine">${h('legendInfo')}</p></section>`
}
function info(d,i){
 const k=classOf(d,i)
 const details=i===0?t('inspectRef'):purpose(d,i)
 modal(name(d,i),`<div class="hk-info">
  ${picture(d,i)}
  <div class="hk-result">${legend(k)}${guideChip(d,i)}</div>
  <p>${esc(details)} ${h('landmarkFact',{name:name(d,i),district:district(d)})}</p>
  <p>${locationText(d,i)}</p>
  <small>${h('localInfo')}</small>
 </div>`)
}
function stamp(d,i){
 flash=true;chooseCard(d,i);focus=d
}
function put(i){
 const d=s.district,j=active(s)
 if(j.stage==='built')return
 if(j.stage==='pick'){incorrect='first';show();return}
 resetFeedback()
 if(!build(s,i))miss=i
 else stamp(d,i)
 show()
 touchWork()
}
function putCell(ref){
 const d=s.district,j=active(s),i=siteIndex(j),goal=address(d,i)
 if(!cells.includes(ref)||j.stage!=='place'||!gridded(d,j))return
 resetFeedback()
 if(clue(d,j)==='read'&&j.trace<2){
   gridError=t(j.trace?'northTip':'eastTip')
 }else if(chooseCell(s,ref))stamp(d,i)
 else{
   miss=ref
   const key=reverse(goal)===ref?'cellFlip':ref.slice(0,2)===goal.slice(0,2)?'cellRow':ref.slice(2)===goal.slice(2)?'cellColumn':'gridTry'
   gridError=t(key,{goal,spot:ref,e:goal.slice(0,2),n:goal.slice(2)})
 }
 show();touchWork()
}
function trace(axis,value){
 if(active(s).stage==='pick'){incorrect='first';show();return}
 const j=active(s),ref=address(s.district,siteIndex(j))
 resetFeedback()
 const outcome=readLine(s,axis,value)
 if(outcome==='inactive')return
 if(outcome==='readOK'){readWin=true;flash=true}
 else if(!['eastOK','pairOK'].includes(outcome)){
   wrongLine=axis+value
   gridError=t(outcome,{v:value})
 }
 show();touchWork()
}
function action(key,arg,rest){
 if(cityAction(s,v,key,arg,rest)){resetFeedback();return}
 const d=s.district,n=Number(arg)
 if(key==='match'){
   resetFeedback()
   if(!match(s,arg))incorrect=arg
   show()
 }else if(key==='symbols'){
   symbols=!symbols;flash=false;show()
 }else if(key==='build')put(n)
 else if(key==='line')trace(arg,rest[0])
 else if(key==='cell')putCell(arg)
 else if(key==='quiz'){resetFeedback();quiz(s);show()}
 else if(key==='hint'){
   resetFeedback();hint(s);show()
 }else if(key==='advance'){
   resetFeedback()
   advance(s);focus=s.district;s.city.area=focus;if(s.mode==='atlas'){s.city.lesson=false;v=view()};show(s.mode,true)
 }else if(key==='replay'){
   resetFeedback();replay(s);show('play',true)
 }else if(key==='info')info(n,+rest[0])
 else if(key==='filter'){
   filter=arg;selected=cards()[0]??selected
   show()
 }else if(key==='card'){
   selected=[n,+rest[0]]
   show()
   if(innerWidth<760)$('#albumFocus')?.scrollIntoView({block:'nearest'})
 }else if(key==='scrollKey'){
   const box=$('#keyScroll')
   if(!box.clientWidth)action('filter',filterCodes[(filterCodes.indexOf(filter)+n+filterCodes.length)%filterCodes.length])
   else box.scrollBy({left:n*Math.max(104,box.clientWidth*.74),behavior:'instant'})
 }
}
// Pointer dragging is optional. Keyboard, touch and mouse share the same placement validator.
function draggable(){
 const parcel=$('#parcel[data-grab="true"]')
 if(!parcel)return
 let drag=null
 const finish=()=>{
  if(!drag)return
  drag.ghost?.remove()
  drag.over?.classList.remove('hovering')
  if(parcel.hasPointerCapture?.(drag.id))parcel.releasePointerCapture(drag.id)
  drag=null
 }
 cleanup(finish)
 listen(parcel,'pointerdown',event=>{
  if(!event.isPrimary||event.button!==0||drag)return
  parcel.setPointerCapture(event.pointerId)
  drag={id:event.pointerId,x:event.clientX,y:event.clientY}
 })
 const move=event=>{
  if(!drag||drag.id!==event.pointerId)return
  if(!drag.ghost&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<5)return
  if(!drag.ghost){
   drag.ghost=document.createElement('div')
   drag.ghost.className='hk-ghost'
   drag.ghost.innerHTML=picture(s.district,siteIndex(active(s)))
   document.body.append(drag.ghost)
  }
  drag.ghost.style.left=event.clientX+'px';drag.ghost.style.top=event.clientY+'px'
  const el=document.elementFromPoint(event.clientX,event.clientY)?.closest('.hk-plot,.hk-cell')
  drag.over?.classList.remove('hovering')
  drag.over=el
  el?.classList.add('hovering')
 }
 listen(parcel,'pointermove',move)
 listen(parcel,'pointerup',event=>{
  if(!drag||event.pointerId!==drag.id)return
  move(event)
  const plot=drag.over
  finish()
  if(plot){
    const [act,value]=plot.dataset.act.split(':')
    if(act==='cell')putCell(value)
    else put(+value)
  }
 })
 for(const kind of ['pointercancel','lostpointercapture'])listen(parcel,kind,finish)
}
function mount(code){
 if(code==='play'&&s.city.lesson){
   draggable()
   const board=$('#localMap')
   resize(board,()=>fitNames(board))
 }
 if(code!=='collection'){
   listen($('#districtList'),'change',e=>{resetFeedback();districtChange(s,v,Number(e.target.value))})
   if(code==='atlas'||!s.city.lesson)cityMount(s,v)
 }
 if(code==='collection'){
   listen($('#keyPicker'),'change',e=>action('filter',e.target.value))
   const box=$('#keyScroll'),on=$('#keyScroll [aria-pressed="true"]')
   if(box&&on&&box.clientWidth&&on.offsetLeft-box.offsetLeft+on.offsetWidth>box.clientWidth)box.scrollLeft=on.offsetLeft-box.offsetLeft-4
 }
}
const links=[
 ['sourceData','https://data.gov.hk/en-data/dataset/hk-landsd-openmap-landsd-building'],
 ['sourceGeo','https://www.had.gov.hk/en/18_districts/my_map.htm'],
 ['sourceRoad','https://data.gov.hk/en-data/dataset/hk-td-tis_15-road-network-v2'],
 ['sourceLand','https://data.gov.hk/en-data/dataset/hk-pland-pland1-land-utilization-in-hong-kong-raster-grid'],
 ['sourceKey','https://www.landsd.gov.hk/doc/en/mapping/paper-map/legend/SM10C_Legend.pdf'],
 ['sourceGuide','https://www.edb.gov.hk/attachment/en/curriculum-development/cross-kla-studies/ph-primary/Primary%20Humanities%20Curriculum%20Framework_Eng.pdf#page=33'],
 ['sourceGrid','https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/applicable-to-secondary/moi/support-and-resources/experience-sharing-sessions/read-fair-2012/12-may-2012/presentation/8%20-%20prof%20evelyn%20man.pdf#page=11'],
 ['sourceHospital','https://www.ha.org.hk/visitor/ha_hosp_details.asp?Content_ID=235909&Lang=CHIB5'],
 ['sourcePolice','https://www.police.gov.hk/ppp_en/contact_us.html?st=headingThree'],
 ['sourceTerms','https://data.gov.hk/en/terms-and-conditions'],
]
run({
 start:'play',
 tabs:()=>[['play',t('play'),'CirclePlay'],['atlas',t('atlas'),'Compass'],['collection',t('collection'),'BookOpen']],
 render:key=>key==='collection'?album():key==='play'&&s.city.lesson?play():cityPage(s,v,key==='atlas',demo,living),
 before:setPage,mount,action,
 help:()=>({intro:t('helpIntro'),steps:[1,2,3].map(i=>[t('help'+i),t('teach'+i)]),
   limit:t('helpLimit'),extra:'<p>'+h('symbolNote')+' '+h('legendInfo')+'</p>',sources:links.map(([k,url])=>[t(k),url]),credit:t('sourceCredit')}),
 outputLabel:()=>t('savePicture'),
 output:()=>poster(s,page(),position(s),selected),
 reading:()=>evidence({...s,mode:page()},position(s),selected,related(),v.current),
 save:()=>s,
 validate:clean,
 load:(value,history)=>{
   if(!history){demo=false;living=false}
   s=value;v=view();focus=position(s);resetFeedback()
   chooseCard(focus,skyline(s,focus).at(-1)??siteIndex(s.jobs[focus]))
   return s.mode
 },
 reset:()=>{demo=false;living=false;s=initial();v=view();symbols=false;focus=home;chooseCard(home,1);resetFeedback()},
})
