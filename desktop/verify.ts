import {db,invoke,flush,home} from './storage'
import {useEditorStore} from '@/store/editor-store'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function waitFor(fn,label){
 for(let i=0;i<180;i++){const el=fn();if(el)return el;await sleep(100)}
 throw Error(label+': '+document.body.innerText.slice(0,500))
}
export async function verify(){
 let report
 try{
  await waitFor(()=>document.querySelector('main canvas'),'canvas')
  const text=await waitFor(()=>document.querySelector('button[aria-label="Текст"]'),'text')
  if(useEditorStore.getState().panel!=='text')text.click()
  const button=await waitFor(()=>document.querySelector('button[aria-label="Гарчиг нэмэх"]'),'heading')
  button.click()
  await waitFor(()=>useEditorStore.getState().pages[0].elements.length,'add')
  const id=useEditorStore.getState().designId
  await flush()
  const record=await db('design','get',id)
  if(record.pages[0].elements[0].text!=='Гарчиг нэмэх')throw Error('SQLite')
  await home()
  const saved=await waitFor(()=>[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Нэргүй дизайн')),'project list')
  saved.click()
  await waitFor(()=>document.querySelector('main canvas')&&useEditorStore.getState().pages[0].elements.length,'reopen')
  const exp=await waitFor(()=>document.querySelector('button[aria-label="Татах"]'),'export')
  exp.click()
  await waitFor(()=>document.querySelector('[role=dialog]'),'export dialog')
  const download=await waitFor(()=>[...document.querySelectorAll('[role=dialog] button')].find(b=>b.innerText.includes('PNG татах')),'PNG')
  let url=''
  const click=HTMLAnchorElement.prototype.click
  HTMLAnchorElement.prototype.click=function(){if(this.download) url=this.href;else click.call(this)}
  try{
    download.click()
    await waitFor(()=>url.startsWith('data:image/png;base64,iVBORw0KGgo')&&url.length>1024,'PNG encoder')
  } finally { HTMLAnchorElement.prototype.click=click }
  const {fonts}=await (await fetch('/api/fonts/site')).json()
  if(fonts.length!==29)throw Error('Missing fonts')
  for(const f of fonts){
    const r=await fetch('/api/fonts/site/'+f.weights[400])
    if(!r.ok || (await r.arrayBuffer()).byteLength<10000)throw Error(f.family)
  }
  const brand=await (await fetch('/api/brand-kits',{method:'POST',body:JSON.stringify({name:'Тест'})})).json()
  if(!(await db('brand','get',brand.id))?.name)throw Error('Brand')
  const state=useEditorStore.getState, elements=()=>state().pages[0].elements
  const checks=['PNG bytes','29 local fonts','brand kit']
  function check(value,label){if(!value)throw Error(label);checks.push(label)}
  const first=elements()[0].id
  state().updateElements([first],{text:'Өвөл Үүл',rotation:30})
  check(elements()[0].text==='Өвөл Үүл'&&elements()[0].rotation===30,'edit and rotate')
  state().undo()
  check(elements()[0].text==='Гарчиг нэмэх','undo')
  state().redo()
  check(elements()[0].text==='Өвөл Үүл','redo')
  state().setSelection([first])
  state().duplicateSelection()
  check(elements().length===2,'duplicate')
  state().moveLayer(first,'front')
  check(elements()[1].id===first,'layer order')
  state().setSelection(elements().map(e=>e.id))
  state().groupSelection()
  check(elements().length===1&&elements()[0].type==='group','group')
  state().ungroupSelection()
  check(elements().length===2,'ungroup')
  state().setSelection([elements()[0].id])
  state().deleteSelection()
  check(elements().length===1,'delete')
  state().addPage()
  state().duplicatePage(0)
  check(state().pages.length===3,'add and duplicate page')
  state().deletePage(2)
  check(state().pages.length===2,'delete page')
  state().setCurrentPage(1)
  state().setPageBackground({type:'solid',color:'#123456'})
  await flush()
  check((await db('design','get',id)).pages[1].background.color==='#123456','persist page background')
  const types=await import('@/lib/types')
  const parts=[...['rect','ellipse','triangle','star','polygon'].map(t=>types.createShapeElement(t)),types.createLineElement(),types.createFrameElement('circle'),types.createStickerElement('🌧️'),types.createTableElement(),...types.CHART_KINDS.map(k=>types.createChartElement(k))]
  for(const part of parts)state().addElement(part)
  await flush()
  const page=(await db('design','get',id)).pages[1]
  for(const part of parts)check(page.elements.some(e=>e.id===part.id&&e.type===part.type),'persist '+part.type+' '+(part.kind||''))
  const post=async (path,input)=>(await fetch(path,{method:'POST',body:JSON.stringify(input)})).json()
  const template=await post('/api/templates/user',{name:'Туршилт',pages:[page]})
  check(JSON.stringify((await db('template','get',template.id)).pages[0])===JSON.stringify(page),'custom template')
  const png=new Blob([Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/png'})
  const media=await post('/api/media',{name:'test.png',size:png.size,mime:'image/png'})
  const path='/api/media/'+media.id
  for(const [offset,body] of [[0,png.slice(0,128)],[128,png.slice(128)]])
    check((await fetch(path+'?offset='+offset,{method:'PATCH',body})).ok,'media chunk '+offset)
  check((await fetch(path,{method:'PUT'})).ok,'media library')
  const image=new Image()
  image.src=window.ranvaMedia(media.id)
  await image.decode()
  check(image.naturalWidth>0&&image.naturalHeight>0,'local PNG decode')
  report={ok:true,checks:[...checks,'canvas','Mongolian text','SQLite','reopen','export dialog']}
 }catch(e){report={ok:false,error:String(e)}}
 await invoke('result',{report:JSON.stringify(report)})
}
