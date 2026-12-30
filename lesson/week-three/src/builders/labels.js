import {tx,en,esc} from '../shared/ui.js'
import {gridded,areas,street,direction,clearDirection,address,region,skyline,siteOf,inTown,builtNow,active,siteIndex} from './model.js'
import {mapWords} from '../../../../lib/i18n.ts'
export const t=(k,vars={})=>tx(k).replace(/\{(\w+)\}/g,(_,m)=>vars[m]??'')
export const h=(k,vars)=>esc(t(k,vars))
export const lang=pair=>pair[Number(en())]
export const district=d=>lang(areas[d].district)
export const area=d=>lang(areas[d].area)
export const shortDistrict=d=>district(d).replace(/ District$/,'')
export const name=(d,i)=>areas[d].places[i][en()?'en':'zh']
export const origin=d=>d===0?t('refClock'):name(d,0)
export const road=(d,i)=>lang(street(d,i).name)
export const group=d=>t('region'+region(d))
export const classOf=(d,i)=>areas[d].places[i].kind
const proper=k=>k[0].toUpperCase()+k.slice(1)
export const use=key=>t('use'+proper(key))
export const purpose=(d,i)=>{
  const k='special'+d+'x'+i
  return t(Object.hasOwn(mapWords,k)?k:'purpose'+proper(classOf(d,i)))
}
export const shortCompass=(dir)=>en()?({north:'N',east:'E',south:'S',west:'W'})[dir]:t(dir)
export const siteFact=(d,i)=>t('readSite',{name:name(d,i),from:origin(d),dir:t(direction(d,i)).toLowerCase(),ref:address(d,i)})
export const evidence=(s,focus,card,other,current)=>{
 const d=s.district,j=active(s),i=siteIndex(j)
 if(s.mode==='play'&&!s.city.lesson){
   const sites=skyline(s,focus)
   const [p,a]=current!=null?siteOf(current):[focus,sites.at(-1)]
   if(!a||!inTown(s,p,a))return t('ctReadStart',{area:area(focus),district:district(focus)})
   return t('ctSiteNote',{area:area(p),name:name(p,a),kind:t(classOf(p,a)),ref:address(p,a)})
 }
 if(s.mode==='atlas'){
   if(s.city.route.length){
     const r=s.city.route
     return t(r.length===1?'ctReadLoop':r.length===2?'ctReadTour':'ctReadCircle',{first:name(...siteOf(r[0])),last:name(...siteOf(r.at(-1))),n:r.length})
   }
   return t('readCity',{area:area(focus),district:district(focus),region:group(focus)})+' '+t('builtCount',{n:skyline(s,focus).length,total:3})
 }
 if(s.mode==='collection'){
   const [a,b]=card
   const main=name(a,b),kind=t(classOf(a,b))
   return (other?t('readAlbum',{kind,name:main,other:name(...other)}):t('joinKey',{kind,name:main}))+' '+t('landmarkFact',{name:main,district:district(a)})+(inTown(s,a,b)?' '+t('mapTitle',{area:area(a)})+' · '+address(a,b):'')
 }
 const ref=address(d,i)
 const params={area:area(d),name:name(d,i),kind:t(classOf(d,i)),ref,e:ref.slice(0,2),n:ref.slice(2)}
 if(j.stage==='quiz'||j.stage==='place'&&j.trace>0)return [t('readPending',params),j.trace?t(j.trace===1?'readPartial':'readJoined',params):''].join(en()?' ':'').trim()
 if(!builtNow(j).includes(i))return t(j.stage==='pick'?'readEmpty':'readPlot',params)
 const location=clearDirection(d,i)?t('answerCompass',{from:origin(d),dir:t(direction(d,i))}):t('near',{street:road(d,i)})
 // The classroom response field holds 240 characters. Leave space for the
 // pupil's own words and both introductory observations in either language.
 return [t('readName',params),t('readJoined',params),...(!gridded(d,j)?[location]:[])].join(' ')
}
