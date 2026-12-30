import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Address storage. The change handler receives the current scenario state. */
export type WarehouseMapProps = SceneProps<'WarehouseMap'>

const definition = {
  name: 'WarehouseMap',
  group: 'scenarios',
  title: 'Address storage',
}

export function WarehouseMapView(props: WarehouseMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
