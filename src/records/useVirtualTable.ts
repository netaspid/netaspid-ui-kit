import { useState } from 'react'
import type { RecordsProps } from './types'
import { useRecords } from './useRecords'

export function useVirtualTable(props: RecordsProps) {
  const m = useRecords({ ...props, pageSize: props.pageSize ?? 500 })
  const [scroll, set] = useState(0)
  const height = 64
  const start = Math.max(0, Math.min(m.page.length - 8, Math.floor(scroll / height) - 2))

  const onScroll = (event: React.UIEvent<HTMLElement>) => set(event.currentTarget.scrollTop)
  return { m, onScroll, height, start }
}
