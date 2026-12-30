import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Status of service. Override the default label and options through props. */
export type StatusBannerProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'StatusBanner',
  group: 'feedback',
  title: 'Status of service',
  preset: ['banner', 'Canal rebuilt', ['success']],
} as const

export function StatusBannerView(props: StatusBannerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
