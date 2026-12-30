import { createPattern } from './patterns/Pattern'
import { IncidentBridgeView } from './patterns/views/IncidentBridge'

export type { IncidentBridgeProps } from './patterns/views/IncidentBridge'

/** Participants in the incident. */
export const IncidentBridge = createPattern(IncidentBridgeView)
