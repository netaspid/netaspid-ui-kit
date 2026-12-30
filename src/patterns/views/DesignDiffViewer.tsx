import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Designing. Supply a profile with three objects and three stages. */
export type DesignDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'DesignDiffViewer',
  group: 'app-design',
  title: 'Difference | Designing',
  preset: ['special0'],
} as const

export function DesignDiffViewerView(props: DesignDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
