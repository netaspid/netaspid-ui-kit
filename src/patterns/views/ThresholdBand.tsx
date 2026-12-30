import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Threshold. */
export type ThresholdBandProps = ActionProps

const definition = {
  name: 'ThresholdBand',
  group: 'monitoring',
  title: 'Threshold',
}

export function ThresholdBandView(props: ThresholdBandProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
