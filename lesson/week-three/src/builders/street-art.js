// Miniature models are original illustrations, with the same line weight and
// warm palette as the buildings. No official emblems, registration or photos.
import {g,path,pen,rect,dot,ellipse,ink,many,star,glow} from './city-art.js'
import {ferry} from './landmarks.js'
const blue='#2378cc',sky='#a2ecf6',ivory='#fff9e8',red='#f04632',orange='#ff9439',lime='#a4e030',
 gold='#ffdb49',leaf='#218858',foam='#46c7b9',navy='#294e82',slate='#506c7a',sand='#efb477'
export const layer=(name,body)=>`<g data-part="${name}">${body}</g>`
const covers=(d,fill=ivory)=>path(d,fill,ink,1.65)
const letter=(tone=ivory)=>rect(-8,-5,16,11,1.8,tone,ink,1.6)+pen('M-7-4L0 1 7-4',ink,1.6)
const ball=()=>dot(0,0,7,orange,ink,1.7)+pen('M0-7V7M-7 0H7M-6-4Q0 0-6 4M6-4Q0 0 6 4',ink,1)
const cross=(x,y,c)=>pen(`M${x-4} ${y}h8m-4-4v8`,c,3.3)
const heart=()=>path('M0 6Q-11-2-6-5Q-2-8 0-4Q4-8 7-5Q10 0 0 6Z',red,'#8a3146',1.2)
const wheels=()=>many(4,j=>{
 const x=j%2?18:-18,y=j<2?-13:13
 return rect(x-6,y-2.6,12,5.2,2.4,'#193746','#0c3547',1.3)+pen(`M${x-2} ${y}h4`,'#788a89',1.7)
})
export function vehicleArt(k,night,mini=false){
 const fire=k==='fire',police=k==='police',post=k==='mail',ambulance=k==='medical'
 const accent=police?blue:post?leaf:fire?'#d8322c':'#ffd43b'
 const roof=ambulance?'#ffec7a':police?ivory:fire?'#fb573b':'#23a971'
 const reflect=pen('M-23-9H7',ivory,1.6)+pen('M16-7L21-3',ivory,1.4)
 const markings=ambulance?
   pen('M-11-7V7M-17-3.6L-5 3.6M-17 3.6L-5-3.6',ivory,5.4)+
   pen('M-11-7V7M-17-3.6L-5 3.6M-17 3.6L-5-3.6','#176cc3',3.6)+
   pen('M-28-8L-24-4-28 0-24 4-28 8',red,3.1)+
   pen('M-25 10H9M-25-10H9',red,2.3):
   fire?rect(-27,-8,29,16,1.2,'#cbdbda',ink,1.6)+many(6,j=>pen(`M${-25+j*5} -6v12`,slate,2))+pen('M-28-6H5M-28 6H5',ivory,1.8)+rect(5,-8,6,16,1,'#fe7d3c',ink,1.3):
   post?g(-10,0,1.19,letter())+pen('M-26 9H8',gold,2.5):
   path('M-10-8L-1-5Q0 5-10 8Q-20 5-19-5Z',navy,ink,1.3)+star(-10,-.8,.47,ivory)+
   pen('M-24-10H10M-24 10H10',blue,3.6)+pen('M-23-10H9M-23 10H9',red,3.2,'stroke-dasharray="5 5"')
 const beacons=post?'':rect(5,-10,6,20,2,ink)+rect(5.7,-9,5,8,1,'#5ab6ff')+rect(5.7,1,5,8,1,red)+pen('M7-7v4M7 3v4','#ffefda',1.4)
 const body=path('M-30-8Q-30-13-25-13H17Q25-13 29-8V8Q25 13 17 13H-25Q-30 13-30 8Z',accent,ink,2.6)+
  path('M-30-8Q-30-13-25-13H13L21-8V8L13 13H-25Q-30 13-30 8Z',roof,ink,1.5)+
  covers('M12-11L20-8L23-4V4L20 8L12 11L14 5V-5Z','#326888')+
  path('M14-7L20-6L21 2L15-2Z',sky)+rect(24,-7,5,14,1.2,roof)+
  rect(26,-10,4,5.5,2,ivory,ink,1.3)+rect(26,5,4,5.5,2,ivory,ink,1.3)+
  pen('M30-3v6',ink,2.8)+pen('M-30-9V-5M-30 9V5',red,2.6)+reflect+markings+beacons
 const headlamps=night?path('M26-10L62-23Q72-5 61 1L26-5ZM26 5L61-1Q72 12 62 23L26 10Z','#fff2a56a'):''
 return headlamps+ellipse(0,2,34,17,'#12334b42')+wheels()+body+
  layer('tyres',pen('M-20-15h2m34 0h2M-20 15h2m34 0h2',ivory,1.45))+
  layer('halo',post?glow(-16,-5,.5):dot(8,-6,10,'#49b1ff5e')+dot(8,6,10,'#ff66535e'))+
  (mini?'':layer('aboard',ambulance?g(-16,-10,1.15,heart()):''))
}
const swimmer=()=>ellipse(0,0,10,6,'none',red,4)+ellipse(0,0,10,6,'none',ivory,4,'stroke-dasharray="7 6"')
const book=()=>covers('M0-4Q-3-7-10-6V5Q-3 4 0 7Q3 4 10 5V-6Q3-7 0-4Z')+
 pen('M0-4V6M-7-2h4M3-2h4M-7 1h3M3 1h4',blue,1.3)
export const item=k=>{
 switch(k){
  case 'medical':return heart()
  case 'police':return rect(-6,-7,12,14,3,gold,ink,1.5)+pen('M-3-7v-3h6v3M-4 2h8',ink,1.6)
  case 'fire':return dot(0,0,7,ivory,ink)+dot(0,0,3,'none',red,2)
  case 'mail':return letter()
  case 'pier':case 'rail':return rect(-7,-4,14,9,2,'#fff2a9',ink,1.6)+pen('M-3-3v6M0-1h5',red,1.5)
  case 'library':return book()
  case 'sport':return ball()
  case 'theatre':return covers('M-6-5Q-8 6 0 8Q9 6 8-5Q1-3-6-5Z',ivory)+dot(-2,-1,1.2,ink)+dot(4,-1,1.2,ink)+pen('M-1 3q2 2 4 0',red,1.3)
  case 'hotel':return rect(-6,-5,12,14,3,'#df6a4a',ink,1.5)+pen('M-3-5v-4h6v4M-3-3V7M3-3V7',ink,1.5)+dot(-3,9,1.7,ink)+dot(3,9,1.7,ink)
  case 'market':case 'mall':return pen('M-5-5Q-5-14 0-13T5-5',ink,1.7)+
    (k==='market'?dot(2,-6,5,red,ink,1.4)+path('M-6-3L-11-15-5-13-3-19 1-15-1-9Z',leaf,ink,1.4):'')+
    covers('M-7-6H7L9 8H-9Z',k==='market'?gold:'#ed82a8')+star(0,1,.39,ivory)
  case 'pool':return swimmer()
  case 'temple':return pen('M0 6V-3',leaf,2.6)+many(5,i=>ellipse(4*Math.cos(1.257*i),-5+4*Math.sin(1.257*i),3,3,'#ff93a8',ink,1))+dot(0,-5,2.8,gold)
  case 'arts':return ellipse(0,0,9,7,ivory,ink)+dot(-4,1,2.2,blue)+dot(0,-3,2.1,red)+dot(4,0,2,leaf)+pen('M-1 6L9-9',ink,2)
  case 'community':return rect(-10,-5,20,13,2,ivory,ink)+pen('M-6 1h12M-2-2v6M2-2v6',foam,2)
  default:return rect(-7,-4,15,10,2,slate,ink,1.7)+rect(-3,-7,6,3,1,ink)+dot(1,1,4.2,sky,ink,1.6)
 }
}
const topColour=[red,foam,gold,'#b56fd5',blue,'#ed7751','#88be2e']
export function neighbour(kind,seed,uniform=false,prop=item(kind)){
 const tone=['#ffdbac','#f0b77e','#efc494','#ba835a'][seed%4],hair=['#472d34','#233e54','#914822'][seed%3]
 const medic=uniform&&kind==='medical',cop=uniform&&kind==='police',fire=uniform&&kind==='fire',post=uniform&&kind==='mail'
 const shirt=medic?foam:cop?navy:fire?red:post?leaf:topColour[seed%topColour.length]
 const leg=(x)=>pen(`M${x}-12v9`,navy,3.2)+rect(x-1.8,-4.3,5.6,3.6,1.4,ink)
 const cap=medic?rect(-7,-33,13,5,1,ivory,ink,1.3)+g(0,-31,.57,cross(0,0,red)):
   uniform||kind==='rail'||kind==='sport'?path('M-9-28Q-9-37 0-36Q9-36 9-29L14-27H-9Z',fire?gold:shirt,ink,1.5)+pen('M-7-28H10',ivory,1.8)+
     (cop?star(1,-31,.26,gold):''):
    seed%3===1?dot(-6,-30,4.6,hair,ink,1.5):''
 const face=dot(0,-24,8.4,tone,ink,1.6)+path('M-8-23Q-11-32-1-33Q7-34 9-27Q5-26 1-29Q-2-24-6-25L-6-21Z',hair,ink,1.3)+cap+
   dot(1,-23,1.2,ink)+dot(6,-23,1,ink)+ellipse(-3,-21,1.8,1.2,'#f3966c')+pen('M2-20q1 1 3-.1',ink,1)
 return layer('left',leg(-3))+layer('right',leg(3))+
    pen('M-5-16L-8-10',ink,4.5)+dot(-8,-10,2.4,tone,ink,1.2)+
    rect(-6,-18,12,11,3,shirt,ink,1.5)+pen('M-4-9h8',fire?lime:ivory,1.5)+face+
    layer('arm',pen('M4-15L9-10',ink,4.7)+pen('M4-15L9-10',shirt,2.4)+dot(9,-10,2.3,tone,ink,1.2))+
    layer('goods',prop)
}
export function shelter(kind,night){
 const bench=rect(-12,-8,24,5,1,'#d28244',ink,1.3)+pen('M-9-3v4M9-3v4',ink,2.3)
 if(kind==='fire')return rect(-6,-15,12,15,2,red,ink)+rect(-9,-11,18,5,1.5,'#f67842',ink)+dot(0,-9,3,ivory,ink,1.4)+rect(-7,-18,14,4,2,gold,ink)
 if(kind==='mail')return rect(-8,-21,16,22,3,leaf,ink)+rect(-9,-23,18,4,2,leaf,ink)+pen('M-5-16h10',ink,2.3)+g(0,-8,.6,letter())
 return bench+pen('M-13-5v-34M13-5v-34',ink,2.8)+
  covers('M-18-34L-13-41H13L18-34Z',kind==='police'?blue:foam)+pen('M-13-35H13',ivory,2.5)+
  (night?dot(0,-31,10,'#ffda7848')+pen('M-7-32H7',gold,2.8):'')
}
export function ferryArt(){
 return ferry(0,0,1.56)+
   many(3,n=>layer('f'+n,g(-16+n*17,-38,.77,dot(0,-7,6,'#f7be7a',ink,1.9)+path('M-6-8Q-6-17 2-14L7-9Z',ink)+rect(-5,-2,10,4,2,topColour[n],ink,1.3))))+
   layer('wake',pen('M-65 10h29M-80 2h23M-62 17h47M40 14h13',ivory,3.2))
}
