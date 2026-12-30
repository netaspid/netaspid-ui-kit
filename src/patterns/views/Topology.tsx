import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Topology. */
export type TopologyProps = ActionProps

const definition = {
  name: 'Topology',
  group: 'infrastructure',
  title: 'Topology',
}

export function TopologyView(props: TopologyProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
