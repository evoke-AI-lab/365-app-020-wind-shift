// Original miniature scenery. All measurements are drawing units. These are
// toy pieces and background scenery. Only the site dots are map coordinates.
import {tree,ferry,building} from './landmarks.js'
import {siteOf,siteKind,areas,idOf} from './model.js'
export const ink='#194757'
export const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const g=(x,y,k,body,attrs='')=>`<g transform="translate(${x} ${y}) scale(${k})" ${attrs}>${body}</g>`
export const path=(d,f='none',s='none',w=1.8,attrs='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${attrs}/>`
export const pen=(d,s=ink,w=2,extra='')=>path(d,'none',s,w,extra)
export const ellipse=(x,y,rx,ry,c,st='none',w=1.8,attrs='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${st}" stroke-width="${w}" ${attrs}/>`
export const dot=(x,y,r,c,st='none',w=1.8,attrs='')=>ellipse(x,y,r,r,c,st,w,attrs)
export const rect=(x,y,w,h,r,c,s='none',sw=1.8,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}" ${attrs}/>`
export const art=(w,h,body,cls='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true" class="${cls}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
const cream='#fff7d9', white='#fffdf2', orange='#f7773d',red='#e14b35',mint='#38b996',honey='#ffc942'
export const star=(x,y,k=1,colour=honey)=>g(x,y,k,path('M0-13 3-4 11-3 5 3 7 11 0 7-7 11-5 3-11-3-3-4Z',colour,'#9c581c',1.8))
const motion=(kind,body,attrs='')=>`<g class="ct-${kind}" ${attrs}>${body}</g>`
export const glow=(x,y,r=1)=>g(x,y,r,path('M0 -9Q1-1 8 0 1 1 0 9-1 1-8 0-1-1 0-9Z','#fff6b1'))
export const gulls=(x,y,k=1)=>g(x,y,k,motion('gulls',pen('M-24 1q6-5 13 3q1-8 11-7M-9-10q3-4 8 1q2-5 7-5M12 8q4-9 13-2q1-9 10-10','#245969',2.5)))
export const cloud=(x,y,k=1)=>g(x,y,k,motion('cloud',path('M-38 6Q-43-4-30-6Q-27-18-12-11Q4-38 20-11Q34-13 35-3Q50 3 41 7Z','#fffef0b3')+pen('M-28 13h34m9 0h11','#fffdf188',3)))
export function craft(type,angle=1){
 const plane=path('M-22 1Q-33-21-39-16L-37 3-27 7H26Q35 6 36 0Q36-8 23-11L-9-5Z','#fff2bc',ink,2)+
  path('M-8-5L12-28H0L-23-2Z',orange,ink)+path('M-33 0Q-10 10 32-3V4Q24 10-24 8Z',orange,ink)+
  path('M1 1-15 21H-2L19 2Z',orange,ink)+rect(9,-11,14,7,3,'#6ed7e7',ink)+
  rect(31,-8,7,14,2,red,ink)+dot(41,0,4,honey,ink)+motion('prop',ellipse(41,0,2.8,16,'#ffffff96',ink,1))+star(-19,0,.47)
 const blimp=path('M-28-9-38-20-46-19-41-2-46 11-36 12-25 2Z',orange,ink)+
  rect(-13,10,27,12,4,cream,ink)+ellipse(0,-4,38,21,honey,ink,2.6)+path('M-37-3Q-7-18 37-4-3 10-37-3Z',orange,ink,1.6)+
  pen('M-21-14Q-9-22 13-18',cream,3)+pen('M-7 14v5M0 14v5M7 14v5',ink,2)+star(9,-5,.8)
 const balloon=pen('M-12 10l6 11h12l6-11M0 10v11',ink,2)+rect(-8,20,16,11,3,'#d88b4b',ink,2)+
  path('M-8 14Q-36-8-18-28Q-1-45 18-28Q36-8 8 14Z','#fff2c1',ink,2.6)+
  path('M-8 14Q-26-15-8-34Q0-38 8-34Q26-12 8 14L3 14Q10-17 0-35Q-10-17-3 14Z','#ff7542')+
  path('M-25-11Q-4-3 25-11L23-3Q-2 5-23-3Z','#e34936')+star(0,-7,.73)+rect(-10,12,20,5,1,honey,ink)
 return `<g transform="scale(${type==='balloon'?1:angle} 1)" stroke-linejoin="round" stroke-linecap="round">${type==='biplane'?plane:type==='airship'?blimp:balloon}</g>`
}
export const craftPicture=type=>art(94,82,g(47,43,1,craft(type)))
export function junk(x,y,k=1,night=false){
 return g(x,y,k,ellipse(0,1,55,8,'#063d5330')+motion('drift',
   pen('M-26-40V-7M4-79V-7M27-50V-7','#714329',3.3)+
   path('M-28-44Q-41-30-38-18L-16-16Q-23-32-23-41Z','#ef7742','#8b382a')+
   path('M4-79Q-24-50-13-22L23-17Q13-41 17-63Z','#ec4c33','#9a342a',2)+
   pen('M-9-58L16-55M-14-46 16-43M-15-34 19-30','#952b27',1.8)+
   path('M29-55Q22-38 25-22L43-18Q36-37 40-45Z',orange,'#8b382a')+
   pen('M27-43 39-39M25-34 40-30M-34-33-21-31M-38-25-19-23','#993324',1.5)+
   path('M-49-16Q-5-4 50-16L40-2Q12 6-38 0Z','#884425',ink,2.6)+
   pen('M-40-10Q5-1 45-10',honey,2.2)+
   many(6,i=>dot(-29+12*i,-15,2,night?honey:white))+
   pen('M-60 4Q-43 10-29 5M-23 6H8M16 5h24M-24 12h29','#edffed',3)))
}
const roof=['#e77f46','#efbb57','#71afba','#75bf94','#f89c7c']
export function house(x,y,k=1,n=0,night=false,tall=false){
 const h=tall?33+7*(n%4):12+n%4*3,w=tall?16:20,f=night?'#5475a1':n%2?'#fff1cd':'#fffbde',side=night?'#25456a':'#afcdbe',edge=night?'#1d4056':'#42706a'
 const box=path(`M0-5 ${w} 0l8-4v-${h}l-8 4L0-${h+5}Z`,f,edge,1.3)+
   path(`M${w} 0l8-4v-${h}l-8 4Z`,side,edge,1.1)
 const top=tall?path(`M0-${h+5}l8-4 ${w} 5-8 4Z`,night?'#82aac0':'#d4e8cf',edge,1.1)+rect(7,-h-9,7,4,0,side,edge,.9):
  path(`M-2-${h+4}l7-7 ${w+2} 5-7 8Z`,night?'#bb7960':roof[n%5],edge,1.3)+path(`M${w} -${h-2}l7-8 4 3Z`,night?'#9f6665':'#dc8552',edge,1)
 const win=many(Math.max(1,Math.floor((h-3)/7)),j=>many(3,i=>rect(2+i*4.6,-h-1+i*1.1+j*7,3.2,3.6,.4,night?(n+i+j)%3?'#ffec92':'#315271':'#60949d')))
 return g(x,y,k,ellipse(15,-2,20,4,'#16425726')+box+top+win)
}
export function grove(x,y,n,night=false){
 return g(x,y,1,many(6,i=>tree((i*17+n*7)%46-23,(i*8+1)%13,night?.48:(.39+(i*n%5)*.05),i%2===0)))
}
export function peak(x,y,r,night=false){
 return g(x,y,r,ellipse(0,0,44,8,night?'#0f294746':'#37865a46')+
  path('M-45 0L-17-36Q-11-47-4-31L3-21L11-26Q16-30 25-19L44-2Q23 5 1 0Q-14 8-45 0Z',night?'#215977':'#54ae6c',night?'#1a4862':'#308068',1.5)+
  path('M-45 0L-17-36Q-11-47-8-34L-14-18L-11-18L-29 0Z',night?'#478386':'#8cd172')+
  path('M-2-19L11-26L3-9L9-9L-5 0L-26 1Z',night?'#33657a':'#65bd73')+
  path('M-12-36L-15-22L-11-24L-17-14L-29-2L-6-15L-3-22Z',night?'#205073':'#348763')+
  pen('M-31-15L-20-29M11-22L5-16',night?'#76999b':'#b3e997',1.8))
}
export const carnival=(x,y,k,night)=>g(x,y,k,
   pen('M-12 0 0-32 13 0M-20 0h40','#315267',4)+
   motion('wheel',dot(0,-30,23,'none',night?honey:'#e96e4e',3.6)+
   many(10,i=>`<g transform="rotate(${36*i} 0 -30)">${pen('M0-30v-22',white,1.8)+rect(-3.5,-57,7,7,2,i%2?honey:orange,ink,1.3)}</g>`)+dot(0,-30,5,cream,ink)))
const wheel=x=>dot(x,0,5,ink)+dot(x,0,2,cream)
export function vehicle(kind,n=0){
 const train=kind==='rail',fire=kind==='fire',post=kind==='mail',coach=kind==='bus'
 const police=kind==='police',colour=fire?'#ff5935':post?'#11956d':police?'#5376cb':train?'#d95453':'#ffc447'
 const base=rect(-32,-22,64,22,5,white,ink,2)+rect(-32,-9,64,7,2,colour,ink,1.4)+
  rect(15,-19,13,10,2,'#80cdda',ink,1.6)+wheel(-19)+wheel(20)
 const bus=coach?rect(-32,-41,64,21,4,colour,ink,2)+many(5,i=>rect(-28+i*11.8,-37,9,12,1,'#8ed7e0',ink,1.4)):''
 let top=train||coach?many(4,i=>rect(-28+i*10,-19,8,8,1,'#74c4d6',ink,1.4)):
   fire?rect(-28,-19,31,11,1,'#b9e1e8',ink)+pen('M-30-29h49m-49 6h49m-44 0v-6m8 6v-6m8 6v-6m8 6v-6m8 6v-6',ink,2.1):
   post?rect(-20,-19,18,13,1,cream,ink)+pen('M-20-19l9 8 9-8',ink,1.6):pen('M-19-14h9m-4.5-4v9',police?'#475baa':'#0f9162',3.8)
 if(fire||police||kind==='medical')top+=motion('beep',rect(6,-27,10,5,2,n===2?'#5596ff':'#ff6133',ink)+pen('M2-31l-4-4M11-33v-5M19-31l4-4',honey,3))
 return bus+base+top+dot(29,-6,2,honey)
}
export function sun(night){
 return art(36,36,night?path('M23 5C8 5 6 30 25 26A13 13 0 1 1 23 5Z',honey,ink,2)+glow(25,13,.8)+dot(20,17,2,honey):
  dot(18,18,9,honey,'#aa6016',1.7)+many(8,n=>pen('M18 3v3','#b36123',2.4,`transform="rotate(${n*45} 18 18)"`)))
}
export const miniLandmark=(d,i,x,y,width,night=false,extra='',working=false)=>{
 const raw=building(d,i,working)
 // The same artwork appears by day and by night; only glass and lit areas change.
 const lit=night?raw.replace(/#(?:437e9d|8adade|538bac|5799c5|75aeca|77b9cc)/ig,'#ffcc63').replaceAll('#fffef3','#d1e1f2'):raw
 return g(x-width/2,y-width*.70,width/180,lit,extra)
}
export const skylineRibbon=(w,night=false)=>many(17,i=>house(i*w/17,80,1.4,(i*13+5)%17,night,i%4!==3))
export function pennants(x,y,k=1){
 return g(x,y,k,pen('M-80 0Q0 24 80 0',ink,2)+many(9,i=>path(`M${-78+18*i} ${2+10*Math.sin(i*.39)}l7 13 6-11Z`,[red,honey,mint,'#fff3cb'][i%4],ink,1.3)))
}
export const sparkBurst=(x,y,k=1)=>g(x,y,k,motion('burst',many(10,i=>path(i%2?'M0-28l3-8 3 8-3 9Z':'M0-26l4 4-2 10-3-5Z',[orange,honey,mint,white][i%4],ink,.9,`transform="rotate(${i*36})"`))))
