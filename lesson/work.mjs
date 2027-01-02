// This file is shared by all activity types. It never touches storage, the URL or a user identity.
export const limit = 4400 * 1024
export const exact = (value, keys) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(k=>Object.hasOwn(value,k))
export const integer = (v,lo,hi) => Number.isSafeInteger(v) && v>=lo && v<=hi

export function notebook({key, codes, initial, valid}) {
  const fresh = () => Object.fromEntries(codes.map((code,i)=>[code,initial(i)]))
  const check = data => exact(data,codes) && codes.every((code,i)=>valid(data[code],i))
  let state = fresh()
  if (!check(state)) throw Error('Invalid initial activity')
  const encode = data => JSON.stringify({format:'DD365-Work', version:1, key, data})
  let baseline = encode(state), revision=0, pending=null
  const undo=[], redo=[]
  const dirty = () => encode(state)!==baseline
  function changed() { revision++; pending=null }
  // A file-size limit is always in bytes. Avoid encoding the entire project during normal typing.
  const within = txt => txt.length<=limit && (txt.length*3<=limit || new TextEncoder().encode(txt).byteLength<=limit)
  function set(code, value) {
    const next={...state,[code]:structuredClone(value)}
    if (!check(next) || !within(encode(next)) || encode(next)===encode(state)) return false
    undo.push({code,state})
    if (undo.length>30) undo.shift()
    redo.length=0
    state=next
    changed()
    return true
  }
  function move(from,to) {
    const last=from.pop()
    if (!last) return
    to.push({code:last.code,state})
    state=last.state
    changed()
    return last.code
  }
  function request() {
    const receipt = { revision }
    pending=receipt
    return { text:encode(state), confirm() {
      if (pending!==receipt || receipt.revision!==revision) return false
      baseline=encode(state)
      pending=null
      return true
    }}
  }
  function read(input) {
    if (typeof input!=='string'||!within(input)) throw Error('Invalid size')
    const parsed=JSON.parse(input)
    if (!exact(parsed,['format','version','key','data']) || parsed.format!=='DD365-Work' ||
        parsed.version!==1 || parsed.key!==key || !check(parsed.data)) throw Error('Invalid file')
    return parsed.data
  }
  // A single-task handoff cannot carry a different pupil's task. It is a copy only.
  function packet(code,purpose,value){
    if(!codes.includes(code)||!['revise','return'].includes(purpose)||!valid(value,codes.indexOf(code)))throw Error('Invalid exercise')
    const str=JSON.stringify({format:'DD365-Exercise',version:1,key,code,purpose,value})
    if(!within(str))throw Error('Large exercise')
    return str
  }
  function exercise(text){
    if(typeof text!=='string'||!within(text))throw Error('Invalid size')
    const x=JSON.parse(text)
    if(x?.format!=='DD365-Exercise')return null
    if(!exact(x,['format','version','key','code','purpose','value'])||x.version!==1||x.key!==key)throw Error('Wrong task')
    packet(x.code,x.purpose,x.value)
    return x
  }
  function applyExercise(x,expectedRevision){
    if(expectedRevision!==revision)return false
    packet(x.code,x.purpose,x.value)
    const next={...state,[x.code]:structuredClone(x.value)}
    if(!within(encode(next)))throw Error('Large exercise')
    const saved=JSON.parse(baseline).data
    saved[x.code]=structuredClone(x.value)
    baseline=encode(saved)
    state=next
    undo.length=redo.length=0
    changed()
    return true
  }
  function open(text, expectedRevision, fromFile = true) {
    if (expectedRevision!==revision) return false
    const loaded=read(text)
    undo.length=redo.length=0
    state=loaded
    if (fromFile) baseline=encode(state)
    changed()
    return true
  }
  return {
    get:code=>structuredClone(state[code]), set, dirty, read, request, open, packet, exercise, applyExercise,
    revision:()=>revision, undo:()=>move(undo,redo), redo:()=>move(redo,undo),
    canUndo:()=>undo.length>0, canRedo:()=>redo.length>0,
  }
}
