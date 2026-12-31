export async function ladeWoche(get,alt,ziel,fehler){
  try {
    const res=await get('/woche/'+ziel+(fehler?'?fehler=1':''))
    if(!res.ok) throw new Error('HTTP '+res.status)
    const daten=await res.json()
    return {daten,ziel,fehler:''}
  } catch(e) {return {daten:alt?.daten??null,ziel,fehler:e.message}}
}

if(typeof document!=='undefined'){
  const el=id=>document.getElementById(id)
  let stand=null
  async function wechseln(ziel,simulieren=false){
    const auswahl=document.querySelectorAll('button')
    auswahl.forEach(b=>b.disabled=true)
    const neu=await ladeWoche(fetch,stand,ziel,simulieren)
    if(neu.daten && !neu.fehler){
      for(const name of ['title','meal','event','task','item']) el(name).textContent=neu.daten[name]
      for(const feld of document.querySelectorAll('input')) feld.checked=false
    }
    stand=neu
    el('status').textContent=neu.fehler ? 'Woche '+(ziel+1)+' konnte nicht geladen werden ('+neu.fehler+'). '+(neu.daten?'Der letzte Stand bleibt sichtbar.':'Bitte erneut versuchen.') : 'Aktueller Stand'
    el('status').className=neu.fehler?'warn':''
    el('retry').hidden=!neu.fehler
    auswahl.forEach(b=>b.disabled=false)
  }
  el('start').onclick=()=>wechseln(0)
  el('next').onclick=()=>wechseln(1)
  el('fail').onclick=()=>wechseln(1,true)
  el('retry').onclick=()=>wechseln(stand.ziel)
  wechseln(0)
}
