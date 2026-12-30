import { createPattern } from './patterns/Pattern'
import { AuthorSignalView } from './patterns/views/AuthorSignal'

export type { AuthorSignalProps } from './patterns/views/AuthorSignal'

/** Analytics dashboard / Publisher. */
export const AuthorSignal = createPattern(AuthorSignalView)
