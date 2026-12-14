import { content } from '../data/content'
import { Icon } from './Primitives'

const { preview } = content

function TimesheetScreen() {
  const ui = preview.first
  return <>
    <div className="screen-top"><b>{preview.titles[0]}</b><span>{ui.day}</span></div>
    <small>{ui.tag}</small><strong className="screen-title">{ui.greeting}</strong><span className="screen-period">{ui.period}</span>
    <div className="screen-chart">
      <div><b>{ui.total}</b><span> {ui.unit}</span></div><small>{ui.target}</small>
      <div className="screen-bars">{ui.days.map((day, index) => <span key={`${day}-${index}`}><i />{day}</span>)}</div>
    </div>
    <div className="screen-activity"><b>{ui.activity}</b><span>↗</span></div>
    <div className="screen-rows">{ui.rows.map((row, i) => <div key={row}><i><Icon name="clock" size={10} /></i>{row}<span>{ui.hours[i]}</span></div>)}</div>
    <div className="screen-tabs">{ui.nav.map((label, i) => <span key={label}><i>{['⌂', '▤', '◎'][i]}</i>{label}</span>)}</div>
  </>
}

function SecondScreen() {
  const ui = preview.second
  return <>
    <div className="screen-top"><b>{preview.titles[1]}</b><span>{ui.day}</span></div>
    <small>{ui.tag}</small><strong className="screen-title">{ui.greeting}</strong><span className="screen-period">{ui.period}</span>
    <div className="screen-map"><i /><i /><i /><b>✦</b></div>
    <div className="screen-fields">{ui.fields.map(field => <span key={field}>{field}<b>↗</b></span>)}</div>
    <div className="screen-action">{ui.action}</div>
  </>
}

export function Phone({ screen = 0, cycle = false }: { screen?: number; cycle?: boolean }) {
  return <div className="device" aria-hidden="true">
    <div className="device-body">
      <div className="device-island" />
      {cycle ? <><div className="device-screen screen-primary"><TimesheetScreen /></div><div className="device-screen screen-secondary"><SecondScreen /></div></> : <div className={`device-screen${screen ? ' screen-alt' : ''}`}>{screen ? <SecondScreen /> : <TimesheetScreen />}</div>}
    </div>
  </div>
}
