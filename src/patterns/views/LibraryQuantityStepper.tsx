import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Package size / Library. Supply a profile with three objects and three stages. */
export type LibraryQuantityStepperProps = CompositionProps & NavigationProps

const definition = {
  name: 'LibraryQuantityStepper',
  group: 'app-library',
  title: 'Package size | Library',
  preset: ['special0'],
} as const

export function LibraryQuantityStepperView(props: LibraryQuantityStepperProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
