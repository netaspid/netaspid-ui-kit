import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Difference / Data markup. Supply a profile with three objects and three stages. */
export type DatasetDiffViewerProps = CompositionProps & NavigationProps

const definition = {
  name: 'DatasetDiffViewer',
  group: 'app-dataset',
  title: 'Difference | Data markup',
  preset: ['special0'],
} as const

export function DatasetDiffViewerView(props: DatasetDiffViewerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
