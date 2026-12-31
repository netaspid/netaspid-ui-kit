import { useState } from 'react'
import { toggleValue } from '../hooks/useMultiValue'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import { used, valid } from './capacity'
import type { ObjectExplorerProps, Pool, PoolDetailsProps } from './types'

export function usePoolDetails({ pool, create }: PoolDetailsProps) {
  const [tab, open] = useState('Overview')
  const [editing, edit] = useState(false)
  const [name, rename] = useState('')
  const [size, resize] = useState('1')
  const free = pool.capacity - used(pool)
  const trimmed = name.trim()
  const validName =
    /^[\p{L}\p{N}._-]{1,32}$/u.test(trimmed) &&
    !pool.volumes.some((v) => v.name.toLowerCase() === trimmed.toLowerCase())
  const validSize = Number.isSafeInteger(Number(size)) && Number(size) >= 1 && Number(size) <= free
  const addVolume = () => {
    create({ name: trimmed, size: Number(size) })
    edit(false)
    open('Volumes')
  }
  const startEditing = () => {
    rename('')
    resize('1')
    edit(true)
  }
  return {
    tab,
    open,
    editing,
    edit,
    name,
    rename,
    size,
    resize,
    free,
    validName,
    validSize,
    addVolume,
    startEditing,
  }
}

export function useObjectExplorer(props: ObjectExplorerProps) {
  const { onSelect } = props
  const [pools, change] = useValue<readonly Pool[]>(props, [])
  const [id, select] = useState<string>()
  const [checked, mark] = useState<string[]>([])
  const [view, show] = useState('Split')
  const active = pools.find((p) => p.id === id) ?? pools[0]
  const subset = pools.filter((p) => checked.includes(p.id))
  const toggle = (key: string) => mark(toggleValue(checked, key))
  const choosePool = (i: number, pool: Pool) => (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (e.shiftKey) {
      const start = pools.indexOf(active)
      mark(pools.slice(Math.min(start, i), Math.max(start, i) + 1).map((p) => p.id))
    } else if (e.ctrlKey || e.metaKey) toggle(pool.id)
    else {
      select(pool.id)
      onSelect?.(pool.id)
      if (view === 'Compare') show('Split')
    }
  }
  const { translate: t } = useLocale()
  const invalid = !pools.every(valid) || new Set(pools.map((p) => p.id)).size !== pools.length
  const create: PoolDetailsProps['create'] = (volume) =>
    change(
      pools.map((p) =>
        p.id === active.id
          ? {
              ...p,
              volumes: [...p.volumes, volume],
              events: [t('Created {name}', { name: volume.name }), ...(p.events ?? [])],
            }
          : p,
      ),
    )

  return { pools, create, invalid, checked, view, show, active, subset, toggle, choosePool }
}
