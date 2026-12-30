import { createPattern } from './patterns/Pattern'
import { EstateSignalView } from './patterns/views/EstateSignal'

export type { EstateSignalProps } from './patterns/views/EstateSignal'

/** Analytics dashboard / Real estate. */
export const EstateSignal = createPattern(EstateSignalView)
