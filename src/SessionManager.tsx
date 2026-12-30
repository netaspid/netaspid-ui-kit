import { createPattern } from './patterns/Pattern'
import { SessionManagerView } from './patterns/views/SessionManager'

export type { SessionManagerProps } from './patterns/views/SessionManager'

/** Active sessions. */
export const SessionManager = createPattern(SessionManagerView)
