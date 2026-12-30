import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** First screen. */
export type HeroSectionProps = ActionProps & NavigationProps

const definition = {
  name: 'HeroSection',
  group: 'landing',
  title: 'First screen',
}

export function HeroSectionView(props: HeroSectionProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
