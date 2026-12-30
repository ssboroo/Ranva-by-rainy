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
  await waitFor(()=>document.querySelector('[role=dialog]'),'export dialog','PNG bytes','29 local fonts','brand kit')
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
  report={ok:true,checks:['canvas','Mongolian text','SQLite','reopen','export dialog']}
 }catch(e){report={ok:false,error:String(e)}}
 await invoke('result',{report:JSON.stringify(report)})
}
