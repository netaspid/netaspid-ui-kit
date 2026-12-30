import { PatternHost } from '../Pattern'
import type { CompositionProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Baseline deviation / Library. Supply a profile with three objects and three stages. */
export type LibraryValueFieldProps = CompositionProps

const definition = {
  name: 'LibraryValueField',
  group: 'app-library',
  title: 'Baseline deviation | Library',
  preset: ['unit'],
} as const

export function LibraryValueFieldView(props: LibraryValueFieldProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
