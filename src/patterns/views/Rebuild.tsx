import { PatternHost } from '../Pattern'
import type { StateProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** RAID rebuild. */
export type RebuildProps = StateProps<{ progress: number; running: boolean }>

const definition = {
  name: 'Rebuild',
  group: 'infrastructure',
  title: 'RAID rebuild',
}

export function RebuildView(props: RebuildProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
