import { useValue } from '../hooks/useValue'
import type { Level, Path, RAIDProps, Rack, TopologyProps } from './types'

export function useEnclosure(props: Rack) {
  const [id, change] = useValue(props, props.devices[0]?.id ?? '')
  const device = props.devices.find((node) => node.id === id)

  return { id, change, device }
}

export function useTopology(props: TopologyProps) {
  const [disabled, change] = useValue<readonly string[]>(props, [])
  const toggleLink = (enabled: boolean, link: Path) =>
    change(enabled ? [...disabled, link.id] : disabled.filter((key) => key !== link.id))
  return { disabled, toggleLink }
}

export function useRAID(props: RAIDProps) {
  const { disks } = props
  const [level, change] = useValue<Level>(props, 'RAID 5')
  const n = disks.length
  const combinations: Level[] = ['RAID 5', 'RAID 6', 'RAID 10']
  const allowed = combinations.filter((mode) =>
    mode === 'RAID 5' ? n >= 3 : n >= 4 && (mode !== 'RAID 10' || n % 2 === 0),
  )
  const count = level === 'RAID 10' ? n / 2 : n - (level === 'RAID 5' ? 1 : 2)
  const valid = allowed.includes(level) && disks.every((size) => size > 0 && Number.isFinite(size))

  return { level, change, allowed, count, valid }
}
