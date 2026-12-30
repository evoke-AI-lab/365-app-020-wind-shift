import targetMap from './walkthrough.json' with {type:'json'}
// A student can still operate the underlying investigation during the guide.
export function makeTour({home,task,en,esc,page}){
 const tip=document.createElement('aside')
 tip.className='w3-guide';tip.hidden=true;tip.setAttribute('aria-live','polite')
 home.after(tip)
 const say=(zh,eng)=>en()?eng:zh
 let ix=-1,current=null,code=''
 function clear(){current?.classList.remove('guide-target');current=null}
 function stop(){ix=-1;tip.hidden=true;clear()}
 function place(scroll=false){
   clear()
   if(ix<0)return
   const t=task()
   if(code!==page()){stop();return}
   const name=targetMap[code]?.[ix]||t.target
   const selector=name.startsWith('#') ? name : '[data-act="'+name+'"]'
   const subject=[...home.querySelectorAll(selector)].find(x=>x.getBoundingClientRect().width>0)||
     home.querySelector(t.target)||home.querySelector('#workspace canvas')||home.querySelector('#workspace')
   if(subject){
    current=subject;subject.classList.add('guide-target')
    if(scroll)subject.scrollIntoView({behavior:'instant',block:'nearest'})
    const rect=subject.getBoundingClientRect()
    tip.classList.toggle('above',rect.top+rect.height/2>innerHeight*.54)
    tip.classList.toggle('leftSide',rect.left+rect.width/2>innerWidth*.55)
   }
 }
 function paint(scroll=false){
  const t=task(),lang=en()?'en':'zh-HK'
  const labels=en()?['Try it','Investigate','Show your evidence']:['試一試','找證據','說明結果']
  const sentence=[t.coach[0],t.doIt,t.explain][ix]
  tip.lang=lang
  tip.innerHTML=`<div><b>${esc(t.topic[lang])}　${ix+1} / 3</b><button type="button" data-walk="stop" aria-label="${say('結束教學','Close walkthrough')}">×</button></div>
   <h3>${labels[ix]}</h3><p>${esc(sentence[lang])}</p>
   <div>${ix>0?' <button type="button" data-walk="back">'+say('上一步','Back')+'</button>':''}
    <button type="button" class="solid" data-walk="next">${ix===2?say('完成教學','Finish'):say('下一步','Next')}</button></div>`
  tip.hidden=false
  place(scroll)
 }
 function update(){if(ix>=0)paint()}
 function start(){code=page();ix=0;paint(true)}
 tip.addEventListener('click',e=>{
  const op=e.target.closest('[data-walk]')?.dataset.walk
  if(!op)return
  if(op==='stop'||op==='next'&&ix===2){stop();home.querySelector('.investigate [aria-current]')?.focus({preventScroll:true});return}
  ix+=op==='next'?1:-1;paint(true)
  tip.querySelector('[data-walk="'+op+'"]')?.focus({preventScroll:true})
 })
 window.addEventListener('keydown',e=>{if(ix>=0&&e.key==='Escape'&&!document.querySelector('dialog[open]')){e.preventDefault();stop()}})
 window.addEventListener('resize',()=>place())
 home.addEventListener('click',e=>{if(e.target.closest('dd365-bar,.subTools'))stop()},true)
 return {start,active:()=>ix>=0,stop,update}
}
