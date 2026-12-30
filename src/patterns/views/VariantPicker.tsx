import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Options for goods. */
export type VariantPickerProps = ActionProps

const definition = {
  name: 'VariantPicker',
  group: 'shop',
  title: 'Options for goods',
}

export function VariantPickerView(props: VariantPickerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
