import { createPattern } from './patterns/Pattern'
import { LaunchPageView } from './patterns/views/LaunchPage'

export type { LaunchPageProps } from './patterns/views/LaunchPage'

/** Product landing. */
export const LaunchPage = createPattern(LaunchPageView)
