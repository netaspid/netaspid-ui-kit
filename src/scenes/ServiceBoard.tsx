import { HistoryButtons } from '../controls/HistoryButtons'
import { Options } from '../domain/Selection'
import type { ServiceBoardProps } from './types'
import { useServiceBoard } from './useServiceBoard'

export function ServiceBoard(props: ServiceBoardProps) {
  const { stages } = props
  const { h, tasksFor, move, dragOver, drop, dragStart } = useServiceBoard(props)
  return (
    <section className="ns-panel">
      <div className="ns-grid">
        {stages.map((stage) => (
          <section className="ns-panel" key={stage} onDragOver={dragOver} onDrop={drop(stage)}>
            <h3>{stage}</h3>
            {tasksFor(stage).map((task) => (
              <article key={task.id} draggable onDragStart={dragStart(task)}>
                <strong>{task.name}</strong>
                <Options label={task.name} items={stages} value={stage} onChange={(s) => move(task.id, s)} />
              </article>
            ))}
          </section>
        ))}
      </div>
      <div className="ns-row">
        <HistoryButtons history={h} />
      </div>
    </section>
  )
}
