import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Tariff plan. */
export type PricingCardProps = ActionProps & NavigationProps

const definition = {
  name: 'PricingCard',
  group: 'landing',
  title: 'Tariff plan',
}

export function PricingCardView(props: PricingCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
