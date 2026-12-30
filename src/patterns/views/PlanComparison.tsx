import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Tariff comparison. */
export type PlanComparisonProps = ActionProps

const definition = {
  name: 'PlanComparison',
  group: 'landing',
  title: 'Tariff comparison',
}

export function PlanComparisonView(props: PlanComparisonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
