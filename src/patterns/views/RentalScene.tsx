import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Selection of kit. Supply a profile. The change handler receives the workflow state. */
export type RentalSceneProps = WorkflowProps

const definition = {
  name: 'RentalScene',
  group: 'scenarios',
  title: 'Selection of kit',
}

export function RentalSceneView(props: RentalSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
