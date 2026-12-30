import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Status of system. */
export type HealthProps = ActionProps

const definition = {
  name: 'Health',
  group: 'infrastructure',
  title: 'Status of system',
}

export function HealthView(props: HealthProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
