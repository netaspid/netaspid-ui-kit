import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Rooms and scenes. The change handler receives the current scenario state. */
export type SmartHomeProps = SceneProps<'SmartHome'>

const definition = {
  name: 'SmartHome',
  group: 'scenarios',
  title: 'Rooms and scenes',
}

export function SmartHomeView(props: SmartHomeProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
