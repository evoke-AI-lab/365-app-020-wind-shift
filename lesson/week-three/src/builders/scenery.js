// Bundled geographic layers are drawn north-up. Perspective belongs only
// to the tiny paper houses and scenery above the unmodified street data.
import {maps,overview} from './model.js'
import {en,esc} from '../shared/ui.js'
import {t} from './labels.js'
import {tree,ferry} from './landmarks.js'
import {ink,g,many,craft,path,pen,rect,dot,ellipse,gulls,cloud,glow,junk,house,grove,peak,carnival,vehicle,miniLandmark} from './city-art.js'
const cell=(id,geometry,style)=>`<use href="#${id}" xlink:href="#${id}" ${geometry} ${style}/>`
const print=(x,y,text,size,colour,stroke,attrs='')=>`<text x="${x}" y="${y}" font-family="ui-rounded,system-ui,sans-serif" text-anchor="middle" font-size="${size}" font-weight="810" fill="${colour}" stroke="${stroke}" stroke-width="${size*.24}" paint-order="stroke" stroke-linejoin="round" ${attrs}>${esc(text)}</text>`
function sea(id,dark){
 const water=dark?['#163659','#235881','#163b64']:['#80dfdd','#48c2d2','#269cc3']
 const light=dark?'#8fdef588':'#dbfff6'
 return `<defs>
 <linearGradient id="${id}ocean" x2=".4" y2="1"><stop stop-color="${water[0]}"/><stop offset=".53" stop-color="${water[1]}"/><stop offset="1" stop-color="${water[2]}"/></linearGradient>
 <pattern id="${id}swell" width="144" height="110" patternUnits="userSpaceOnUse"><g opacity=".63">
 ${pen('M22 17q6-5 12 0t12 0t12 0M97 58q7-5 14 0t14 0M11 86h7m6 0h18M107 26h11',light,2.5)}
 ${pen('M37 21h10M42 70h13M72 83h9M102 66h15','#1768893b',2.4)}
 ${glow(87,14,.56)}
 </g></pattern></defs>
 ${rect(-298,-70,1600,890,0,'url(#'+id+'ocean)')+rect(-298,-70,1600,890,0,'url(#'+id+'swell)')}`
}
function shore(id,land,dark,global){
 const sand=dark?'#52698a':global?'#f5e5ae':'#f7e6b8'
 const greens=dark?['#336f79','#235965','#194666','#3c727a']:global?
   ['#a7d969','#6dc177','#6dcdd1','#98d87d']:['#bbe793','#76cc8b','#53bfd8','#a9e682']
 const palette=dark?['#244368','#367796','#a5d6d0','#214d69','#c9b391']:['#1787ae','#9ef1dc','#fff7cd','#237578','#dfb865']
 const layer=(stroke,w,y,c='none',attrs='')=>cell(id+'coast',`transform="translate(0 ${y})"`,`fill="${c}" stroke="${stroke}" stroke-width="${w}" ${attrs}`)
 return `<defs><path id="${id}coast" d="${land[0]}" fill-rule="evenodd"/></defs>`+
   layer(palette[0],8,9,palette[0],'opacity=".65"')+layer(palette[1],17,0)+layer(palette[2],10,0)+
   layer(palette[3],3,6,palette[3])+layer(palette[4],2,4,palette[4])+layer(palette[3],1.7,0,sand)+
   land.slice(1).map((a,i)=>a?path(a,greens[i],'none',0,'fill-rule="evenodd"'):'').join('')
}
const roadScene=(m,id,dark)=>{
 const roofs=dark?['#7991a8','#6085a0','#647695']:['#fff8d9','#d6e4d2','#fdd7a8']
 const outline=dark?'#284968':'#af9776',wall=dark?'#394f76':'#e8b589'
 const lights=dark?'#fcd777':'#fffef0'
 return m.buildings.map((shape,i)=>{
  const key=id+'roof'+i,drop=[5,10,15][i]
  const roof=(shift,fill,stroke,w=1,other='')=>cell(key,`transform="translate(0 ${shift})"`,`fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${other}`)
  return `<defs><path id="${key}" d="${shape}"/></defs>`+
   roof(5,'#4555502b','none')+roof(0,wall,outline,1.4)+roof(-drop/3,'none',lights,1.7,'stroke-dasharray="3 6"')+
   roof(-drop*.6,'none',outline,1)+roof(-drop,roofs[i],outline,1.6)+roof(1.8-drop,'none',dark?'#a7bcdc':'#fffaf0',1.2)
 }).join('')+m.paths.map((d,i)=>pen(d,dark?'#416380':'#d2b182',[7,13,20][i])).join('')+
  m.paths.map((d,i)=>pen(d,dark?['#859db1','#adc5c7','#e9ab67'][i]:['#fffdf0','#fffff4','#ffd072'][i],[5,10,17][i])).join('')+
  m.paths.slice(2).map(d=>pen(d,'#fffcde',2,'stroke-dasharray="8 9"')).join('')
}
function animatedCar(m,d,id,dark){
 const paths=m.paths.flatMap(a=>a.split('M').filter(Boolean).map(v=>'M'+v)).sort((a,b)=>b.length-a.length)
 // Use the actual polylines, including bends. The vehicle is ornamental, not a transport service.
 const usable=[]
 for(const p of paths){
  const coords=[...p.matchAll(/(-?\d+),(-?\d+)/g)].map(m=>[Number(m[1]),Number(m[2])])
  const [start,end]=[coords[0],coords.at(-1)]
  if(!start||Math.hypot(end[0]-start[0],end[1]-start[1])<120)continue
  if(usable.some(({start:q})=>Math.hypot(start[0]-q[0],start[1]-q[1])<87))continue
  usable.push({p,start});if(usable.length===3)break
 }
 return usable.map(({p},n)=>{
  const c=dark?'#ffdb80':['#ef573f','#309d84','#4177b8'][n]
  const miniature=rect(-12,-5,24,10,3,c,ink,1.5)+rect(4,-4,4,8,1,'#a5e6ec')+rect(-9,-4,4,8,1,'#a5e6ec')+rect(-3,-3,5,6,1,'#fffedc')
  return `<g class="ct-traffic">${miniature}<animateMotion rotate="auto" dur="${6+n*1.9}s" path="${p}" repeatCount="indefinite" begin="-${2*n+1}s"/></g>`
 }).join('')
}
export function streetScene(d,dark,id='walk',still=false,hasPier=false,footways=''){
 const m=maps[d],inkText=dark?'#ecf0ff':'#59574e',edge=dark?'#425073':'#fffcea'
 const boats=d===0?(hasPier?'':junk(741,507,.9,dark)+g(544,490,1,`<g class="ct-ferry">${ferry(0,0,1.16)}</g>`))+gulls(367,451,1)+
   print(428,535,t('harbour'),en()?17:19,dark?'#d7fcff':'#146079',dark?'#285a85':'#86ddd9','letter-spacing="2"'):
   m.water.filter(([x,y])=>x>55&&y>55&&x<795&&y<535).slice(0,2).map(([x,y],i)=>i?gulls(x,y,.85):glow(x,y,1.2)).join('')
 const facades=d===0?many(3,n=>house(171+27*n,64+n%3*10,.82,n,dark,true))+grove(394,53,3,dark)+many(4,n=>house(684+n*30,69+n%2*12,1,n+1,dark,true)):''
 const limbs=m.trees.filter(([x,y])=>m.xy.every(([a,b])=>Math.hypot(a-x,b-y)>64)).map(([x,y],i)=>
  tree(x,y,.81+i%3*.15,i%3===1)+(dark&&i%2?glow(x-3,y-18,.86):'')).join('')
 const labels=d===0?
  print(452,213,t('salisbury'),en()?16:18,inkText,edge,'transform="rotate(-5 452 213)"')+
  print(299,98,t('canton'),en()?16:18,inkText,edge,'transform="rotate(80 299 98)"'):''
 return sea(id,dark)+shore(id,m.land,dark,false)+roadScene(m,id,dark)+
  (still?'':animatedCar(m,d,id,dark))+limbs+facades+footways+labels+boats
}
const colours=(night)=>night?['#ffea9f','#1d3b59']:['#225d50','#fffce0']
function distance([x,y],[a,b]){return Math.hypot(a-x,b-y)}
const peaks=[[438,228,1.4],[392,270,1.04],[669,54,1.4],[641,77,.95],[718,217,1.1],[785,268,.86],[685,408,.82],[319,201,1],[268,263,.8],[205,531,1.4],[123,576,.68],[577,523,.7],[287,319,.74],[385,165,.72],[584,80,.85],[372,83,.82],[62,563,.79]]
const grovePoints=[[287,256],[306,248],[330,230],[430,202],[478,245],[697,255],[727,269],[778,289],[223,225],[237,320],[307,365],[428,265],[383,302],[230,487],[179,535],[166,546],[278,467],[120,554],[285,161],[389,128],[636,115],[626,102],[753,344],[649,213],[307,182],[541,293],[589,541],[486,358],[474,520]]
const skylinePoints=[[475,462],[503,426],[594,398],[604,422],[471,475],[561,472],[288,126],[248,212],[427,294],[464,337],[519,370],[605,375],[665,286],[178,495],[471,98],[374,196],[638,500]]
const texture=new Map()
export function harbourScene(dark,id='world'){
 const key=id+dark
 if(texture.has(key))return texture.get(key)
 const palette=colours(dark)
 const label=(x,y,key,s)=>print(x,y,t(key),en()?s*.91:s,...palette,'letter-spacing="1.5"')
 const land=sea(id,dark)+shore(id,overview,dark,true)
 const buildings=skylinePoints.map(([x,y],j)=>many(4,n=>house(x-21+n*10,y+(n*29)%9,.43+j%3*.08,j*3+n,dark,n%3!==0))).join('')
 const trees=grovePoints.map(([x,y],n)=>grove(x,y,n,dark)).join('')
 const landscape=peaks.map(([x,y,k])=>peak(x,y,k,dark)).join('')
 const sail=`<g class="ct-sail">${junk(776,570,1.08,dark)}</g>`+
   `<g class="ct-sail-back">${ferry(346,573,.86)}</g>`+ferry(59,323,.66)+ferry(226,390,.52)+
   junk(906,247,.61,dark)+junk(171,651,.77,dark)+ferry(670,619,.48)+
   gulls(96,153,1.14)+gulls(845,497,.98)+gulls(319,612,.88)+gulls(108,386,.63)
 const coast=`<g stroke-linejoin="round" stroke-linecap="round">${land}${trees}${landscape}${buildings}${sail}</g>`
 texture.set(key,coast)
 return coast
}
export function regionNames(dark,narrow=false){
 const palette=colours(dark)
 // Place names sit in gaps shared by all growth stages. On small screens
 // the words need more room in map units to stay legible.
 const label=(x,y,key,s)=>print(x,y,t(key),en()?s*.91:s,...palette,'letter-spacing="1" data-region="'+key+'"')
 return narrow?
   label(197,522,'lantau',33)+label(392,222,'region2',33)+label(711,426,'region1',32)+label(550,579,'hkShort',32):
   label(213,518,'lantau',20)+label(398,204,'region2',20)+label(680,421,'region1',20)+label(589,559,'hkShort',19)
}
export function weatherArt(dark){
 const soft=cloud(-2,254,1.1)+cloud(751,87,1.03)+cloud(939,414,.86)+cloud(95,653,.84)
 const sun=dark?dot(858,63,37,'#196286')+dot(858,63,24,'#ffecb5')+dot(869,55,21,'#21577c')+
   many(9,i=>glow(767+i*20,27+i*13%72,.51+(i%3)/4)):
   dot(858,63,47,'#ffe69145')+dot(858,63,36,'#ffeaad6e')+dot(858,63,28,'#ffdb66','#fff1ba',4)
 return `<g opacity="${dark?.45:.96}">${soft}</g>`+sun
}
// A separate illustrated surround fills wide classroom displays. Its frame
// keeps the skyline and the toy harbour outside the geographic viewport.
export function surround(night){
 const key='surround-'+night
 if(texture.has(key))return texture.get(key)
 const pale=night?'#6784ad':'#98d4bf',hue=night?'#284e72':'#6ab6a0'
 const bg=night?['#142d52','#48567d','#764676']:['#a0dcea','#d5f2eb','#ffdf9c']
 const water=night?'#224b6e':'#7acece'
 const ridge=path('M-1 416Q32 411 61 372Q74 363 88 376Q162 259 204 347L359 485H1131L1292 350Q1344 282 1380 340L1453 383V562H-1Z',pale)+
   path('M-6 430Q35 354 75 415L153 370 181 421 230 381 347 542H1149L1254 366Q1302 416 1349 372L1450 442V570H-5Z',hue)
 const buildings=many(2,b=>g(b?1160:0,0,1,many(10,i=>house(i*35-22,539-(i*17%27),1.46+(i*11%10)*.144,i+b*9,night,i%3!==0))))
 const panel=`<defs><linearGradient id="ctViewSky" x2="0" y2="1">
 <stop stop-color="${bg[0]}"/><stop offset=".64" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/></linearGradient></defs>`+
  rect(0,0,1440,640,0,'url(#ctViewSky)')+ridge+buildings+
  g(140,540,2.15,carnival(0,-8,1.38,night))+rect(0,541,1440,220,0,water)+
  many(2,b=>many(48,i=>pen(`M${b*1150+(i*43%328)} ${548+(i*59)%212}h${18+i%11}`,night?'#f9d78559':'#fffbd690',2.6)))+
  g(0,0,1,`<g class="ct-sail-back">${ferry(145,660,2.46)}</g>`)+
  g(0,0,1,`<g class="ct-sail">${junk(1300,629,2.35,night)}</g>`)+gulls(199,315,1.61)+gulls(1277,353,1.34)+
  cloud(26,230,1.81)+cloud(213,148,1.59)+cloud(1325,290,1.09)+
  pen('M-15 268Q132 348 176 247T61 232Q73 278 153 232',night?'#fbcd8399':'#fffcec',4.4,'stroke-dasharray="11 18"')+
  g(165,219,1.51,`<g class="ct-drift">${craft('biplane')}</g>`)+
  g(1300,191,2.38,`<g class="ct-cloud">${craft('balloon')}</g>`)+
  (night?many(14,i=>glow(55+i%2*1190+i*61%105,53+(i*39)%192,.64+i%5*.36)):'')
 const content=`<svg class="ct-panorama" aria-hidden="true" viewBox="0 0 1440 750" preserveAspectRatio="xMidYMax slice" stroke-linecap="round" stroke-linejoin="round">${panel}</svg>`
 texture.set(key,content)
 return content
}
