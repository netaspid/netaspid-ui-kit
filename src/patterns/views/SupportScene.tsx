import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Routing of circulation. Supply a profile. The change handler receives the workflow state. */
export type SupportSceneProps = WorkflowProps

const definition = {
  name: 'SupportScene',
  group: 'scenarios',
  title: 'Routing of circulation',
}

export function SupportSceneView(props: SupportSceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
