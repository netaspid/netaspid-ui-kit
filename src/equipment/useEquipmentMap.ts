import { useRef, useState } from 'react'
import { useValue } from '../hooks/useValue'
import { useLocale } from '../locale/useLocale'
import type { EquipmentMapProps, Slot } from './types'

export function useEquipmentMap(props: EquipmentMapProps) {
  const { columns = 4, onSelect } = props
  const { locale, translate: t } = useLocale()
  const [slots, change] = useValue<readonly Slot[]>(props, [])
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('Physical')
  const [active, select] = useState<string>()
  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const visible = slots.filter(
    (s) =>
      filter === 'All' || (filter === 'Located' ? s.located : s.status !== 'online' || s.pathB === false),
  )
  const selected = visible.find((s) => s.id === active) ?? visible[0]
  const width = view === 'List' ? 1 : Math.min(columns, Math.max(1, visible.length))
  const temp = new Intl.NumberFormat(locale, { style: 'unit', unit: 'celsius' })
  function pick(id: string) {
    select(id)
    onSelect?.(id)
  }
  function update(slot: Slot) {
    change(slots.map((s) => (s.id === slot.id ? slot : s)))
  }
  const register = (slot: Slot) => (button: HTMLButtonElement | null) => {
    if (button) buttons.current.set(slot.id, button)
    else buttons.current.delete(slot.id)
  }
  const navigate = (i: number) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    let next = i
    if (e.key === 'ArrowRight') next++
    else if (e.key === 'ArrowLeft') next--
    else if (e.key === 'ArrowDown') next += width
    else if (e.key === 'ArrowUp') next -= width
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = visible.length - 1
    else return
    e.preventDefault()
    const target = visible[next]
    if (target && i !== next) {
      buttons.current.get(target.id)?.focus()
      pick(target.id)
    }
  }
  const locate = () => update({ ...selected, located: !selected.located })
  const togglePath = () => update({ ...selected, pathB: !selected.pathB })
  const invalid =
    !Number.isSafeInteger(columns) ||
    columns < 1 ||
    columns > 64 ||
    new Set(slots.map((s) => s.id)).size !== slots.length ||
    slots.some((s) => !s.id || (s.temperature !== undefined && !Number.isFinite(s.temperature)))
  return {
    invalid,
    t,
    filter,
    setFilter,
    view,
    setView,
    visible,
    selected,
    width,
    temp,
    pick,
    register,
    navigate,
    locate,
    togglePath,
  }
}
