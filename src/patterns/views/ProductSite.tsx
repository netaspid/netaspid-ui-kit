import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderPanel } from '../renderers'

/** Product page. */
export type ProductSiteProps = ActionProps & NavigationProps

const definition = {
  name: 'ProductSite',
  group: 'templates',
  title: 'Product page',
}

export function ProductSiteView(props: ProductSiteProps) {
  return <PatternHost definition={definition} inputs={props} render={renderPanel} />
}
