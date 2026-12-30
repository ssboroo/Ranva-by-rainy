import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'

const origin = 'http://127.0.0.1:38471'
const browser = await chromium.launch({ channel:'msedge', headless:true })
try {
  const page = await browser.newPage({ viewport: {width:1440, height:900} })
  const errors=[]
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  page.on('response',r=>{if(r.url().startsWith(origin) && r.status()>=400)console.log(r.status(),new URL(r.url()).pathname)})
  await page.goto(origin+'/?ranva=desktop',{waitUntil:'domcontentloaded'})
  await page.getByTestId('new-blank-design').first().click({timeout:30000})
  await page.locator('main canvas').first().waitFor({timeout:30000})
  await page.getByRole('button',{name:'Текст',exact:true}).first().click()
  const saving=page.waitForResponse(r=>r.url().includes('/api/designs/') && r.request().method()==='PUT' && r.request().postData()?.includes('Гарчиг нэмэх'))
  await page.getByRole('button',{name:'Гарчиг нэмэх',exact:true}).first().click()
  const saved=await saving
  assert.ok(saved.ok(),'Save failed '+saved.status())
  const check=await page.request.get(saved.url())
  assert.ok(check.ok())
  assert.match(JSON.stringify((await check.json()).pages),/Гарчиг нэмэх/)
  await page.reload({waitUntil:'domcontentloaded'})
  await page.locator('main canvas').first().waitFor()
  await page.getByRole('button',{name:'Татах',exact:true}).first().click()
  await page.getByRole('dialog').first().waitFor()
  assert.deepEqual(errors,[])
  console.log('PASS desktop dashboard, blank design, canvas, Mongolian text, PUT, persisted GET, reload, export dialog')
} finally { await browser.close() }
