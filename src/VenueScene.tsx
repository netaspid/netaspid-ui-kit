import { createPattern } from './patterns/Pattern'
import { VenueSceneView } from './patterns/views/VenueScene'

export type { VenueSceneProps } from './patterns/views/VenueScene'

/** Selection of session. */
export const VenueScene = createPattern(VenueSceneView)
