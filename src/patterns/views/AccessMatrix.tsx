import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** Rights and inheritance. The change handler receives the current scenario state. */
export type AccessMatrixProps = SceneProps<'AccessMatrix'>

const definition = {
  name: 'AccessMatrix',
  group: 'scenarios',
  title: 'Rights and inheritance',
}

export function AccessMatrixView(props: AccessMatrixProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
