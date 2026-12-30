import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Replication. */
export type ReplicationProps = ActionProps

const definition = {
  name: 'Replication',
  group: 'infrastructure',
  title: 'Replication',
}

export function ReplicationView(props: ReplicationProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
