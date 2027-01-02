// A Week 3 investigation spans all three views. Keep those views on one
// history, and keep the original .dd365 file readable in both directions.
import {exact,notebook} from './work.mjs'
export const maxBytes=2500000
const bounded=txt=>typeof txt==='string' && txt.length<=maxBytes &&
  (txt.length*3<=maxBytes||new TextEncoder().encode(txt).length<=maxBytes)
export function workbook(day,first,parse) {
  const safe=x=>{try{return parse(structuredClone(x))||null}catch{return null}}
  const book=notebook({key:day,codes:['all'],initial:()=>structuredClone(first),valid:v=>safe(v)!=null})
  const body=()=>book.get('all')
  const encode=activity=>JSON.stringify({format:'DD365',version:1,id:day,activity})
  function read(text){
    if(!bounded(text))throw Error('Size limit')
    const doc=JSON.parse(text)
    if(!exact(doc,['format','version','id','activity'])||doc.version!==1||doc.format!=='DD365'||doc.id!==day)
      throw Error('Wrong work file')
    const value=safe(doc.activity)
    if(value==null||!bounded(encode(value)))throw Error('Invalid activity')
    return value
  }
  function remember(value){
    if(!bounded(encode(value)))return false
    return book.set('all',value)
  }
  function open(value,fromFile=true){
    const revision=book.revision()
    return book.open(JSON.stringify({format:'DD365-Work',version:1,key:day,data:{all:read(encode(value))}}),revision,fromFile)
  }
  return {
    text:()=>encode(body()),
    remember,read,open,dirty:book.dirty,canUndo:book.canUndo,canRedo:book.canRedo,
    revision:book.revision,undo:()=>book.undo()?body():null,redo:()=>book.redo()?body():null,
    request:()=>({text:encode(body()),confirm:book.request().confirm})
  }
}
