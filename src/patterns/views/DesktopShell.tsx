import { PatternHost } from '../Pattern'
import type { SceneProps } from '../contracts'
import { renderScene } from '../renderers'

/** OS desktop. The change handler receives the current scenario state. */
export type DesktopShellProps = SceneProps<'DesktopShell'>

const definition = {
  name: 'DesktopShell',
  group: 'scenarios',
  title: 'OS desktop',
}

export function DesktopShellView(props: DesktopShellProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
