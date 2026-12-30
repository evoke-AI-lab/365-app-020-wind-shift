// Local standalone playtest. Self-contained, with no portal session or deployment.
import { build,transform } from 'esbuild'
import { readFileSync, mkdirSync,cpSync,writeFileSync,readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const root=resolve(process.argv[2]||'offline')
const read=p=>readFileSync(p,'utf8')
const v=JSON.parse(read('lesson/course.json')).views[0]
const app=JSON.parse(read('365.json'))
const day=JSON.parse(read('lesson/release.json')).day
const options={target:['safari16.4','chrome112','firefox116'], minify:true,charset:'utf8',legalComments:'inline'}
const js=(await build({...options,platform:'browser',format:'iife',bundle:true,write:false,
 entryPoints:['lesson/'+v.entry],loader:{'.deflate':'base64','.mp3':'base64','.jpg':'dataurl','.webp':'dataurl','.png':'dataurl'},
 define:{...Object.fromEntries(Object.entries(JSON.parse(read('lesson/'+v.constants))).map(([k,value])=>[k,JSON.stringify(value)])),'process.env.NEXT_PUBLIC_BASE_PATH':'"."','process.env.NEXT_PUBLIC_365_SLUG':JSON.stringify(app.slug)}
})).outputFiles[0].text
if(/\b(?:localStorage|sessionStorage|indexedDB|AI_API_KEY)\b|document\.cookie|navigator\.serviceWorker|x-365-identity/.test(js))throw Error('Unsafe offline bundle')
const reset=`html,body,main{margin:0;padding:0;background:#071825}body{font-family:system-ui,sans-serif}button{font:inherit;color:inherit;border:none;padding:0;background:transparent}img,svg,canvas{display:block}*:where(:not(dialog)){box-sizing:border-box}img{max-width:100%;height:auto}`
const shared=read('app/globals.css').replace("@import 'tailwindcss';",'')
const css=(await transform(reset+shared+'\n'+v.styles.map(f=>read('lesson/'+f)).join('\n'),{...options,loader:'css'})).code
const digest=createHash('sha256').update(js+css+v.markup+JSON.stringify(app.name))
for(const asset of readdirSync('lesson/resources').sort())digest.update(readFileSync('lesson/resources/'+asset))
const rev=digest.digest('hex').slice(0,12)
const emit=(path,data)=>writeFileSync(resolve(root,path),data)
mkdirSync(root+'/work',{recursive:true})
cpSync('lesson/resources',root+'/work/resources',{recursive:true})
emit('work/main.js',js)
if(app.slug==='sound-cut'){
 const record=Object.fromEntries(readdirSync('lesson/resources').filter(k=>k.endsWith('.mp3')).map(k=>[k,readFileSync('lesson/resources/'+k).toString('base64')]))
 emit('work/film-loader.js','if(location.protocol==="file:"){const s=document.createElement("script");s.src="./work/film.js";document.head.append(s)}')
 emit('work/film.js','if(location.protocol==="file:")globalThis.DD365Film='+JSON.stringify(record))
}
emit('work/main.css',css)
for(const lang of ['zh-HK','en']){
  emit(lang==='en'?'en.html':'index.html',`<!doctype html>
<html data-dd365-review lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0a1e2d"><title>${app.name[lang]} · DD365 ${day}</title>
<link rel="icon" href="./work/resources/app-icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="./work/main.css?v=${rev}"></head>
<body class="${v.className}"><main data-dd365-work="" data-ready="main" lang="${lang}">${v.markup}</main>
${app.slug==='sound-cut'?'<script src="./work/film-loader.js"></script>':''}<script src="./work/main.js?v=${rev}"></script></body></html>`)
}
console.log('DD365 '+day+' · '+rev)
