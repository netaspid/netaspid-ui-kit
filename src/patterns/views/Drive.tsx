import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Disc. */
export type DriveProps = ActionProps

const definition = {
  name: 'Drive',
  group: 'infrastructure',
  title: 'Disc',
}

export function DriveView(props: DriveProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
