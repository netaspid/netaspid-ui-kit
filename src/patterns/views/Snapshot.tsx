import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Picture. */
export type SnapshotProps = ActionProps

const definition = {
  name: 'Snapshot',
  group: 'infrastructure',
  title: 'Picture',
}

export function SnapshotView(props: SnapshotProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
