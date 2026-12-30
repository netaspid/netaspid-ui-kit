import { createPattern } from './patterns/Pattern'
import { LoadingButtonView } from './patterns/views/LoadingButton'

export type { LoadingButtonProps } from './patterns/views/LoadingButton'

/** Waiting button. */
export const LoadingButton = createPattern(LoadingButtonView)
