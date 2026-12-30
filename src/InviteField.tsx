import { createPattern } from './patterns/Pattern'
import { InviteFieldView } from './patterns/views/InviteField'

export type { InviteFieldProps } from './patterns/views/InviteField'

/** Request for an invitation. */
export const InviteField = createPattern(InviteFieldView)
