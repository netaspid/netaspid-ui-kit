import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Sensor group. */
export type SensorBankProps = ActionProps

const definition = {
  name: 'SensorBank',
  group: 'patterns',
  title: 'Sensor group',
}

export function SensorBankView(props: SensorBankProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
