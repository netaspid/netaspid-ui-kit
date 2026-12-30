import { createPattern } from './patterns/Pattern'
import { ClinicRoomSelectorView } from './patterns/views/ClinicRoomSelector'

export type { ClinicRoomSelectorProps } from './patterns/views/ClinicRoomSelector'

/** Premises / Enrollment in the clinic. */
export const ClinicRoomSelector = createPattern(ClinicRoomSelectorView)
