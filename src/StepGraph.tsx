import { createPattern } from './patterns/Pattern'
import { StepGraphView } from './patterns/views/StepGraph'

export type { StepGraphProps } from './patterns/views/StepGraph'

/** Graph of implementation. */
export const StepGraph = createPattern(StepGraphView)
