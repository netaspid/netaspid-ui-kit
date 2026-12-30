import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Materials gallery. */
export type MediaCarouselProps = ActionProps

const definition = {
  name: 'MediaCarousel',
  group: 'web',
  title: 'Materials gallery',
}

export function MediaCarouselView(props: MediaCarouselProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
