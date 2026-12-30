import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Cloud resources. Supply a profile with three objects and three stages. */
export type CloudValueFieldProps = CompositionProps

const definition = {
  name: 'CloudValueField',
  group: 'app-cloud',
  title: 'Baseline deviation | Cloud resources',
  preset: ['unit'],
} as const

export function CloudValueFieldView(props: CloudValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
