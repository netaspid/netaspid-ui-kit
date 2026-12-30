import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderEquipment } from '../renderers'

/** Storage pool. */
export type StoragePoolProps = ActionProps

const definition = {
  name: 'StoragePool',
  group: 'infrastructure',
  title: 'Storage pool',
}

export function StoragePoolView(props: StoragePoolProps) {
  return <PatternHost definition={definition} inputs={props} render={renderEquipment} />
}
