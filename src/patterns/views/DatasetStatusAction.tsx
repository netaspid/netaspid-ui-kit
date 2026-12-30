import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Status action / Data markup. Supply a profile with three objects and three stages. */
export type DatasetStatusActionProps = CompositionProps

const definition = {
  name: 'DatasetStatusAction',
  group: 'app-dataset',
  title: 'Status action | Data markup',
  preset: ['action'],
} as const

export function DatasetStatusActionView(props: DatasetStatusActionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
