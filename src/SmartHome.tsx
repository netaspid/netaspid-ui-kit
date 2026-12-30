import { createPattern } from './patterns/Pattern'
import { SmartHomeView } from './patterns/views/SmartHome'

export type { SmartHomeProps } from './patterns/views/SmartHome'

/** Rooms and scenes. */
export const SmartHome = createPattern(SmartHomeView)
