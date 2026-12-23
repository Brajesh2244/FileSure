import { useEffect } from 'react'
import type { processFilings } from '../data/report'
import { isRecord, type Filing } from '../data/filings'
import { dateLabel, eventText, findingTitle } from '../presentation'
export type Report = ReturnType<typeof processFilings>

function revealSource() {
  const id = window.location.hash.slice(1)
  if (!/^record-\d+$/.test(id)) return
  const row = document.getElementById(id)
  if (!(row instanceof HTMLDetailsElement)) return
  row.open = true
  const parent = row.parentElement?.closest('details')
  if (parent) parent.open = true
  row.scrollIntoView({ block: 'start' })
  row.querySelector('summary')?.focus({preventScroll:true})
}

export function Evidence({report:r}: {report:Report}) {
  useEffect(()=>{ revealSource(); window.addEventListener('hashchange',revealSource)
    return ()=>window.removeEventListener('hashchange',revealSource) },[])
  const annual = new Map<string,Filing[]>()
  for(const f of [...r.timeline,...r.undated]) {
    const key = f.filed?.slice(0,4) ?? 'Date unverified'
    const group = annual.get(key) ?? []
    group.push(f); annual.set(key,group)
  }
  const findings = [...r.findings].sort((a,b)=>Number(b.code === 'suspect-unit')-Number(a.code === 'suspect-unit'))
  return <>
    <div className="story-grid evidence">
      <section className="panel" id="journey" tabIndex={-1}><div className="eyebrow">Company history</div><h2>Company journey</h2><p>Explore events by filing date.</p>
        {[...annual].map(([year,entries])=><details key={year}><summary><b>{year}</b><small>{entries.length} {entries.length===1?'filing':'filings'}</small></summary>
          <ol className="events">{entries.map(f=><li key={f.row}><small>{dateLabel(f.filed)}</small><strong>{f.form}</strong>
            <p>{eventText(f,r.years.some(y=>y.selected?.row===f.row))}</p><a href={'#record-'+f.row}>{f.id} ↗</a></li>)}</ol></details>)}
        {!annual.size && <p>No usable filing events.</p>}</section>
      <section className="panel" id="quality" tabIndex={-1}><div className="eyebrow">Transparency</div><h2>Data quality</h2><p>{findings.length} findings across the supplied filings.</p>
        {findings.map((f,i)=><details key={i}><summary><b>{findingTitle(f)}</b><small>{f.certainty}</small></summary>
          <div className="detail-body"><p>{f.explanation}</p><p><strong>How we handle it</strong><br/>{f.handling}</p>
            <div className="refs">{f.sources.map(s=><a key={s.row} href={'#record-'+s.row}>{s.id ?? 'Record'} · row {s.row}</a>)}</div></div></details>)}</section>
    </div>
    <section id="sources" className="panel records" tabIndex={-1}><div className="eyebrow">Original evidence</div><h2>Source records</h2>
      <details><summary><b>Inspect {r.originalCount} original filings</b><small>{r.uniqueIdCount} unique IDs</small></summary>
        {r.records.map((raw,i)=>{
          const row=isRecord(raw)?raw:{}
          return <details className="source-row" key={i} id={'record-'+(i+1)}><summary><b>{i+1}. {typeof row.id === 'string'?row.id:'Unidentified record'}</b><span>{typeof row.form==='string'?row.form:'Invalid form'}</span></summary>
          <pre>{JSON.stringify(raw,null,2)}</pre></details>
        })}</details></section>
  </>
}
