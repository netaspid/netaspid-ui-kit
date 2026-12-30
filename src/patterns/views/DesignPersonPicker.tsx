import { PatternHost } from '../Pattern'
import type { CompositionProps, NavigationProps } from '../contracts'
import { renderComposition } from '../renderers'

/** Expert / Designing. Supply a profile with three objects and three stages. */
export type DesignPersonPickerProps = CompositionProps & NavigationProps

const definition = {
  name: 'DesignPersonPicker',
  group: 'app-design',
  title: 'Expert | Designing',
  preset: ['special5'],
} as const

export function DesignPersonPickerView(props: DesignPersonPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderComposition} />
}
