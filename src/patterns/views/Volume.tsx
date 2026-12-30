import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Volume. */
export type VolumeProps = ActionProps

const definition = {
  name: 'Volume',
  group: 'infrastructure',
  title: 'Volume',
}

export function VolumeView(props: VolumeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
