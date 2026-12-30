import { createPattern } from './patterns/Pattern'
import { AnnotationsView } from './patterns/views/Annotations'

export type { AnnotationsProps } from './patterns/views/Annotations'

/** Annotations. */
export const Annotations = createPattern(AnnotationsView)
