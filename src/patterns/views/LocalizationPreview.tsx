import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Language options. Override the default label and options through props. */
export type LocalizationPreviewProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'LocalizationPreview',
  group: 'patterns',
  title: 'Language options',
  preset: ['seg', 'Version', ['Russian', 'English', '中文']],
} as const

export function LocalizationPreviewView(props: LocalizationPreviewProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
