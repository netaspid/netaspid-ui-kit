import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Grants. Supply a profile with three objects and three stages. */
export type GrantDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'GrantDiffViewer',
  group: 'app-grant',
  title: 'Difference | Grants',
  preset: ['special0'],
} as const

export function GrantDiffViewerView(props: GrantDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
