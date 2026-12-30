import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Chosen. */
export type WishlistButtonProps = ActionProps

const definition = {
  name: 'WishlistButton',
  group: 'shop',
  title: 'Chosen',
}

export function WishlistButtonView(props: WishlistButtonProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
