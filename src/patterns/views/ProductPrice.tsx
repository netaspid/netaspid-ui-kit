import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderCard } from '../renderers'

/** Cost of position. */
export type ProductPriceProps = ActionProps

const definition = {
  name: 'ProductPrice',
  group: 'patterns',
  title: 'Cost of position',
}

export function ProductPriceView(props: ProductPriceProps) {
  return <PatternHost definition={definition} inputs={props} render={renderCard} />
}
