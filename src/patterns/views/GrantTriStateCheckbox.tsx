import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Grants. Supply a profile with three objects and three stages. */
export type GrantTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'GrantTriStateCheckbox',
  group: 'app-grant',
  title: 'Review | Grants',
  preset: ['special1'],
} as const

export function GrantTriStateCheckboxView(props: GrantTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
