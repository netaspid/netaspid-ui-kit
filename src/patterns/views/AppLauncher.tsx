import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Appendix menu. */
export type AppLauncherProps = ActionProps

const definition = {
  name: 'AppLauncher',
  group: 'os',
  title: 'Appendix menu',
}

export function AppLauncherView(props: AppLauncherProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
