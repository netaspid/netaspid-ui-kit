import { createPattern } from './patterns/Pattern'
import { TestimonialView } from './patterns/views/Testimonial'

export type { TestimonialProps } from './patterns/views/Testimonial'

/** Customer review. */
export const Testimonial = createPattern(TestimonialView)
