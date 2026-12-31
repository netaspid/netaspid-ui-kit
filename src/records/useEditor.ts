import { useState } from 'react'
import { fields } from './model'
import type { GridRecord, RowProps } from './types'

const editable = fields.filter((key) => key !== 'id')
export function useEditor({ model, row }: RowProps) {
  const { props, t } = model
  const [draft, set] = useState<GridRecord>()
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') set(undefined)
  }
  const edit = (key: (typeof editable)[number]) => (event: React.ChangeEvent<HTMLInputElement>) =>
    draft && set({ ...draft, [key]: key === 'name' ? event.target.value : event.target.valueAsNumber })
  const save = () => {
    if (!draft || invalid) return
    props.onEdit?.({ before: row, after: draft })
    set(undefined)
  }
  const invalid =
    !draft || !draft.name || draft.pct < 0 || draft.pct > 100 || Object.values(draft).some(Number.isNaN)
  return {
    enabled: !!props.onEdit,
    t,
    draft,
    start: () => set(row),
    cancel: () => set(undefined),
    invalid,
    editable,
    onKeyDown,
    edit,
    save,
  }
}
