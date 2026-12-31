import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const pages = [
  { title: 'Woche 1 · 4.–10. Januar 2027', event: 'Mo · 18 Uhr · Kochabend', meal: 'Gemüsesuppe', task: 'Tisch decken', item: 'Möhren' },
  { title: 'Woche 2 · 11.–17. Januar 2027', event: 'Di · 17 Uhr · Spieleabend', meal: 'Ofenkartoffeln', task: 'Spiele auswählen', item: 'Kartoffeln' }
]
const html = await readFile(new URL('./index.html', import.meta.url))
const client = await readFile(new URL('./ansicht.mjs', import.meta.url))
const server = createServer((req,res) => {
  const end = (status, type, body) => {
    res.writeHead(status, {'Content-Type': type+'; charset=utf-8','Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff', 'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'"})
    res.end(body)
  }
  if (req.headers.host !== '127.0.0.1:'+server.address().port || req.method !== 'GET') return end(403,'text/plain','Gesperrt')
  const url = new URL(req.url,'http://127.0.0.1')
  if (url.pathname === '/') return end(200,'text/html',html)
  if (url.pathname === '/ansicht.mjs') return end(200,'text/javascript',client)
  if (!/^\/woche\/[01]$/.test(url.pathname)) return end(404,'text/plain','Unbekannt')
  if (url.searchParams.get('fehler') === '1') return end(503,'application/json','{"error":"Testfehler"}')
  end(200,'application/json',JSON.stringify(pages[Number(url.pathname.at(-1))]))
})
const test = process.argv.includes('--test')
server.on('error',e=>{ console.error(e.code === 'EADDRINUSE' ? 'Port 8787 ist belegt.' : e.message); process.exitCode = 1 })
server.listen(test ? 0 : 8787,'127.0.0.1',async ()=>{
  const base = 'http://127.0.0.1:'+server.address().port
  if (!test) return console.log('Demo öffnen: '+base+'   ·   Ende mit Strg+C')
  try {
    const {ladeWoche} = await import('./ansicht.mjs')
    const get = path=>fetch(base+path)
    assert.equal((await get('/')).status,200)
    assert.equal((await get('/ansicht.mjs')).status,200)
    let stand = await ladeWoche(get,null,0,false)
    assert.deepEqual(stand.daten,pages[0])
    stand = await ladeWoche(get,stand,1,true)
    assert.equal(stand.fehler,'HTTP 503')
    assert.deepEqual(stand.daten,pages[0])
    assert.equal(stand.ziel,1)
    stand = await ladeWoche(get,stand,stand.ziel,false)
    assert.deepEqual(stand.daten,pages[1])
    assert.equal(stand.fehler,'')
    assert.equal((await get('/woche/8')).status,404)
    assert.equal((await get('/demo.mjs')).status,404)
    assert.equal((await fetch(base+'/',{method:'POST'})).status,403)
    console.log('OK · Abruf, 503, alter Stand, Wiederholung, Pfade und Methode')
  } finally {server.close()}
})
