import { PatternHost } from '../Pattern'
import type { ActionProps } from '../contracts'
import { renderSection } from '../renderers'

/** Customer review. */
export type TestimonialProps = ActionProps

const definition = {
  name: 'Testimonial',
  group: 'landing',
  title: 'Customer review',
}

export function TestimonialView(props: TestimonialProps) {
  return <PatternHost definition={definition} inputs={props} render={renderSection} />
}
