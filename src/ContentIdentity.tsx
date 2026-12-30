import { createPattern } from './patterns/Pattern'
import { ContentIdentityView } from './patterns/views/ContentIdentity'

export type { ContentIdentityProps } from './patterns/views/ContentIdentity'

/** Item details / Editorial. */
export const ContentIdentity = createPattern(ContentIdentityView)
