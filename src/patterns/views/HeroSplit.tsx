import { PatternHost } from '../Pattern'
import type { ControlProps, LabelProps, OptionProps } from '../contracts'
import { renderControl } from '../renderers'

/** First screen with illustration. Override the default label and options through props. */
export type HeroSplitProps = ControlProps & LabelProps & OptionProps

const definition = {
  name: 'HeroSplit',
  group: 'landing',
  title: 'First screen with illustration',
  preset: ['cover', 'City in your pocket', ['map']],
} as const

export function HeroSplitView(props: HeroSplitProps) {
  return <PatternHost definition={definition} inputs={props} render={renderControl} />
}
