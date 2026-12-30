import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Disk shelf. */
export type EnclosureProps = ActionProps

const definition = {
  name: 'Enclosure',
  group: 'infrastructure',
  title: 'Disk shelf',
}

export function EnclosureView(props: EnclosureProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
