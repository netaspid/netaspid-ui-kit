import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** Signs of trust. Override the default label and options through props. */
export type TrustMarkersProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'TrustMarkers',
  group: 'landing',
  title: 'Signs of trust',
  preset: ['team', 'Community', ['Art Lab', 'Line', 'South Wind']],
} as const

export function TrustMarkersView(props: TrustMarkersProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
