import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Facility inspector. The change handler receives the current scenario state. */
export type ObjectExplorerProps = SceneProps<'ObjectExplorer'>

const definition = {
  name: 'ObjectExplorer',
  group: 'scenarios',
  title: 'Facility inspector',
}

export function ObjectExplorerView(props: ObjectExplorerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
