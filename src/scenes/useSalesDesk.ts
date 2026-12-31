import { useState } from 'react'
import { useHistory } from '../hooks/useHistory'
import type { Deal, SalesDeskProps } from './types'

export function useSalesDesk(props: SalesDeskProps) {
  const h = useHistory<readonly Deal[]>(props, [])
  const [id, select] = useState('')
  const deal = h.present.find((item) => item.id === id) ?? h.present[0]
  const [draft, set] = useState<Deal>()
  const current = draft ?? deal
  const pick = (item: Deal) => {
    select(item.id)
    set(undefined)
  }
  const editContact = (e: React.ChangeEvent<HTMLInputElement>) => set({ ...current, contact: e.target.value })
  const editNext = (e: React.ChangeEvent<HTMLInputElement>) => set({ ...current, next: e.target.value })
  const editStage = (stage: string) => set({ ...current, stage })
  const save = () => {
    h.commit(
      h.present.map((item) =>
        item === deal
          ? { ...current, events: [...current.events, current.stage + ' · ' + current.next] }
          : item,
      ),
    )
    set(undefined)
  }
  return { h, deal, draft, set, current, pick, editContact, editNext, editStage, save }
}
