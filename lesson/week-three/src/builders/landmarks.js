// Miniature buildings use hand-drawn vectors and reusable architectural details.
// Each of the 72 points has a specific scene or an illustrated building family.
// The real position is the round marker below the illustration, never its outline.
import {areas} from './model.js'
import {keyArt,colour} from './symbols.js'
const line='#244b57', blue='#437e9d',cyan='#8adade',tea='#269b88',brick='#e57451',pink='#ffae84',gold='#ffca54',ivory='#fff7da',snow='#fffef3',dark='#336271'
const p=(d,fill,stroke=line,w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const r=(x,y,w,h,fill,rad=0,stroke=line,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const c=(x,y,size,fill,stroke=line,w=2)=>`<circle cx="${x}" cy="${y}" r="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const pen=(path,colour=line,width=1.8)=>p(path,'none',colour,width)
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const windows=(x,y,n,rows,w=6,h=7,dx=9,dy=12,fill=blue)=>many(rows,a=>many(n,b=>r(x+b*dx,y+a*dy,w,h,fill,1,dark,.9)))
const sign=(k,x,y,w)=>r(x-2,y-2,w+4,w+4,snow,5,colour(k),1.6)+keyArt(k).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `)
export const tree=(x,y,h=1,light=false)=>`<g transform="translate(${x} ${y}) scale(${h})" stroke-linejoin="round">
 <ellipse cy="0" rx="10" ry="3" fill="#397d6740"/>
 ${r(-2,-14,4,14,'#c98552',2,'#4c6854',1.4)}
 ${p('M0-32C-5-32-7-27-7-24-14-20-11-9-4-9Q0-5 6-9C13-10 14-21 8-23Q7-32 0-32Z',light?'#a3d65b':'#51b979','#32634d',1.7)}
 ${p('M5-28Q7-21 2-17-6-12-10-18Q-11-9-5-9Q0-5 6-9C12-10 14-21 8-23Z',light?'#72b83e':'#2aa168','none')}
 ${pen('M-5-21Q-4-27 0-27','#ddf3a9',2)}
 </g>`
export const ferry=(x=0,y=0,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})" stroke-linejoin="round" stroke-linecap="round">
 ${p('M-36-4H36Q32 4 26 5H-25Q-32 4-36-4Z','#338977',line,1.8)}
 ${r(-29,-16,58,12,snow,2,line,1.6)+r(-23,-24,46,9,ivory,2,line,1.5)+windows(-24,-13,8,1,4,4,6.2,0)+windows(-20,-21,7,1,4,4,6,0)}
 ${pen('M-31-16H31M-25-25H25','#4b8964',3.1)+pen('M0-25V-33',line,1.8)+p('M0-34 10-31 0-28Z','#f56051',line,1)}
 ${pen('M-43 6Q-36 3-28 6T-12 6T4 6T20 6T36 6T50 6',snow,3)}
</g>`
const grass=`<ellipse cx="90" cy="124" rx="77" ry="12" fill="#38647733"/>
 ${p('M15 117 75 106 154 111 162 117 143 128 50 130 18 123Z','#81be6a','#497a64',1.7)}
 ${p('M28 119 117 105 151 116 134 125 61 129Z',ivory,'none')}`
const clock=()=>`
 ${p('M75 47H103V112H75Z','#cb6042')+p('M94 47H104V112H94Z','#a84832','none')}
 ${r(71,109,37,9,'#f9d299',1)+r(68,116,43,5,ivory,1)}
 ${r(73,29,33,27,brick,1)+r(70,52,39,5,ivory,1)}
 ${r(76,19,27,11,ivory,1)+windows(80,20,3,1,4,8,8,0,dark)}
 ${p('M75 19Q89-2 104 19Z','#57968b')+pen('M89 8V3',line,1.8)+r(71,28,37,5,ivory,1)}
 ${c(89,42,9,snow,dark,1.9)+pen('M89 36V42L94 44',dark,2)}
 ${many(4,i=>pen('M76 '+(63+12*i)+'h26',ivory,1.9))}
 ${p('M83 111v-15a6 6 0 0 1 12 0v15Z',dark,ivory,2)}
 ${r(84,64,10,18,ivory,5,'#905339',1)+r(87,67,4,13,dark,2,'none')}
 ${tree(48,121,1.38)+tree(124,117,1.16,true)}
`
const dome=()=>`
 ${p('M20 87 66 68 153 76 162 90V113L133 120 20 114Z','#efc0a1')}
 ${p('M132 89 162 82V113L132 120Z','#c98771')}
 ${r(21,88,111,31,'#f7ceae',1)}
 ${r(23,92,107,12,dark,0,dark,1.5)+windows(26,94,12,1,6,7,8.6,0,cyan)}
 ${p('M30 88A53 53 0 0 1 136 88Z','#fff6df',line,2.3)}
 ${p('M83 35Q123 46 116 87H135Q134 40 83 35Z','#e2cebc','none')}
 ${many(4,i=>pen('M83 36Q'+(20+i*42)+' 53 '+(43+i*26)+' 87','#9a9a91',1.05))}
 ${pen('M42 55Q83 65 124 55M34 70Q82 79 132 70','#b2aba0',1.1)}
 ${p('M28 87H137L140 92H26Z',snow)+r(65,103,36,17,ivory,1)+r(72,105,22,15,blue,1)}
 ${pen('M83 106V119',snow,1.3)+r(59,100,48,5,snow,1)+tree(23,118,.88,true)+tree(145,118,1.12)}
`
const pier=(working)=>`
 ${r(28,70,118,45,ivory,1)+p('M146 70 159 77V112L146 115Z','#b1cfb7')}
 ${r(23,62,128,11,tea,2)+p('M23 63 50 49H130L151 63Z','#8dc0ae')}
 ${windows(33,76,10,1,7,12,11,0,dark)+r(23,89,128,6,tea,1)}
 ${many(7,i=>r(33+17*i,97,11,16,blue,4))}
 ${p('M17 115H160L149 124H27Z',dark)+(working?'':ferry(84,122,.95))}
`
const hotel=()=>`
 ${r(65,22,57,82,'#edcca0',1)+r(60,19,67,7,'#9dc0ac',2)+windows(70,29,6,5,5,6,8,10)}
 ${r(32,65,112,52,ivory,1)+windows(34,71,11,3,6,7,10,11)}
 ${many(2,i=>`<g transform="translate(${i*88} 0)">${r(26,55,37,66,'#f8e1b8',1)+p('M23 55 30 47H60L66 55Z','#77a697')+r(23,55,43,5,ivory,1)+windows(30,65,3,4,6,7,11,11)+r(23,98,43,4,ivory,1)}</g>`)}
 ${r(63,100,51,19,snow,1)+many(3,i=>r(66+16*i,102,12,17,dark,5))+p('M60 107H116L110 114H64Z','#487b63')}
 ${tree(22,118,.9)+tree(155,118,.84,true)}
`
const publicLibrary=()=>`
 ${r(33,42,114,78,'#e3b68e',1)+windows(39,50,11,6,6,6,9.3,10,blue)}
 ${r(37,30,104,12,'#f8dbb4',1)+r(48,27,85,5,ivory,1)+pen('M78 26V13M90 26V10M102 26V13',line,1.6)}
 ${r(65,35,51,85,'#fce3bc',1)+p('M72 117V62a18 18 0 0 1 36 0v55Z',blue)}
 ${pen('M90 45V116M74 65H107M74 75H107M74 85H107M74 95H107M74 105H107','#def5eb',1.6)}
 ${r(23,96,37,22,ivory,1)+r(122,96,37,22,ivory,1)+r(61,112,58,8,ivory,1)}
 ${tree(30,119,1.13)+tree(146,120,1.1,true)}
`
const temple=(tall=false)=>`
 ${p('M22 71H159V115H22Z','#cc7952')+r(25,103,132,12,ivory)}
 ${many(6,i=>r(30+22*i,78,9,31,'#824a38',2))}
 ${p('M14 63Q38 73 64 47H115Q142 73 165 63L159 77H19Z','#527782')}
 ${p('M12 65Q39 79 66 54H113Q138 76 166 65L158 73H20Z','#709da7','none')}
 ${tall?p('M39 44Q67 50 89 23Q113 50 141 44L135 55H45Z','#537b83')+pen('M90 23V14',line,2):''}
 ${r(68,75,44,9,'#3d5c61',1)+r(76,88,28,25,dark,2)+pen('M77 91H103M90 92V111','#d49b51',2)}
 ${r(19,112,143,6,ivory,1)+r(64,117,52,6,snow,1)}
 ${tree(23,117,1.12)+tree(146,123,.95,true)}
`
const traditional=(train=false)=>`
 ${r(25,67,130,53,ivory,1)}
 ${p('M18 67 38 44H141L162 67 156 71H23Z','#689299')+pen('M32 44H146',dark,5)}
 ${many(8,i=>pen('M'+(40+i*14)+' 48l-5 17','#92b8bb',2))}
 ${windows(32,77,7,1,12,21,17,0,dark)}
 ${r(69,64,42,53,snow,2)+p('M59 65 90 42 121 65 115 70 90 51 65 70Z','#568187')}
 ${r(78,80,23,38,'#925443',3)+r(73,72,32,6,'#5f7477',1)}
 ${train?r(17,93,64,21,'#ad5634',3)+windows(23,97,5,1,7,7,11,0,ivory)+c(31,116,5,dark)+c(67,116,5,dark)+pen('M17 106H81',gold,3):tree(22,119,1.2)}
 ${tree(151,116,1.25,true)}
`
const oval=(pool=false)=>`
 ${p('M17 75C17 42 161 42 161 75L151 108C128 126 50 126 28 108Z',pool?'#70a9ce':'#f59a65')}
 ${many(9,i=>pen('M'+(29+i*15)+' 85l3 26',ivory,3))}
 <ellipse cx="89" cy="73" rx="72" ry="27" fill="#fff1c9" stroke="${line}" stroke-width="2.5"/>
 <ellipse cx="89" cy="75" rx="54" ry="15" fill="${pool?'#54c8df':'#78ba60'}" stroke="${line}" stroke-width="2"/>
 ${pool?pen('M49 72H129M49 78H129',snow,2):pen('M89 60V90M53 67V82H43M124 67V82H134',snow,2)}
 ${r(71,101,36,19,ivory,2)+r(78,107,22,13,dark,1)+tree(26,118,.85)+tree(147,119,.7,true)}
`
const shop=(k)=>`
 ${r(28,60,122,58,k==='market'?ivory:'#f8d4af',2)+r(24,54,131,13,k==='market'?tea:brick,1)}
 ${r(35,85,100,30,dark,2)+r(137,84,7,32,'#df906c',0)}
 ${many(9,i=>p('M'+(29+i*13.5)+' 68h13.5l3 16q-7 10-14 0Z',i%2?snow:brick,line,1.3))}
 ${r(35,104,38,13,'#c67942',1)+many(4,i=>c(40+i*9,101-i%2*3,5,i%2?'#90c743':gold,line,1))}
 ${r(105,103,30,13,'#c67942',1)+many(3,i=>c(110+i*9,100-i%2*3,5,i%2?'#ef7953':'#92c54c',line,1))}
 ${sign(k,76,43,24)+tree(151,119,1.03)}
`
const postal=()=>`
 ${r(32,47,119,66,ivory,2)+r(29,43,126,13,'#188869',2)}
 ${windows(37,62,10,2,7,8,11,13,'#78babe')+r(22,85,135,8,'#188869',2)}
 ${r(60,92,38,24,blue,1)+pen('M79 95V114M63 96H95','#d3eff4',1.7)}
 ${sign('mail',72,36,22)+r(115,89,24,30,'#218c66',7)+r(117,94,20,5,ivory,1)+r(116,114,22,5,dark,1)}
 ${tree(25,119,1.1)+tree(150,117,.86,true)}
`
const centralMarket=()=>`
 ${r(23,46,132,71,'#f2dcbb',9)+r(24,52,129,9,ivory,1)}
 ${many(3,i=>r(29,63+i*16,120,9,'#44736f',3)+windows(35,64+i*16,12,1,6,7,9,0,'#90c9bb'))}
 ${r(71,41,34,77,'#fbebcc',1)+windows(76,51,3,1,6,34,9,0,'#80b5a9')+r(77,93,21,25,dark,2)}
 ${tree(25,119,1.04)+tree(151,116,1.22,true)}
`
const railway=(variant)=>`
 ${r(25,76,128,39,ivory,2)+p('M23 75Q30 34 94 37Q146 36 158 75Z',variant%2?'#648aaf':tea)}
 ${p('M38 69Q50 47 94 47Q129 47 143 69Z',cyan)+pen('M88 47V68M60 53V69M117 52V68',snow,3)}
 ${r(15,71,149,8,ivory,2)}
 ${r(37,84,98,26,dark,2)+r(41,87,90,23,snow,3)+windows(46,90,8,1,7,8,10,1)}
 ${pen('M42 102H131',brick,4)+r(14,110,150,7,'#abc1b7',2)+sign('rail',78,63,21)}
 ${tree(23,120,.91,true)+tree(153,119,.88)}
`
const libraryWing=(k,v)=>`
 ${r(28,49,121,68,ivory,2)+r(22,43,133,9,blue,2)}
 ${windows(34,55,10,4,7,7,11,13,v%2?'#6ebdc0':'#5798bd')}
 ${r(63,35,46,84,v%2?'#eaa883':'#f5d597',2)+r(58,28,56,11,ivory,2)}
 ${r(69,74,35,42,blue,4)+pen('M87 75V115M71 89H102M72 101H102',snow,1.5)}
 ${sign(k,73,42,26)+r(58,113,57,7,snow,2)+tree(27,119,1.13)+tree(143,119,1.21,true)}
`
const response=(k,v,working)=>`
 ${r(30,46,121,70,k==='fire'?'#ed9a73':ivory,2)+r(28,41,126,9,k==='fire'?brick:blue,2)}
 ${windows(36,56,10,1,7,12,11,0)+r(25,75,131,7,snow,1)}
 ${many(3,i=>r(36+36*i,86,30,32,dark,2)+r(38+36*i,88,26,26,k==='fire'?'#d4543a':'#86b0cd',2)+pen('M'+(39+i*36)+' 95h24m-24 8h24',ivory,1.5))}
 ${k==='fire'?r(15,34,19,82,'#f6deb6',2)+windows(19,40,1,4,10,11,0,18)+r(12,28,25,7,brick,1):r(15,64,23,54,ivory,1)+windows(20,70,1,3,12,8,0,14)}
 ${sign(k,79,34,22)+tree(155,117,.96,true)}
 ${k==='fire'&&!working?r(44,103,54,14,brick,3)+r(49,99,14,11,cyan,1)+c(56,117,5,dark)+c(86,117,5,dark)+pen('M66 102H95',ivory,2):''}
`
const stage=(v)=>`
 ${p('M22 70 105 34 149 62 150 113 27 119Z',v%2?'#e98664':'#e5b277')}
 ${p('M30 70 103 43 138 61 138 110 30 110Z',ivory)+windows(36,76,8,2,8,11,13,16,blue)}
 ${p('M18 72 18 62 101 27 113 35 25 75Z',v%3?blue:tea)+p('M101 27 155 52 154 65 104 38Z','#467a84')}
 ${r(45,98,96,20,blue,2)+windows(48,101,7,1,9,15,13,0,cyan)+r(34,94,116,7,'#e67854',1)}
 ${sign('theatre',83,54,24)+tree(29,119,1.11,true)+tree(148,119,.91)}
`
const park=()=>`
 ${p('M20 115 82 80 150 97 160 115 119 127 46 127Z','#a8cc61')}
 ${p('M48 110Q108 92 128 100 148 112 94 121 59 120 48 110Z','#72cddd','#4b9ca5',1.5)}
 ${tree(37,112,2.18,true)+tree(57,92,1.75)+tree(135,110,2.05)+tree(147,119,1.13,true)}
 ${r(73,70,5,33,'#ce7544',1)+r(109,70,5,33,'#cc7949',1)+r(69,99,49,6,ivory,1)}
 ${p('M61 73Q80 64 93 43Q108 64 126 73L109 79H79Z',brick)}
`
const gym=(v)=>`
 ${p('M22 70 52 44H130L156 68V115L24 118Z',v%2?'#eabaa0':'#abc6ba')}
 ${p('M16 68Q82 19 162 63L156 74Q89 47 24 78Z',v%3?'#377b9e':'#d87943')}
 ${p('M21 65Q83 27 154 62Q85 37 21 70Z',snow,'none')}
 ${r(27,74,122,36,ivory,1)+windows(33,79,10,2,7,8,11.5,12,v%2?blue:tea)}
 ${r(57,67,57,48,v%2?blue:tea,2)+r(61,94,49,24,'#244c60',1)+windows(64,97,4,1,9,18,11,0,cyan)}
 ${c(86,77,12,'#ffb24d','#734415',1.5)+pen('M75 77H97M86 66V88M78 69Q87 77 78 85M94 69Q85 77 94 85','#874c1c',1.5)}
 ${r(17,109,41,8,snow,2)+r(114,109,42,8,snow,2)+tree(30,116,.9)+tree(145,119,1.08,true)}
`
const townHall=(v)=>`
 ${r(40,25,99,86,ivory,1)+r(35,19,109,8,'#c9b496',1)}
 ${windows(47,32,9,6,6,6,10,11,v%2?'#719ebb':'#669d9a')}
 ${p('M28 88H155V113L129 118H28Z','#b99678')+r(24,88,105,29,snow,1)+windows(28,94,9,1,7,16,11,11)}
 ${r(17,83,138,8,ivory,1)+r(54,102,46,16,dark,1)+r(49,99,56,4,'#de8960',1)}
 ${v===58?sign('community',87,56,23):''}
 ${tree(23,121,1.11,true)+tree(145,119,1.42)}
`
const stationHigh=(k,v)=>`
 ${r(37,66,19,48,'#afd0d6',1)+r(125,66,19,48,'#afd0d6',1)}
 ${p('M18 62H160L142 89H33Z','#7a9dac')+r(18,50,142,23,snow,1)}
 ${windows(24,54,12,1,8,14,11,0,blue)}
 ${p('M12 51 29 36H147L164 51Z',v%3?tea:blue)+r(13,72,152,7,'#d7784e',2)}
 ${r(69,76,41,41,snow,1)+r(75,89,29,28,blue,2)+pen('M90 90v26',snow,1.3)+sign(k,79,62,20)}
 ${tree(42,120,1.26)+tree(146,121,1.13,true)}
`
const marketHall=()=>`
 ${r(27,65,126,53,ivory,1)+r(23,46,134,19,'#89b69f',1)}
 ${windows(28,51,11,1,7,10,11,12,dark)}
 ${r(31,74,117,41,blue,2)+r(65,72,46,45,dark,2)}
 ${r(25,66,129,7,'#e9764d',1)}
 ${r(28,103,34,12,pink,2)+r(114,103,36,12,pink,2)}
 ${many(3,i=>c(34+i*10,99,5,i%2?'#f4de74':'#79c35b',line,1.5)+c(123+i*9,99,5,i%2?gold:brick,line,1.5))}
 ${sign('market',78,43,21)+tree(24,120,.7,true)+tree(155,120,.83)}
`

// Tin Shui Wai's layered glazed facade and entrance canopy.
const tinHospital=()=>`
 ${r(51,15,82,96,'#f2fcff',3)+r(62,9,55,9,'#bdd5de',1)+r(128,20,15,88,'#96cbd3',2)}
 ${r(16,45,46,68,snow,2)+r(110,40,52,72,snow,2)}
 ${many(6,i=>r(54,19+i*12,75,9,i%2?'#729db0':'#559ab4',1,dark,1.2))}
 ${many(7,i=>pen('M'+(59+i*11)+' 18v69','#b9f1ee',1.7))}
 ${p('M60 18H80L56 53V34Z M96 19h10L63 86H53Z','#ffffff38','none')}
 ${windows(20,52,4,4,7,9,10,13,'#4087a1')+windows(114,46,4,4,8,9,11,13,'#3c7da4')}
 ${r(14,42,48,6,'#c3ece7',2)+r(109,38,55,6,'#c3ece7',2)}
 ${p('M76 15h26v74H76Z','#d7f2ea')+r(80,19,18,62,'#459f9a',1)}
 ${sign('medical',78,25,22)}
 ${r(32,96,118,21,'#fffbeb',2)+windows(37,101,3,1,7,11,9,0)+windows(117,101,3,1,7,11,9,0)}
 ${r(69,94,42,24,blue,1)+pen('M81 98v19M98 98v19',cyan,2)}
 ${p('M56 90h70l16 10H39Z','#8ee1d5')+r(39,99,103,6,'#147f79',2)}
 ${r(50,104,5,15,snow,1)+r(125,104,5,15,snow,1)}
 ${p('M70 118h40l9 6H61Z','#d4d9da')+tree(23,121,.98,true)+tree(155,120,1.05)}
`
// Sai Kung Police Station, with its pale blocks, blue windows and round water tower.
const saiKungStation=()=>`
 ${r(32,48,114,61,snow,2)+r(48,32,68,23,'#f4f8ef',1)}
 ${r(45,29,74,6,'#bfced2',1)+windows(53,38,6,1,7,8,10,0)}
 ${r(119,26,26,50,'#e0ecec',3)+r(128,30,6,34,'#75aeca',1)}
 ${p('M112 17Q130 10 150 17V31Q131 39 112 31Z',snow)}
 <ellipse cx="131" cy="17" rx="19" ry="5" fill="#c1d9e2" stroke="${line}" stroke-width="2"/>
 ${pen('M113 27q19 6 36 0','#5c9ab7',2.5)}
 ${r(18,62,144,48,snow,2)+r(16,57,148,7,'#ccdce1',1)}
 ${windows(23,69,5,2,7,11,10,17,'#538bac')+windows(109,69,5,2,7,11,10,17,'#538bac')}
 ${r(17,80,146,4,'#5799c5',1)+r(72,52,35,62,'#e2f2fc',2)+sign('police',79,57,21)}
 ${r(76,89,27,25,dark,1)+pen('M89 89v25',cyan,2)+r(66,84,46,6,blue,1)}
 ${r(13,103,56,15,'#cad3d5',1)+r(111,103,56,15,'#cad3d5',1)}
 ${r(61,97,10,22,snow,2)+r(109,97,10,22,snow,2)+tree(23,120,.92)+tree(153,120,.84,true)}
`

export function building(d,i,working=false){
  const k=areas[d].places[i].kind
  const v=d*4+i
  let art
  if(d===17&&i===1)art=tinHospital()
  else if(k==='police')art=saiKungStation()
  else if(k==='clock')art=clock()
  else if(k==='park')art=park()
  else if(k==='museum')art=d===0?dome():d===2||d===15?temple(false):traditional(d===6)
  else if(k==='library'&&d===1)art=publicLibrary()
  else if(k==='hotel')art=hotel()
  else if(k==='pier')art=pier(working)
  else if(k==='heritage')art=centralMarket()
  else if(k==='temple')art=temple(true)
  else if(k==='sport')art=[10,11,13].includes(d)&&i!==0?oval(false):gym(v)
  else if(k==='pool')art=oval(true)
  else if(k==='community'||v===18)art=townHall(v)
  else if(k==='market')art=d===14?marketHall():shop(k)
  else if(k==='mail')art=postal()
  else if(k==='theatre')art=stage(v)
  else if(k==='rail')art=[2,7,11,13,16].includes(d)?stationHigh(k,v):railway(v)
  else if(k==='fire')art=response(k,v,working)
  else art=libraryWing(k,v)
  return `<g stroke-linecap="round" stroke-linejoin="round">${grass}${art}</g>`
}
export const picture=(d,i,cls='')=>`<svg class="${cls}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 144">${building(d,i)}</svg>`
