import { createPattern } from './patterns/Pattern'
import { FailoverSwitchView } from './patterns/views/FailoverSwitch'

export type { FailoverSwitchProps } from './patterns/views/FailoverSwitch'

/** Active controller. */
export const FailoverSwitch = createPattern(FailoverSwitchView)
