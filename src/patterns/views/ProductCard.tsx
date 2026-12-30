import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Trade card. */
export type ProductCardProps = ActionProps & NavigationProps

const definition = {
  name: 'ProductCard',
  group: 'shop',
  title: 'Trade card',
}

export function ProductCardView(props: ProductCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
