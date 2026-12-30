import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Seating of guests. Supply a profile. The change handler receives the workflow state. */
export type TableSceneProps = WorkflowProps

const definition = {
  name: 'TableScene',
  group: 'scenarios',
  title: 'Seating of guests',
}

export function TableSceneView(props: TableSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
