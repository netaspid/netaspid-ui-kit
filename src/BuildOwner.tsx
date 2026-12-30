import { createPattern } from './patterns/Pattern'
import { BuildOwnerView } from './patterns/views/BuildOwner'

export type { BuildOwnerProps } from './patterns/views/BuildOwner'

/** Assignee selection / Assembling systems. */
export const BuildOwner = createPattern(BuildOwnerView)
