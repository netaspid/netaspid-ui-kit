import { createPattern } from './patterns/Pattern'
import { MunicipalSignalView } from './patterns/views/MunicipalSignal'

export type { MunicipalSignalProps } from './patterns/views/MunicipalSignal'

/** Analytics dashboard / Urban services. */
export const MunicipalSignal = createPattern(MunicipalSignalView)
