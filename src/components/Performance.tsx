import { useState } from 'react'
import type { FinancialYear } from '../data/report'
import { compactMoney, fullMoney, fy, percentage } from '../presentation'

function note(y: FinancialYear) {
  if (y.status === 'missing') return 'No accounts supplied'
  if (y.status === 'conflict') return 'Conflicting statements'
  if (y.unitNeedsReview) return 'Check reported unit'
  if (y.selected?.revised) return 'Revised accounts'
  if (y.comparison === 'suspect-unit') return 'Prior year’s unit needs review'
  if (y.comparison === 'opening-period') return 'Opening period may be shorter'
  return ''
}

function Plot({ years, field, selected, choose, dismiss }: {
  years: FinancialYear[]; field: 'revenueInr' | 'profitInr'; selected: number
  choose: (i: number) => void; dismiss: () => void
}) {
  const values = years.map(y => y[field] ?? 0)
  const high = Math.max(0, ...values)
  const low = Math.min(0, ...values)
  const range = high - low || 1
  const baseline = -low / range * 100
  const label = field === 'revenueInr' ? 'Revenue' : 'Profit / loss'
  return <div className="plot">
    <div className="plot-title"><strong>{label}</strong><span>{compactMoney(low)} – {compactMoney(high)}</span></div>
    <div className="bars" onMouseLeave={dismiss}>
      <i className="baseline" style={{bottom: baseline + '%'}} /><span aria-hidden="true" className="zero-label" style={{bottom:baseline+'%'}}>0</span>
      {years.map((y, i) => {
        const value = y[field]
        const title = fy(y.financialYear) + ' · ' + fullMoney(value)
        return <button key={y.financialYear} type="button" aria-label={label + ', ' + title}
          className={'column ' + (selected === i ? 'chosen ' : '') + (value === null ? 'absent' : '')}
          onMouseEnter={() => choose(i)} onFocus={() => choose(i)} onClick={() => choose(i)}
          onKeyDown={e => { if (e.key === 'Escape') dismiss() }} onBlur={dismiss}>
          {value !== null && <i className={'bar ' + (field === 'profitInr' ? value < 0 ? 'negative' : 'positive' : '')}
            style={{height: Math.abs(value) / range * 100 + '%', bottom: (value < 0 ? baseline + value / range * 100 : baseline) + '%'}} />}
          <span className="tick">{y.financialYear.slice(-2)}{y.unitNeedsReview ? '*' : y.selected?.revised ? 'ʳ' : value === null ? '–' : ''}</span>
        </button>
      })}
    </div>
  </div>
}

export function Performance({years}: {years: FinancialYear[]}) {
  const [table, setTable] = useState(false)
  const [index, setIndex] = useState(Math.max(0, years.length - 1))
  const [tip, setTip] = useState(false)
  const current = years[index]
  function choose(i: number) { setIndex(i); setTip(true) }
  return <section className="panel performance" aria-labelledby="performance-heading">
    <div className="section-heading"><div><h2 id="performance-heading">Financial performance</h2>
      <p>Annual accounts · Indian rupees</p></div>
      <div className="switch" aria-label="Financial view" role="group">{['Chart','Table'].map((v,i) =>
        <button key={v} aria-pressed={table === Boolean(i)} onClick={() => setTable(Boolean(i))}>{v}</button>)}</div></div>
    {!years.length ? <p>No accounts supplied.</p> : table ? <div className="table-wrap" tabIndex={0} aria-label="Annual results, scroll if needed"><table>
      <caption>Annual results in exact rupees. YoY compares adjacent, comparable years.</caption>
      <thead><tr>{['Financial year','Revenue','Profit / loss','Margin','Revenue YoY','Profit change','Margin change','Filing'].map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{years.map(y=><tr key={y.financialYear}><th scope="row">{fy(y.financialYear)}<small>{note(y)}</small></th>
        <td>{fullMoney(y.revenueInr)}</td><td>{fullMoney(y.profitInr)}</td><td>{percentage(y.marginPct)}</td>
        <td>{percentage(y.yoy?.revenueGrowthPct ?? null)}</td><td>{fullMoney(y.yoy?.profitChangeInr ?? null)}</td>
        <td>{y.yoy?.marginChangePp != null ? y.yoy.marginChangePp.toFixed(2) + ' pp' : 'Unavailable'}</td>
        <td>{y.selected ? <a href={'#record-'+y.selected.row}>{y.selected.id}</a> : '—'}</td></tr>)}</tbody></table></div> :
    <div className="chart-grid"><div className="plots">
      {(['revenueInr','profitInr'] as const).map(field=><Plot key={field} {...{years,field,selected:index,choose}} dismiss={()=>setTip(false)} />)}
      <small>FY ending year · separate scales · – unavailable · ʳ revised · * unit under review</small>
    </div><aside className="year-readout">
      <label htmlFor="year">Explore a financial year</label>
      <select id="year" value={index} onChange={e=>{setIndex(Number(e.target.value));setTip(false)}}>{years.map((y,i)=><option key={y.financialYear} value={i}>{fy(y.financialYear)}</option>)}</select>
      <dl>{[['Revenue',fullMoney(current.revenueInr)],['Profit / loss',fullMoney(current.profitInr)],['Profit margin',percentage(current.marginPct)]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {note(current) && <small>{note(current)}</small>}
      {current.selected && <a href={'#record-'+current.selected.row}>{current.selected.id} ↗</a>}
    </aside>{tip && <div className="chart-tip" role="tooltip">{fy(current.financialYear)} · Revenue {fullMoney(current.revenueInr)} · Profit {fullMoney(current.profitInr)}</div>}</div>}
  </section>
}
