import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Editorial. Supply a profile with three objects and three stages. */
export type ContentValueFieldProps = CompositionProps

const definition = {
  name: 'ContentValueField',
  group: 'app-content',
  title: 'Baseline deviation | Editorial',
  preset: ['unit'],
} as const

export function ContentValueFieldView(props: ContentValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
