// Close-ups are playful cutaways, not additional transport data. No clock,
// interval or browser object is serialised. A ferry crossing is one edit.
import {$, $$,esc,icon,listen,cleanup,show,touchWork,reduced} from '../shared/ui.js'
import {t,h} from './labels.js'
import {isPitch} from './life.js'
import {ferry} from './landmarks.js'
import {ink,g,rect,dot,ellipse,many,pen,path,glow,house,cloud,tree,miniLandmark,junk,star,peak,pennants,gulls,sparkBurst} from './city-art.js'
const white='#fffdeb',yellow='#ffcc3b',red='#ef5931',skin='#ffc28c'
const colours=['#f46742','#6494e8','#fac337','#36bf94','#d75588']
import {lanes,piers,ferryX,boarded,steer,crossing,settle,newFerry} from './crossing.js'
export {newFerry} from './crossing.js'
const ellipseShadow=(w=49)=>ellipse(0,2,w,8,'#153d5c45')
const lines=(d,colour='#fffbea',w=3)=>pen(d,colour,w)
function person(x,y,k,n,hero=false,kick=false){
 const c=colours[n%colours.length]
 const pose=hero&&!kick
 const arms=pose?'M-16-51L-27-60-34-76M13-53l25-13 7-14':'M-15-44l-12-8-9-16M15-44l12-8 10-17'
 const leg=kick?'M-12-29-19-8M8-29 35-19':'M-8-30-10-9M8-30 13-9'
 return g(x,y,k,ellipseShadow(29)+pen(leg,ink,15)+pen(leg,skin,10)+
  rect(kick?-30:-20,-10,25,11,5,c,ink,2)+rect(kick?27:5,kick?-26:-10,26,11,5,c,ink,2)+
  path('M-18-35H18L21-21L4-18 0-23-4-18-21-22Z','#315170',ink,2.5)+pen(arms,ink,13)+pen(arms,skin,8.5)+
  path('M-11-63L-25-54L-20-43-15-45-18-29Q0-24 18-29L15-45 20-43 26-55 10-63Z',c,ink,2.4)+
  star(1,-45,.74,white)+dot(-23,-79,7,skin,ink,2.5)+dot(24,-79,7,skin,ink,2.5)+
  ellipse(0,-81,26,26,skin,ink,2.2)+
  path('M-26-78Q-36-102-13-111 17-120 27-98L26-82Q17-86 11-98Q-1-84-20-87L-22-75Z','#2c4254',ink,2)+
  dot(-7,-80,2.7,ink)+dot(14,-80,2.7,ink)+ellipse(-13,-73,4,2.6,'#ff8d6d')+ellipse(18,-73,4,2.6,'#ff8d6d')+pen('M1-71q5 5 10-1',ink,2.3)+
  (hero?path('M-29-93Q-34-111-7-116Q18-120 25-101L39-99 34-93 8-97-10-97Z',yellow,ink,2.6)+pen('M-13-113Q0-108 1-97','#de6637',2.8):''))
}
export function horizon(dark){
 const sky=dark?['#142850','#804481']:['#8ddbf4','#ffedbb']
 const windows=dark?'#ffcd64':'#def4f2'
 const hue=dark?'#3d527c':'#78a8ba'
 const towers=many(26,i=>house(i*35-27,221,1.36+(i*19%12)*.108,i+4,dark,i%4!==2))
 const silhouette=path('M0 194Q37 105 121 116L205 84Q251 90 283 131Q302 118 310 88L353 67 377 76Q414 113 466 122Q544 105 581 136L684 95Q712 71 799 116L844 88V230H0Z',dark?'#354366':'#87c5b5')
 const iconic=path('M-33 0V-93L-1-147 31-113V0Z',hue,ink,2.8)+
   lines('M-1-147V-182M9-134V-174',ink,3.5)+
   lines('M-32-92L31-26M31-112L-32-32M-32-31L0 0 31-27M-30-92L31-112M-1-147V0',windows,2.6)
 const tower2=rect(-21,-153,42,158,4,hue,ink,2)+path('M-21-152L-16-169H16L21-152Z',windows,ink)+many(5,i=>lines(`M${-16+i*8}-148V0`,windows,2.2))
 return `<defs><linearGradient id="ct-sky-colour" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>`+
  rect(0,0,840,250,0,'url(#ct-sky-colour)')+dot(680,69,49,'#ffe6a34f')+dot(680,69,35,dark?'#fff1b2':'#ffe36d')+
  (dark?dot(695,57,31,'#554174')+many(18,j=>glow(94+j*41,13+(j*37)%62,.55+j%3*.25)):cloud(172,46,1.2)+cloud(505,42,.91))+
  silhouette+g(275,213,.97,iconic)+g(348,214,1.02,tower2)+g(478,214,.82,iconic)+
  towers+gulls(411,73,1.18)+gulls(603,37,.91)
}

const quay=(f,i)=>{
 const on=f.picked.includes(i)
 return g(piers[i],lanes[f.ports[i]],1,ellipseShadow(51)+
   rect(-49,10,98,11,4,'#9a572e',ink,2.6)+rect(-51,4,102,11,4,'#ffca6e',ink,2.6)+
   rect(-45,18,10,12,2,'#924e31',ink)+rect(31,18,10,12,2,'#924e31',ink)+
   `<g id="ct-passengers-${i}" opacity="${on?0:1}">${many(i+1,j=>person(-i*16+j*31,4,.46,i+j))}</g>`+
   `<g id="ct-picked-${i}" opacity="${on?1:0}">${star(0,-16,1.54)}</g>`)
}
function boat(f){
 const count=boarded(f)
 return `<g id="ct-ferry-boat" transform="translate(${ferryX(f.at)} ${lanes[f.lane]+18})">
 ${ellipseShadow(64)+lines('M-109 3h56M-92 11h36M-112 16h21',white,3.6)+ferry(0,0,1.63)}
 <g id="ct-deck">${many(6,j=>`<g opacity="${j<count?1:0}">${person(-39+j*15,-41,.233,j)}</g>`)}</g></g>`
}
function harbour(s,v){
 const f=v.sail,night=s.city.night,water=night?'#185477':'#219cc1'
 const lane=lanes.map((y,i)=>rect(0,y-66,840,132,0,i%2?'#ffffff14':'#ffffff05')+
  rect(0,y-66,840,132,0,'#83fff432','none',0,`id="ct-lane-${i}" opacity="${i===f.lane?1:0}"`)+
  lines(`M0 ${y-64}H840`,'#fffadfc2',2.5)+
  many(9,j=>pen(`M${j*100+(i*28)%42-40} ${y+52-(j*11+i*13)%89}q11-7 20 0t20 0`,'#ffffff5e',3))).join('')
 const streaks=many(22,j=>lines(`M${38*j} 226h21m-18 6h11`,night?'#ffe07880':'#d7faf765',2))
 return horizon(night)+miniLandmark(0,0,95,212,158,night)+miniLandmark(0,1,620,213,126,night)+
  miniLandmark(0,2,766,214,144,night)+rect(0,211,840,405,0,water)+lane+streaks+
  piers.map((_,i)=>quay(f,i)).join('')+boat(f)
}
const ballArt=kick=>kick?dot(0,0,20,white,ink,3)+path('M0-11 10-4 6 8-6 8-10-4Z',ink)+pen('M0-11v-8M10-4l9-4M-10-4l-9-4M6 8l8 7M-6 8l-8 7',ink,2.5):
 dot(0,0,20,'#ff893c',ink,3)+pen('M-19 0h38M0-19v38M-13-14Q2 0-13 14M13-14Q-2 0 13 14',ink,2.5)
function court(s,v){
 const night=s.city.night,hit=v.hit,shooting=hit!==null,kick=isPitch(v.current),start=kick?[235,434]:[226,297]
 const floor=kick?night?'#1f8568':'#73bf67':night?'#a76562':'#e6a36d'
 const paint=kick?night?'#18625f':'#4c9a60':night?'#216a78':'#399fa5'
 const net=kick?
   path('M604 434V260H747V427Z','#dcfff28a',white,6)+many(8,n=>pen('M'+(608+n*19)+' 263v162','#fffffacf',2.5))+
   many(9,n=>pen('M606 '+(265+n*19)+'h138','#fffffade',2.5)):
   pen('M700 427V216H665',ink,11)+rect(625,156,123,89,7,'#e8ede9',ink,5)+
   rect(652,185,70,48,2,'#f7fff2',red,5)+rect(677,355,45,82,7,'#427e9a',ink,3)+
   path('M589 235H661L648 289H600Z','#ffffffad',ink,2.8)+
   many(4,n=>pen(`M${590+n*15} 237l${Math.max(4,40-n*11)} 47M${657-n*15} 237l${-39+n*11} 48`,'#fffef3',3))+
   ellipse(624,232,39,7,'none',ink,9)+ellipse(624,232,39,7,'none',red,6)
 const layout=rect(0,295,840,315,0,floor)+rect(0,298,840,39,0,paint)+
  path('M531 339H840V489H526Q446 435 531 339Z',paint,white,4)+
  pen('M425 337Q279 409 427 489M55 492H840M36 334h800M70 334L5 494',white,4.1)+
  ellipse(531,408,65,44,'none',white,4)
 const groupFans=many(12,i=>g(47+67*i,286,1,`<g class="ct-fans" style="animation-delay:-${i%5*.13}s">${person(0,0,.58,i)}</g>`))
 const backdrop=horizon(night)+rect(0,200,840,111,0,night?'#396c73':'#6bb38e')+groupFans+
  rect(0,269,840,41,0,night?'#34557a':'#214f62')+many(7,i=>pennants(i*140,270,.86))+layout
 const arc=kick?'M235 434Q430 186 643 337':'M226 297Q453-52 624 232'
 const aim=pen(arc,'#fffceb',4,'stroke-dasharray="6 12" opacity=".78"')
 const fly=hit?(kick?arc+'Q706 321 695 425':arc+'Q620 264 625 304L634 438Q682 294 731 429'):
   kick?'M235 434Q443 104 602 241Q532 338 516 434':'M226 297Q448 39 578 233Q471 393 469 433'
 const end=hit?(kick?[695,425]:[731,429]):kick?[516,434]:[469,433]
 const ball=!shooting?g(...start,1,ballArt(kick)):reduced()?g(...end,1,ballArt(kick)):
  `<g>${ballArt(kick)}<animateMotion path="${fly}" dur="1.19s" fill="freeze" calcMode="paced"/></g>`
 return backdrop+aim+net+person(166,450,1.49,0,true,kick)+ball+
    (hit?g(625,235,1.5,sparkBurst(0,0,1.1)): '')+rect(0,508,840,105,0,night?'#12283c':'#134b54')
}
export function arcadeStage(s,v,atlas){
 const water=!!v.sail,f=v.sail,inside=water?harbour(s,v):court(s,v)
 const hit=v.hit===null?'ctAim':v.hit?'ctGoal':'ctTryShot'
 const count=water?boarded(f):s.city.baskets
 const tips=water?(f.done?'ctFinishRide':f.at?'ctSteer':'ctStartRide'):hit
 const meter=water?lanes.map((y,i)=>`<button type="button" data-act="lane:${i}" class="ct-channel" style="top:${(y-66)/6.12}%" aria-label="${h('ctLane',{n:i+1})}"></button>`).join(''):
  `<button type="button" class="ct-courtTap" data-act="operate" aria-label="${h(isPitch(v.current)?'kick':'shoot')}">
   <span class="ct-aim"><span class="ct-meter"><span></span><b id="ctBall"></b></span></span>
  </button>`
 return `<div class="ct-board ct-arcade ${water?'ct-harbour':'ct-court'}" id="${atlas?'islands':'streetMap'}">
  <svg xmlns="http://www.w3.org/2000/svg" class="ct-art" aria-hidden="true" viewBox="0 0 840 612" stroke-linecap="round" stroke-linejoin="round">${inside}</svg>
  ${meter}
  <div class="ct-hud"><strong id="ctFeedback" role="status">${h(tips)}</strong><b id="ctPoints">${water?h('ctRiders',{n:count}):h('ctScore',{n:count})}</b></div>
 </div>`
}
export function ferryInteraction(s,v,key,n){
 const f=v.sail
 if(!f)return false
 if(key==='operate'&&f.done){v.sail=newFerry(f.round+1);show();return true}
 if(f.done)return key==='lane'
 if(key==='operate'&&!reduced()){f.paused=!f.paused;show();return true}
 if(key==='lane'||key==='operate'){
   steer(f,key==='lane'?n:f.lane,reduced())
   if(f.done)finishCrossing(s,f)
   if(reduced()||!v.sync)show()
   else v.sync()
   return true
 }
 return false
}
function finishCrossing(s,f){
 if(settle(s,f))touchWork()
}
export function sailing(s,v){
 const f=v.sail
 if(!f)return
 const craft=$('#ct-ferry-boat')
 if(!craft)return
 const draw=()=>{
   craft.setAttribute('transform',`translate(${ferryX(f.at)} ${lanes[f.lane]+18})`)
   lanes.forEach((_,n)=>{
     const on=f.picked.includes(n)
     $('#ct-lane-'+n).setAttribute('opacity',n===f.lane?1:0)
     $('#ct-passengers-'+n).setAttribute('opacity',on?0:1)
     $('#ct-picked-'+n).setAttribute('opacity',on?1:0)
   })
   $$('#ct-deck>g').forEach((node,i)=>node.setAttribute('opacity',i<boarded(f)?1:0))
   $('#ctPoints').textContent=t('ctRiders',{n:boarded(f)})
   $('#ctFeedback').textContent=t(f.done?'ctFinishRide':f.at?'ctSteer':'ctStartRide')
   const op=$('.ct-playground [data-act=operate] span')
   if(op&&!reduced())op.textContent=t(f.done?'ctSailAgain':f.paused?'playpier':'ctPause')
 }
 let raf,last=performance.now(),flag=f.passed
 const tick=now=>{
   if(!craft.isConnected)return
   const dt=Math.min(Math.max(0,now-last),110)
   last=now
   if(f.paused||f.done){raf=0;return}
   if(document.hidden||document.querySelector('dialog[open]')){raf=requestAnimationFrame(tick);return}
   crossing(f,f.at+dt/9800)
   if(f.done){finishCrossing(s,f);show();return}
   craft.setAttribute('transform',`translate(${ferryX(f.at)} ${lanes[f.lane]+18})`)
   if(f.passed!==flag){flag=f.passed;draw()}
   raf=requestAnimationFrame(tick)
 }
 const wake=()=>{
   if(reduced()||f.paused||f.done||raf)return
   last=performance.now()
   raf=requestAnimationFrame(tick)
 }
 v.sync=()=>{draw();wake()}
 wake()
 listen(document,'keydown',e=>{
   if(f.done||e.target.closest('select,textarea,input,dialog')||!['ArrowUp','ArrowDown'].includes(e.key)||document.querySelector('dialog[open]'))return
   e.preventDefault()
   ferryInteraction(s,v,'lane',Math.max(0,Math.min(2,f.lane+(e.key==='ArrowUp'?-1:1))))
 })
 cleanup(()=>{delete v.sync;if(raf)cancelAnimationFrame(raf)})
}
