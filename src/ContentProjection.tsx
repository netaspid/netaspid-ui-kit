import { createPattern } from './patterns/Pattern'
import { ContentProjectionView } from './patterns/views/ContentProjection'

export type { ContentProjectionProps } from './patterns/views/ContentProjection'

/** Period forecast / Editorial. */
export const ContentProjection = createPattern(ContentProjectionView)
