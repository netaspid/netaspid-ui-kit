import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Equipment map. The change handler receives the current scenario state. */
export type EquipmentMapProps = SceneProps<'EquipmentMap'>

const definition = {
  name: 'EquipmentMap',
  group: 'scenarios',
  title: 'Equipment map',
}

export function EquipmentMapView(props: EquipmentMapProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
