import { useState } from 'react'
import { useHistory } from '../hooks/useHistory'
import type { Room } from '../sections/types'
import type { SmartHomeProps } from './types'

export function useSmartHome(props: SmartHomeProps) {
  const h = useHistory<readonly Room[]>(props, [])
  const [preset, save] = useState<readonly Room[]>()
  const update = (room: Room) => (next: Room) =>
    h.commit(h.present.map((item) => (item === room ? next : item)))
  const restore = () => {
    if (preset) h.commit(preset)
  }
  return { h, preset, save, update, restore }
}
