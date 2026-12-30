import { createPattern } from './patterns/Pattern'
import { ErrorBarsView } from './patterns/views/ErrorBars'

export type { ErrorBarsProps } from './patterns/views/ErrorBars'

/** Error bands. */
export const ErrorBars = createPattern(ErrorBarsView)
