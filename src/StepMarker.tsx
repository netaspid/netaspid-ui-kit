import { createPattern } from './patterns/Pattern'
import { StepMarkerView } from './patterns/views/StepMarker'

export type { StepMarkerProps } from './patterns/views/StepMarker'

/** Position marker. */
export const StepMarker = createPattern(StepMarkerView)
