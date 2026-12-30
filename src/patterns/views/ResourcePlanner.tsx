import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Resource bookings. The change handler receives the current scenario state. */
export type ResourcePlannerProps = SceneProps<'ResourcePlanner'>

const definition = {
  name: 'ResourcePlanner',
  group: 'scenarios',
  title: 'Resource bookings',
}

export function ResourcePlannerView(props: ResourcePlannerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
