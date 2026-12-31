import type { IconName } from '../base/icons/iconNames'
import type { Editable } from '../hooks/types'

export interface RebuildState {
  progress: number
  running: boolean
}

export interface RebuildProps {
  label?: string
  progress?: number
  running?: boolean
  initialState?: Partial<RebuildState>
  onContinue?: (signal: AbortSignal) => Promise<void> | void
  /** @deprecated Supply onContinue to observe completion and errors. */
  onAction?: (command: 'rebuild') => void
}

export interface Device {
  id: string
  name: string
  status: 'online' | 'warning' | 'offline'
  details?: string
  icon?: IconName
  capacity?: number
  used?: number
  unit?: string
}

export interface Rack extends Editable<string> {
  label: string
  devices: readonly Device[]
}

export type DeviceInfoProps = { device: Device }

export interface Path {
  id: string
  from: string
  to: string
  speed?: number
  unit?: string
  online: boolean
}

export type TopologyProps = Editable<readonly string[]> & { label: string; links: readonly Path[] }

export type Level = 'RAID 5' | 'RAID 6' | 'RAID 10'

export type RAIDProps = Editable<Level> & { disks: readonly number[]; unit: string }

export type ReplicationProps = Editable<boolean> & { label: string; progress: number }

export type HealthProps = Pick<Rack, 'devices' | 'label'>

export interface Slot extends Device {
  temperature?: number
  located?: boolean
  pathB?: boolean
}

export type EquipmentMapProps = Editable<readonly Slot[]> & {
  label: string
  columns?: number
  onSelect?: (id: string) => void
}

export interface Volume {
  name: string
  size: number
}

export interface Pool {
  id: string
  name: string
  capacity: number
  reserved?: number
  locked?: boolean
  volumes: readonly Volume[]
  events?: readonly string[]
}

export type PoolDetailsProps = { pool: Pool; unit: string; create: (volume: Volume) => void }

export type ObjectExplorerProps = Editable<readonly Pool[]> & {
  label: string
  unit: string
  onSelect?: (id: string) => void
}
