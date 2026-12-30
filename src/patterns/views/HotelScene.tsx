import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Settlement plan. Supply a profile. The change handler receives the workflow state. */
export type HotelSceneProps = WorkflowProps

const definition = {
  name: 'HotelScene',
  group: 'scenarios',
  title: 'Settlement plan',
}

export function HotelSceneView(props: HotelSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
