import { PatternHost } from '../Pattern'
import type { SceneProps, PromotionProps } from '../contracts'
import { renderScene } from '../renderers'

/** Checkout. The change handler receives the current scenario state. */
export type CheckoutFlowProps = SceneProps<'CheckoutFlow'> & PromotionProps

const definition = {
  name: 'CheckoutFlow',
  group: 'scenarios',
  title: 'Checkout',
}

export function CheckoutFlowView(props: CheckoutFlowProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
