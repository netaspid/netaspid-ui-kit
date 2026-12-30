import { PatternHost } from '../Pattern'
import type { ActionProps, SeriesProps } from '../contracts'
import { renderSection } from '../renderers'

/** Energy consumption. Pass read and write samples with matching lengths. */
export type EnergyMeterProps = ActionProps & SeriesProps

const definition = {
  name: 'EnergyMeter',
  group: 'home',
  title: 'Energy consumption',
}

export function EnergyMeterView(props: EnergyMeterProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
