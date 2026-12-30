import { createPattern } from './patterns/Pattern'
import { HotelOwnerView } from './patterns/views/HotelOwner'

export type { HotelOwnerProps } from './patterns/views/HotelOwner'

/** Assignee selection / Hotels. */
export const HotelOwner = createPattern(HotelOwnerView)
