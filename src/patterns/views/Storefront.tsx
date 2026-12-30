import { PatternHost } from '../Pattern'
import type { SceneProps, ExportProps } from '../contracts'
import { renderScene } from '../renderers'

/** Showcase and basket. The change handler receives the current scenario state. */
export type StorefrontProps = SceneProps<'Storefront'> & ExportProps

const definition = {
  name: 'Storefront',
  group: 'scenarios',
  title: 'Showcase and basket',
}

export function StorefrontView(props: StorefrontProps) {
  return <PatternHost definition={definition} inputs={props} render={renderScene} />
}
