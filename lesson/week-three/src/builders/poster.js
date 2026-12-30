import {worldArt,streetArt} from './world.js'
import {camera} from './districts.js'
import {path,g,many,craft,dot} from './city-art.js'
import {en,esc} from '../shared/ui.js'
import {inTown,skyline,placed,finished,address,idOf,siteOf,clearDirection,direction} from './model.js'
import {drawing,northStar} from './charts.js'
import {name,area,origin,district,classOf,t,road} from './labels.js'
import {building} from './landmarks.js'
import {keyArt,colour} from './symbols.js'

const ink='#193e47'
const text=(x,y,label,size=26,c=ink,weight=650)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="${weight}" fill="${c}">${esc(label)}</text>`
const box=(x,y,w,h,fill='#fffef6',r=25)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const group=(x,y,scale,body)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`
const place=(svg,x,y,w)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `)
function wrap(x,y,value,font,w){
 const chunks=en()?value.split(' '):[...value],glue=en()?' ':''
 let part='',lines=[]
 for(const piece of chunks){
   const next=part?part+glue+piece:piece
   if(part&&next.length*font*(en()?.57:1)>w){lines.push(part);part=piece}
   else part=next
 }
 lines.push(part)
 return lines.map((line,n)=>text(x,y+n*font*1.24,line,font)).join('')
}
function card(s,d,i,y){
 const done=inTown(s,d,i)
 const k=classOf(d,i)
 const stamp=group(1147,y+21,.85,building(d,i))
 const lower=done?address(d,i)+'  ·  '+(clearDirection(d,i)?t(direction(d,i)):t('near',{street:road(d,i)})):t('todo')
 const symbol=place(keyArt(k),1311,y+31,37)
 return box(1138,y,518,213,done?'#f5fff3':'#fff9e8')+
    `<g opacity="${done?1:.4}">${stamp}</g>`+symbol+
    text(1361,y+58,t(k),24,colour(k),800)+wrap(1311,y+99,name(d,i),24,323)+
    text(1177,y+184,lower,22,'#46635e')
}
function studyCard(s,d){
 const header=text(68,78,'DD365   /   020     ·     '+t('placeTitle'),28,'#c4eae1')+
    text(66,154,t('mapTitle',{area:area(d)}),54,'white',800)+
    text(1190,87,t('builtCount',{n:placed(s),total:54}),39,'#ffe49c',820)+
    text(1190,140,t('districtComplete',{n:finished(s)}),28,'#fbf9e3')
 const art=`<svg x="52" y="292" width="1052" height="701" viewBox="-54 -5 908 611">${drawing(s,d)}</svg>`
 return box(0,0,1720,1260,'#f2efd9',0)+box(0,0,1720,202,'#114f53',0)+header+
    box(36,230,1084,880)+art+place(northStar(),63,313,101)+
    wrap(71,1064,t('printGrid',{name:name(d,0),ref:address(d,0)}),23,1010)+
    text(1150,279,district(d),30,ink,800)+text(1150,324,area(d),25,'#497065')+
    [1,2,3].map((i,j)=>card(s,d,i,361+j*241)).join('')+
    text(58,1170,t('mapFoot'),24,'#38565d')+text(58,1215,t('sourceCredit'),21,'#38565d')
}
function strip(ids,x,y,w){
 const step=w/ids.length
 const size=ids.length>4?20:22
 return ids.map((id,j)=>{
   const [a,b]=siteOf(id)
   const stamp=group(step*.5-49,-9,.56,building(a,b))
   const label=en()?name(a,b).split(' '):[...name(a,b)],space=en()?' ':''
   const groups=['']
   for (const word of label){
    const next=groups.at(-1)?groups.at(-1)+space+word:word
    if(groups.at(-1)&&next.length*size*(en()?.55:1)>step-7)groups.push(word)
    else groups[groups.length-1]=next
   }
   const words=groups.map((v,index)=>`<text x="${step/2}" y="${93+index*23}" text-anchor="middle" font-size="${size}" fill="${ink}" font-weight="700" font-family="system-ui,sans-serif">${esc(v)}</text>`).join('')
   return group(x+step*j,y,1,stamp+words+dot(step*.5-59,24,15,'#d25537')+text(step*.5-65,31,String(j+1),20,'white',800))
 }).join('')
}
function postcard(s,world,d){
 const c=s.city,night=c.night,frame=camera(d,0,false)
 const sky=night?'#172f50':'#11877c',fill='#fffbea'
 frame.box=[-215,-25,1390,750]
 const art=world?worldArt(s,{current:null,pop:-1,playing:false},frame,'post',true):streetArt(s,d,{current:null,pop:-1,playing:false},'post',true)
 const layout=world?`<svg x="0" y="122" width="1720" height="929" viewBox="-215 -25 1390 750">${art}</svg>`:
   `<svg x="33" y="122" width="1374" height="916" viewBox="0 0 840 560">${art}</svg>`+
   [1,2,3].map(i=>{
     const own=inTown(s,d,i),j=i-1
     return box(1434,123+305*j,246,286,own?'#e4efdf':'#efe9d9',8)+
      `<g opacity="${own?1:.32}">${group(1452,134+j*305,1.13,building(d,i))}</g>`+
      wrap(1453,324+305*j,name(d,i),21,211)+text(1453,388+j*305,own?address(d,i):t('todo'),19,ink)
   }).join('')
 const banner=world?t(night?'ctNightView':'ctDayView'):area(d)
 const title=text(52,88,banner,51,fill,840)
 const stats=text(900,83,t('builtCount',{n:placed(s),total:54})+'   ·   '+t('districtComplete',{n:finished(s)}),29,fill,720)
 const paper=box(0,0,1720,1260,fill,0)+box(0,0,1720,122,sky,0)
 const tickets=many(31,i=>path(`M${55*i} 0h28l-7 13h-28Z`,i%2?'#ed7251':'#fff1b8'))
 const selected=skyline(s,d).map(i=>idOf(d,i))
 const stops=world&&c.route.length?c.route:selected
 const caption=world&&c.route.length?t('ctJourney')+' · '+t(c.craft):t('ctSkyline')
 const note=world?t('ctModelNote'):t('mapFoot')
 const footer=stops.length?strip(stops,332,1050,1350):group(338,1074,.75,building(d,0))+text(499,1138,name(d,0),29)
 return paper+tickets+title+stats+layout+g(1590,66,1.23,craft(c.craft))+text(43,1107,caption,25,sky,780)+text(43,1150,'DD365   /   020',24,ink,730)+footer+
  text(41,1232,note+'   ·   '+t('mapCredits'),21,ink,620)
}
export async function poster(state,mode,focus,selected){
 const s=structuredClone(state)
 const canvas=document.createElement('canvas')
 canvas.width=1720;canvas.height=1260
 const teaching=mode==='collection'||mode==='play'&&s.city.lesson
 const interior=teaching?studyCard(s,mode==='collection'?selected[0]:s.district):postcard(s,mode==='atlas',focus)
 const sheet=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1720" height="1260" stroke-linecap="round" stroke-linejoin="round">${interior}</svg>`
 const image=new Image()
 const loaded=new Promise((ok,fail)=>{image.onload=ok;image.onerror=fail})
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sheet)
 await loaded
 canvas.getContext('2d').drawImage(image,0,0)
 return canvas
}
