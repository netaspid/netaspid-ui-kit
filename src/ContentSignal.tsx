import { createPattern } from './patterns/Pattern'
import { ContentSignalView } from './patterns/views/ContentSignal'

export type { ContentSignalProps } from './patterns/views/ContentSignal'

/** Analytics dashboard / Editorial. */
export const ContentSignal = createPattern(ContentSignalView)
