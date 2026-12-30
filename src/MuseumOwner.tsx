import { createPattern } from './patterns/Pattern'
import { MuseumOwnerView } from './patterns/views/MuseumOwner'

export type { MuseumOwnerProps } from './patterns/views/MuseumOwner'

/** Assignee selection / Museum funds. */
export const MuseumOwner = createPattern(MuseumOwnerView)
