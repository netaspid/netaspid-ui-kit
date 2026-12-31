import { Button } from '../base/actions/Button'
import { Collection, Table } from './Grid'
import { summary } from './Summary'
import type { RecordsProps } from './types'
import { useRecords } from './useRecords'

export function BulkActions(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection
      model={m}
      title="Bulk actions"
      tools={
        <div className="ns-row">
          <Button onClick={m.selectAll}>{m.t('Select all')}</Button>
          <Button onClick={() => m.update({ selectedIds: [] })}>{m.t('Clear')}</Button>
          {summary(m)}
        </div>
      }
    >
      <Table model={m} />
    </Collection>
  )
}

export function SelectionSummary(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Selection" tools={summary(m)}>
      <Table model={m} />
    </Collection>
  )
}

export function RangeSelection(props: RecordsProps) {
  const m = useRecords(props)
  return (
    <Collection model={m} title="Range selection">
      <Table
        model={m}
        extra={(r) => (
          <Button disabled={!m.active} onClick={() => m.selectThrough(r)}>
            {m.t('Select through')}
          </Button>
        )}
      />
    </Collection>
  )
}

export function PinnedRows(props: RecordsProps) {
  const m = useRecords(props)
  const { pinnedIds } = m.state
  return (
    <Collection model={m} title="Pinned records">
      <Table
        model={m}
        extra={(r) => (
          <Button aria-pressed={pinnedIds.includes(r.id)} onClick={() => m.pin(r.id)}>
            {m.t('Pin')}
          </Button>
        )}
      />
    </Collection>
  )
}
