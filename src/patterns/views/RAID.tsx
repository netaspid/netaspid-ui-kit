import { PatternHost } from '../Pattern'
import type { WidgetProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** RAID group. */
export type RAIDProps = WidgetProps

const definition = {
  name: 'RAID',
  group: 'infrastructure',
  title: 'RAID group',
}

export function RAIDView(props: RAIDProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
