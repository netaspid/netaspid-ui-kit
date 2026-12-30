import { createPattern } from './patterns/Pattern'
import { CounterButtonView } from './patterns/views/CounterButton'

export type { CounterButtonProps } from './patterns/views/CounterButton'

/** Counter button. */
export const CounterButton = createPattern(CounterButtonView)
