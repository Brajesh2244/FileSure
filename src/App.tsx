import { useEffect } from 'react'
import { Header } from './components/Header'
import { Icon, type IconName } from './components/Icon'
import { Evidence, type Report } from './components/Evidence'
import { Performance } from './components/Performance'
import { loadCompanyReport } from './data/source'
import { compactMoney, fullMoney, percentage, dateLabel, fy, story } from './presentation'
import carton from './assets/carton.svg'
import './report.css'

function Overview({report:r}: {report:Report}) {
  const name = r.company ?? 'Company name unavailable'
  const suffix = name.match(/\s+(Private Limited|Limited)$/i)?.[1]
  const first = r.years[0]
  const inc = r.timeline.find(f=>f.form==='Incorporation')
  return <section id="overview" className="hero" tabIndex={-1} aria-labelledby="company"><div className="wrap hero-content">
    <div className="intro"><div className="eyebrow">Company overview · Fictional data</div>
      <h1 id="company">{suffix ? name.slice(0,-suffix.length).trim() : name}{suffix && <span>{suffix}<b className="accent">.</b></span>}</h1>
      <p>{r.originalCount ? story(r.years) : 'No filings available.'}</p>
      <div className="facts">{inc && <span><Icon name="building"/>Incorporation filed {dateLabel(inc.filed)}</span>}
        {first && r.latest && <span><Icon name="calendar"/>{fy(first.financialYear)} to {fy(r.latest.financialYear)}</span>}</div>
    </div><img className="hero-art" src={carton} alt="" width="600" height="440"/></div></section>
}

export function Dashboard({report:r}: {report:Report}) {
  useEffect(() => { document.title = (r.company ?? 'Company profile') + ' · A Company’s Story' }, [r.company])
  const last = r.latest
  const metrics: [string,string,IconName,string][] = [
    ['Revenue',compactMoney(last?.revenueInr ?? null),'wallet',fullMoney(last?.revenueInr ?? null)],
    ['Profit / loss',compactMoney(last?.profitInr ?? null),'rupee',fullMoney(last?.profitInr ?? null)],
    ['Profit margin',percentage(last?.marginPct ?? null),'percent','Calculated from reported figures'],
    ['Years reported',r.reportedYears + ' of ' + r.totalYears,'calendar','Financial years with selected accounts'],
  ]
  const flagged = r.years.filter(y=>y.unitNeedsReview)
  return <><a className="skip" href="#overview">Skip to company overview</a><Header/>
    <main><Overview report={r}/><div className="wrap dashboard">
      <section id="financials" tabIndex={-1} aria-labelledby="snapshot"><div className="section-heading"><h2 id="snapshot">Financial snapshot</h2>
        {last && <span className="period"><Icon name="calendar"/>{fy(last.financialYear)}</span>}</div>
        <dl className="metrics">{metrics.map(([label,value,icon,detail])=><div key={label} className="metric"><dt><Icon name={icon}/>{label}</dt>
          <dd>{value}</dd><small className="metric-note">{detail}</small></div>)}</dl>
      </section>
      {flagged.map(y=><div className="unit-note" key={y.financialYear}><Icon name="info"/><div><b>{fy(y.financialYear)} · Check reported unit</b>
        <p>Revenue is shown as filed at {fullMoney(y.revenueInr)}. Growth comparisons involving this year are withheld.</p></div><a href="#quality">Review findings ↓</a></div>)}
      <Performance years={r.years}/><Evidence report={r}/>
    </div></main><footer className="wrap"><span>A Company’s Story</span><a href="#overview">Back to top <Icon name="up"/></a></footer></>
}

function readReport() {
  try { return loadCompanyReport() }
  catch { return null }
}
const report = readReport()
export default function App() {
  return report ? <Dashboard report={report}/> : <main className="wrap dashboard"><div className="panel"><div className="eyebrow">Company overview</div>
    <h1>Filings unavailable</h1><p>The filings file could not be read. Check that it contains valid JSON with a filings array.</p></div></main>
}
