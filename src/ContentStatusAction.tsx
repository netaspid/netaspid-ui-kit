import { createPattern } from './patterns/Pattern'
import { ContentStatusActionView } from './patterns/views/ContentStatusAction'

export type { ContentStatusActionProps } from './patterns/views/ContentStatusAction'

/** Status action / Editorial. */
export const ContentStatusAction = createPattern(ContentStatusActionView)
