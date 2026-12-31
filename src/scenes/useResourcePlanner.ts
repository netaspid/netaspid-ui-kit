import { useState } from 'react'
import { useHistory } from '../hooks/useHistory'
import type { Reservation, ResourcePlannerProps } from './types'

export function useResourcePlanner(props: ResourcePlannerProps) {
  const { resources } = props
  const [resource, select] = useState(resources[0])
  const [start, choose] = useState(0)
  const [duration, resize] = useState(1)
  const h = useHistory<readonly Reservation[]>(props, [])
  const conflict = h.present.some(
    (item) =>
      item.resource === resource && item.start < start + duration && start < item.start + item.duration,
  )
  const book = () => h.commit([...h.present, { resource, start, duration }])
  const cancel = () => {
    choose(0)
    resize(1)
    select(resources[0])
  }
  const release = (item: Reservation) => h.commit(h.present.filter((x) => x !== item))
  return { resource, select, start, choose, duration, resize, h, conflict, book, cancel, release }
}
