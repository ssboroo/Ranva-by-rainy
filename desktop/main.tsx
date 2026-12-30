import React, {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {db,fresh,loadLibrary,openDesign,flush,invoke} from './storage'
import {useAppStore} from '@/store/app-store'
import {useEditorStore} from '@/store/editor-store'
import Editor from '@/components/editor/Editor'
import {Toaster} from '@/components/ui/toaster'
import {RanvaAbout} from '@/components/RanvaAbout'
import {Logo} from '@/components/logo'

function Projects(){
 const [list,set]=useState([]),[about,show]=useState(false)
 useEffect(()=>{db('design','list').then(set).catch(e=>alert(String(e)))},[])
 return <main className="min-h-screen overflow-auto bg-[#101118] text-white p-10">
  <header className="flex items-center justify-between"><Logo/><button onClick={()=>show(true)}>Тухай</button></header>
  <h1 className="text-3xl font-bold mt-12 mb-5">Миний төслүүд</h1>
  <div className="flex gap-3 flex-wrap mb-8">{[[1920,1080],[1080,1080],[1080,1920],[1240,1754]].map(([w,h])=><button className="px-5 py-3 bg-indigo-600 rounded-xl" key={w+'x'+h} onClick={()=>fresh(w,h)}>+ {w} × {h}</button>)}</div>
  <div className="grid grid-cols-3 xl:grid-cols-5 gap-5">{list.map(doc=><button className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10" key={doc.id} onClick={async()=>openDesign(await db('design','get',doc.id))}>
    <div className="aspect-video rounded-lg mb-2 bg-black/30">{doc.thumbnail&&<img className="w-full h-full object-contain" src={doc.thumbnail}/>}</div>
    <p className="truncate">{doc.name}</p><small>{doc.width} × {doc.height} · {new Date(doc.updatedAt).toLocaleDateString('mn-MN')}</small>
  </button>)}</div><RanvaAbout open={about} onOpenChange={show}/>
 </main>
}
function App(){
 const view=useAppStore(s=>s.view),id=useAppStore(s=>s.pendingDesign?.id)
 return <>{view==='editor'?<Editor key={id}/>:<Projects/>}<Toaster/></>
}
async function start(){
 await loadLibrary()
 await fresh()
 const root=createRoot(document.getElementById('root'))
 root.render(<App/>)
 await window.__TAURI__.window.getCurrentWindow().onCloseRequested(async event=>{
  event.preventDefault()
  try{await flush();await window.__TAURI__.window.getCurrentWindow().destroy()}
  catch(e){alert('Хадгалж чадсангүй. '+String(e))}
 })
 if(await invoke('check_mode')){
  const {verify}=await import('./verify')
  await verify()
 }
}
start().catch(async e=>{
 document.body.textContent='Ranva эхэлсэнгүй. '+String(e)
 if(await invoke('check_mode'))await invoke('result',{report:JSON.stringify({ok:false,error:String(e)})})
})
