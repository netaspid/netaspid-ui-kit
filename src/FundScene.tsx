import { createPattern } from './patterns/Pattern'
import { FundSceneView } from './patterns/views/FundScene'

export type { FundSceneProps } from './patterns/views/FundScene'

/** Distribution of contributions. */
export const FundScene = createPattern(FundSceneView)
