import { RANVA_FONTS } from '@/lib/fonts/ranva'
import { useEditorStore } from '@/store/editor-store'
import { useAppStore } from '@/store/app-store'
import { createPage } from '@/lib/types'

export const { invoke, convertFileSrc } = window.__TAURI__.core
export const db = async (bucket,action,id='',doc=null) =>
  JSON.parse(await invoke('data',{ bucket,action,id,body:JSON.stringify(doc) }))
const get = id => db('design','get',id)
const now=()=>new Date().toISOString()
const files=new Map()
const mediaUrl=id=>files.get(id) || ''
window.ranvaMedia=mediaUrl
let queue=Promise.resolve()
function write(id,patch) {
  const job=queue.then(async()=>{
    const old=await get(id)
    const doc={source:'desktop',createdAt:now(),thumbnail:null,...old,...patch,updatedAt:now(),id}
    if(!doc.pages?.length) throw new Error('Хоосон өгөгдлийг хадгалахгүй.')
    await db('design','put',id,doc)
    return doc
  })
  queue=job.catch(()=>{})
  return job
}
export async function flush(){
  const s=useEditorStore.getState()
  if(!s.designId || s.readOnly || !s.dirty) return queue
  const doc=await write(s.designId,{name:s.designName,pages:s.pages,width:s.width,height:s.height})
  if(useEditorStore.getState().designId===s.designId){
    s.setBaseUpdatedAt(doc.updatedAt)
    s.markSaved(s.version)
  }
}
export async function openDesign(doc){
  await flush()
  useEditorStore.getState().loadDesign(doc)
  useAppStore.setState({view:'editor',pendingDesign:doc})
}
export function fresh(w=1920,h=1080) {
  const id=crypto.randomUUID()
  return openDesign({id,name:'Нэргүй дизайн',pages:[createPage()],width:w,height:h,source:'desktop',thumbnail:null,createdAt:now(),updatedAt:now()})
}
export async function home(){
  try { await flush(); useAppStore.setState({view:'dashboard',pendingDesign:null}) }
  catch(e){ alert('Хадгалах боломжгүй. '+String(e)) }
}
export async function loadLibrary(){
  const items=await db('library','list')
  for(const i of items) files.set(i.id,convertFileSrc(i.path))
  return items
}
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json'}})
const nativeFetch=window.fetch.bind(window)
const pending=new Map()
const read64=blob=>new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(String(reader.result).split(',')[1])
  reader.onerror=reject
  reader.readAsDataURL(blob)
})
async function local(url,opts){
  const path=url.pathname
  const method=opts.method||'GET'
  const input=typeof opts.body==='string' ? JSON.parse(opts.body) : {}
  if(path==='/api/designs')return json({designs:await db('design','list'),nextCursor:null})
  if(/^\/api\/designs\/[^/]+$/.test(path)){
    const id=path.split('/').pop()
    const value=method==='PUT'?await write(id,input):await get(id)
    return value?json(value):json({error:'Төсөл алга.'},404)
  }
  if(path==='/api/templates/user'){
    if(method==='GET')return json({templates:await db('template','list')})
    if(method==='DELETE')return json(await db('template','remove',url.searchParams.get('id')))
    const id=crypto.randomUUID(), doc={...input,id,createdAt:now(),updatedAt:now()}
    await db('template','put',id,doc)
    return json(doc,201)
  }
  if(path==='/api/fonts/site')return json({fonts:RANVA_FONTS})
  if(path.startsWith('/api/fonts/site/'))return nativeFetch('/ranva-fonts/'+path.split('/').pop())
  if(path==='/api/fonts/ttf'){
    const f=RANVA_FONTS.find(f=>f.family===url.searchParams.get('family'))
    if(f)return json({url:'/ranva-fonts/'+f.weights[400],family:f.family,weight:400,italic:false,source:'site'})
  }
  if(path==='/api/fonts/custom'){
    if(method==='GET')return json({fonts:(await loadLibrary()).filter(f=>f.family&&!f.hidden).map(f=>({...f,url:mediaUrl(f.id)}))})
    if(method==='DELETE'){
      const id=url.searchParams.get('id'),doc=await db('library','get',id)
      if(doc)await db('library','put',id,{...doc,hidden:true})
      return json({ok:true})
    }
    const ext=url.searchParams.get('ext')
    if(!['ttf','otf','woff','woff2'].includes(ext))return json({},400)
    const id=crypto.randomUUID()+'.'+ext
    const path=await invoke('media',{id,offset:0,chunk:await read64(new Blob([opts.body]))})
    const doc={id,path,family:url.searchParams.get('family'),format:ext,createdAt:now(),size:opts.body.byteLength,mime:'font/'+ext}
    await db('library','put',id,doc)
    files.set(id,convertFileSrc(path))
    const font={...doc,url:mediaUrl(id)}
    const {registerCustomFont}=await import('@/lib/fonts/loader')
    await registerCustomFont(font)
    return json(font,201)
  }
  if(path==='/api/media/library'){
    const items=(await loadLibrary()).filter(x=>!x.hidden&&!x.family)
    return json({items,usedBytes:items.reduce((v,i)=>v+i.size,0),quotaBytes:0})
  }
  if(path.startsWith('/api/media/library/')){
    const id=path.split('/').pop(), doc=await db('library','get',id)
    if(!doc)return json({},404)
    if(method==='DELETE')doc.hidden=true
    else doc.name=input.name
    await db('library','put',id,doc)
    return json({ok:true})
  }
  if(path==='/api/media' && method==='POST'){
    const ext=String(input.name).split('.').pop().toLowerCase().replace(/^jpeg$/,'jpg')
    const id=crypto.randomUUID()+'.'+ext
    pending.set(id,{...input,id,createdAt:now()})
    return json({id},201)
  }
  if(path.startsWith('/api/media/')){
    const id=path.split('/').pop()
    if(method==='GET')return nativeFetch(mediaUrl(id))
    const item=pending.get(id)
    if(!item)return json({},404)
    if(method==='PATCH'){
      item.path=await invoke('media',{id,offset:Number(url.searchParams.get('offset')),chunk:await read64(opts.body)})
      item.bytes=(item.bytes||0)+opts.body.size
    }else if(method==='PUT'){
      if(!item.path||item.bytes!==item.size)return json({error:'Файл дутуу байна.'},400)
      await db('library','put',id,item)
      files.set(id,convertFileSrc(item.path)); pending.delete(id)
    }
    return json({id})
  }
  if(path==='/api/brand-kits'){
    if(method==='GET') return json({kits:await db('brand','list')})
    const id=method==='POST'?crypto.randomUUID():url.searchParams.get('id')
    if(!id)return json({error:'Багцын дугаар алга.'},400)
    if(method==='DELETE')return json(await db('brand','remove',id))
    const doc={...input,id,updatedAt:now()}
    await db('brand','put',id,doc)
    return json(doc,method==='POST'?201:200)
  }
  if(path.endsWith('/available'))return json({available:false})
  if(path.endsWith('/capabilities'))return json({available:false,features:{}})
  return json({error:'Энэ үйлдэл онлайн үйлчилгээ шаарддаг.'},503)
}
window.fetch=async (arg,opts={})=>{
  const url=new URL(arg instanceof Request ? arg.url : String(arg),location.href)
  if(url.protocol===location.protocol && url.host===location.host && url.pathname.startsWith('/api/')){
    try{return await local(url,opts)}catch(e){console.error(e);return json({error:String(e)},500)}
  }
  return nativeFetch(arg,opts)
}

window.ranvaHome=home
window.ranvaOpen=openDesign
