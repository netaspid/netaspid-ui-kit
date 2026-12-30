import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Access routes. */
export type MultipathProps = WidgetProps

const definition = {
  name: 'Multipath',
  group: 'infrastructure',
  title: 'Access routes',
}

export function MultipathView(props: MultipathProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
