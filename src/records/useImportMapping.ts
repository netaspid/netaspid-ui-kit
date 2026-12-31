import { useState } from 'react'
import type { ImportMappingProps } from './types'
import { useRecords } from './useRecords'

export function useImportMapping(props: ImportMappingProps) {
  const m = useRecords(props)
  const [mapping, set] = useState(new Map<string, string>())
  const assign =
    (key: 'name' | 'id' | 'date' | 'stage' | 'owner' | 'amount' | 'pct') =>
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const next = new Map(mapping).set(key, event.currentTarget.value)
      set(next)
      props.onMap?.(next)
    }
  return { m, mapping, assign }
}
