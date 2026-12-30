import {describe,it,expect} from 'vitest'
import release from '../lesson/release.json'
const load=(x:string)=>import('../lesson/'+x+'.mjs')
describe('shared activity on three screens',()=>{
  it('does not clear work for a canceled, duplicate or superseded download',async()=>{
    const {workbook}=await load('profile')
    const book=workbook(release.day,{a:1},(v:{a:number})=>Number.isInteger(v?.a)?v:null)
    book.remember({a:2})
    const a=book.request(),b=book.request()
    expect(a.confirm()).toBe(false)
    expect(book.dirty()).toBe(true)
    expect(JSON.parse(b.text)).toEqual({format:'DD365',version:1,id:release.day,activity:{a:2}})
    book.remember({a:3})
    expect(b.confirm()).toBe(false)
    expect(book.undo()).toEqual({a:2})
    expect(b.confirm()).toBe(false)
    expect(book.redo()).toEqual({a:3})
    expect(book.request().confirm()).toBe(true)
    expect(book.dirty()).toBe(false)
    expect(book.undo()).toEqual({a:2})
    expect(book.dirty()).toBe(true)
  })
  it('imports the original bounded .dd365 format and owns copies of each state',async()=>{
    const {workbook}=await load('profile')
    const value={a:1}
    const book=workbook(release.day,value,(v:{a:number})=>Number.isInteger(v?.a)?v:null)
    value.a=13
    const {text}=book.request()
    expect(book.read(text)).toEqual({a:1})
    for(const bad of [text.replace(release.day,'777'),text.replace('"a":1','"a":null'),text.replace('"DD365"','"DD365-Response"'),text+' '.repeat(2500001),'{}','null','[1]']){
      expect(()=>book.read(bad)).toThrow()
    }
    expect(book.remember({a:2})).toBe(true)
    expect(book.remember({a:2})).toBe(false)
    const stale=book.request()
    book.open(book.read(text))
    expect(stale.confirm()).toBe(false)
    expect(book.dirty()).toBe(false)
    expect(book.canUndo()).toBe(false)
    expect(book.canRedo()).toBe(false)
  })
})
