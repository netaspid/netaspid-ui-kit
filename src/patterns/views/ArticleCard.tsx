import { PatternHost } from '../Pattern'
import type { ActionProps, NavigationProps } from '../contracts'
import { renderSection } from '../renderers'

/** Article card. */
export type ArticleCardProps = ActionProps & NavigationProps

const definition = {
  name: 'ArticleCard',
  group: 'web',
  title: 'Article card',
}

export function ArticleCardView(props: ArticleCardProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
