import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Controller. */
export type ControllerProps = ActionProps

const definition = {
  name: 'Controller',
  group: 'infrastructure',
  title: 'Controller',
}

export function ControllerView(props: ControllerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
