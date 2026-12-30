import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Port. */
export type PortProps = ActionProps

const definition = {
  name: 'Port',
  group: 'infrastructure',
  title: 'Port',
}

export function PortView(props: PortProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
