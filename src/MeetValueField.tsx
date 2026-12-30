import { createPattern } from './patterns/Pattern'
import { MeetValueFieldView } from './patterns/views/MeetValueField'

export type { MeetValueFieldProps } from './patterns/views/MeetValueField'

/** Baseline deviation / Negotiating. */
export const MeetValueField = createPattern(MeetValueFieldView)
