import { PatternHost } from '../Pattern'
import type { ControlProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Detachment between blocks. */
export type SpacingRulerProps = ControlProps & OptionProps

const definition = {
  name: 'SpacingRuler',
  group: 'basic',
  title: 'Detachment between blocks',
  preset: ['ruler', 'Distance', ['4', '8', '16', '24', '32']],
} as const

export function SpacingRulerView(props: SpacingRulerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
