import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps } from '../contracts'
import { renderGraph } from '../renderers'

/** Scattering by sample. Override the default label through props. */
export type DistributionStripProps = ControlProps & LabelProps

const definition = {
  name: 'DistributionStrip',
  group: 'charts',
  title: 'Scattering by sample',
  preset: ['strip', 'Observations', []],
} as const

export function DistributionStripView(props: DistributionStripProps) {
  return <PatternHost definition={definition} inputs={props} render={renderGraph} />
}
