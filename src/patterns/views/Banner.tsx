import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderBasic } from '../renderers'

/** Banner. */
export type BannerProps = ActionProps

const definition = {
  name: 'Banner',
  group: 'feedback',
  title: 'Banner',
}

export function BannerView(props: BannerProps) {
  return <PatternHost definition={definition} inputs={props} render={renderBasic} />
}
