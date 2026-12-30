import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Canvas layers. Override the default label and options through props. */
export type LayerManagerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LayerManager',
  group: 'advanced',
  title: 'Canvas layers',
  preset: ['reorder', 'Stack', ['Inscriptions', 'Sizes', 'Drawing']],
} as const

export function LayerManagerView(props: LayerManagerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
