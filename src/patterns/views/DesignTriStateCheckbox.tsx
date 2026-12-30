import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Review / Designing. Supply a profile with three objects and three stages. */
export type DesignTriStateCheckboxProps = CompositionProps & NavigationProps

const definition = {
  name: 'DesignTriStateCheckbox',
  group: 'app-design',
  title: 'Review | Designing',
  preset: ['special1'],
} as const

export function DesignTriStateCheckboxView(props: DesignTriStateCheckboxProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
