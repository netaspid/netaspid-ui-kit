import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Logical disk. */
export type LUNProps = ActionProps

const definition = {
  name: 'LUN',
  group: 'infrastructure',
  title: 'Logical disk',
}

export function LUNView(props: LUNProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
