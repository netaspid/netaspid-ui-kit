import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Annex frame. */
export type AppShellProps = ActionProps

const definition = {
  name: 'AppShell',
  group: 'navigation',
  title: 'Annex frame',
}

export function AppShellView(props: AppShellProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
