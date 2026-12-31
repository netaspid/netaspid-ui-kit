import { useState } from 'react'
import { useHistory } from '../hooks/useHistory'
import type { AccessMatrixProps, Assignment } from './types'

export function useAccessMatrix(props: AccessMatrixProps) {
  const h = useHistory<readonly Assignment[]>(props, [])
  const [draft, set] = useState<readonly Assignment[]>()
  const current = draft ?? h.present
  function permissionFor(role: string, permission: string) {
    const item = current.find((a) => a.role === role && a.permission === permission)
    const rule = item?.rule ?? 'inherit'
    const next = rule === 'inherit' ? 'allow' : rule === 'allow' ? 'deny' : 'inherit'
    const enabled = rule === 'allow' || (rule === 'inherit' && item?.inherited)
    const toggle = () =>
      set([
        ...current.filter((a) => a !== item),
        { role, permission, inherited: item?.inherited ?? false, rule: next },
      ])
    return { item, rule, enabled, toggle }
  }
  const save = () => {
    h.commit(current)
    set(undefined)
  }
  return { h, draft, set, permissionFor, save }
}
