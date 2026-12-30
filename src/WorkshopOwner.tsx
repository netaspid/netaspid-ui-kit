import { createPattern } from './patterns/Pattern'
import { WorkshopOwnerView } from './patterns/views/WorkshopOwner'

export type { WorkshopOwnerProps } from './patterns/views/WorkshopOwner'

/** Assignee selection / Production. */
export const WorkshopOwner = createPattern(WorkshopOwnerView)
