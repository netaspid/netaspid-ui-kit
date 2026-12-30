import { createPattern } from './patterns/Pattern'
import { DealPipelineView } from './patterns/views/DealPipeline'

export type { DealPipelineProps } from './patterns/views/DealPipeline'

/** Stages of transaction. */
export const DealPipeline = createPattern(DealPipelineView)
