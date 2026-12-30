import { createPattern } from './patterns/Pattern'
import { MeetSceneView } from './patterns/views/MeetScene'

export type { MeetSceneProps } from './patterns/views/MeetScene'

/** Armour for negotiation. */
export const MeetScene = createPattern(MeetSceneView)
