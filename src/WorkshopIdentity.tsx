import { createPattern } from './patterns/Pattern'
import { WorkshopIdentityView } from './patterns/views/WorkshopIdentity'

export type { WorkshopIdentityProps } from './patterns/views/WorkshopIdentity'

/** Item details / Production. */
export const WorkshopIdentity = createPattern(WorkshopIdentityView)
