import { createPattern } from './patterns/Pattern'
import { CloudSignalView } from './patterns/views/CloudSignal'

export type { CloudSignalProps } from './patterns/views/CloudSignal'

/** Analytics dashboard / Cloud resources. */
export const CloudSignal = createPattern(CloudSignalView)
