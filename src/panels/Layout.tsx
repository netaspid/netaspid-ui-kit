import { Slider } from '../base/fields/Slider'
import { TimeSeries } from '../charts/Series'
import { Reorder } from '../controls/Choices'
import { HistoryButtons } from '../controls/HistoryButtons'
import { orderedKeys } from '../controls/values'
import { useHistory } from '../hooks/useHistory'
import { useValue } from '../hooks/useValue'
import type { DashboardGridProps, ResizablePaneProps, SharedCursorProps } from './types'

export function ResizablePane({ label, left, right, ...props }: ResizablePaneProps) {
  const [width, change] = useValue(props, 50)
  return (
    <section className="ns-panel">
      <Slider
        label={label}
        min={10}
        max={90}
        value={width}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
      <div style={{ display: 'grid', gridTemplateColumns: width + '% minmax(0,1fr)' }}>
        <div className="ns-scroll">{left}</div>
        <div className="ns-scroll">{right}</div>
      </div>
    </section>
  )
}

export function DashboardGrid({ panels, label, ...props }: DashboardGridProps) {
  const ids = panels.map((panel) => panel.id)
  const h = useHistory<readonly string[]>(props, ids)
  const visible = orderedKeys(ids, h.present)
  return (
    <section className="ns-stack">
      <Reorder options={ids} label={label} value={visible} onChange={h.commit} />
      <div className="ns-row">
        <HistoryButtons history={h} />
      </div>
      <div className="ns-grid">
        {visible.map((id) => {
          const panel = panels.find((p) => p.id === id)!
          return (
            <article key={id} className="ns-panel">
              <h3>{panel.title}</h3>
              {panel.content}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function SharedCursor({ charts, ...props }: SharedCursorProps) {
  const [cursor, change] = useValue(props, 0)
  return (
    <div className="ns-grid">
      {charts.map((chart) => (
        <TimeSeries key={chart.label} {...chart} value={cursor} onChange={change} />
      ))}
    </div>
  )
}
