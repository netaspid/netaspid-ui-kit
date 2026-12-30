import { PatternHost } from '../Pattern'
import type { WorkflowProps } from '../contracts'
import { renderScene } from '../renderers'

/** Pickup from the fund. Supply a profile. The change handler receives the workflow state. */
export type LibrarySceneProps = WorkflowProps

const definition = {
  name: 'LibraryScene',
  group: 'scenarios',
  title: 'Pickup from the fund',
}

export function LibrarySceneView(props: LibrarySceneProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
