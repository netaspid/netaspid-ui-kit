import { PatternHost } from '../Pattern'
import type { SceneProps, ExportProps } from '../contracts'
import { renderScene } from '../renderers'

/** Interface profiles. The change handler receives the current scenario state. */
export type WorkspaceStudioProps = SceneProps<'WorkspaceStudio'> & ExportProps

const definition = {
  name: 'WorkspaceStudio',
  group: 'scenarios',
  title: 'Interface profiles',
}

export function WorkspaceStudioView(props: WorkspaceStudioProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
