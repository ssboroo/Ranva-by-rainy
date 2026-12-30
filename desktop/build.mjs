import {build} from 'esbuild'
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'
import {readFileSync,writeFileSync,cpSync,mkdirSync,rmSync} from 'node:fs'
import {resolve} from 'node:path'
const dist='desktop/dist'
rmSync(dist,{recursive:true,force:true})
mkdirSync(dist,{recursive:true})
cpSync('public',dist,{recursive:true})
cpSync('LICENSE',dist+'/LICENSE.txt')
const style='src/app/globals.css'
const result=await postcss([tailwind({base:resolve('src'),optimize:true})]).process(readFileSync(style,'utf8'),{from:resolve(style),to:resolve(dist,'app.css')})
writeFileSync(dist+'/app.css',result.css)
writeFileSync(dist+'/index.html',`<!doctype html><html lang="mn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ranva by Rainy</title><link rel="stylesheet" href="/app.css"></head><body><div id="root">Ranva by Rainy</div><script type="module" src="/main.js"></script></body></html>`)
await build({
 entryPoints:['desktop/main.tsx'],outdir:dist,bundle:true,format:'esm',target:['chrome115','safari17'],
 splitting:true,chunkNames:'parts/[name]-[hash]',minify:true,jsx:'automatic',platform:'browser',
 alias:{'next/dynamic':resolve('desktop/dynamic.tsx'),'@':resolve('src')},
 define:{'process.env.NODE_ENV':'"production"','process.env.NEXT_PUBLIC_RANVA_DESKTOP':'"1"','process.env':'{}','global':'globalThis'},
 loader:{'.wasm':'file'},legalComments:'eof',
 plugins:[{name:'offline',setup(b){
  b.onLoad({filter:/[\\/]editor[\\/]Editor\.tsx$/},({path})=>({
    loader:'tsx',contents:readFileSync(path,'utf8').replace('  useCollab()','').replace('  useComments()','')
  }))
 }}]
})
