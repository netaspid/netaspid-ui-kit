import { Button } from '../base/actions/Button'
import { Checkbox } from '../base/fields/Checkbox'
import { Input } from '../base/fields/Input'
import { csv } from './model'
import type { CollectionProps, RecordsProps, RowProps, TableProps } from './types'
import { useEditor } from './useEditor'
import { useRecords } from './useRecords'

export function Collection({ model, title, children, tools }: CollectionProps) {
  const { props, state, filtered, pages, t, locale, update, selected } = model
  return (
    <section className="ns-panel" lang={locale} aria-label={props.label ?? t(title)}>
      <h2>{props.label ?? t(title)}</h2>
      <div className="ns-row">
        <Input
          type="search"
          label={t('Search')}
          value={state.query}
          onChange={(event) => update({ query: event.target.value, page: 0 })}
        />
        {props.onExport && (
          <Button onClick={() => props.onExport?.(csv(filtered, state.columns))}>{t('Export CSV')}</Button>
        )}
        {props.onDelete && (
          <Button
            variant="danger"
            disabled={!selected.length}
            onClick={() => props.onDelete?.(state.selectedIds)}
          >
            {t('Delete selected')}
          </Button>
        )}
      </div>
      {tools}
      {!filtered.length ? <span role="status">{t('No matches')}</span> : children}
      {pages > 1 && (
        <div className="ns-row">
          <Button disabled={!state.page} onClick={() => update({ page: state.page - 1 })}>
            {t('Previous')}
          </Button>
          <output>
            {state.page + 1} / {pages}
          </output>
          <Button disabled={state.page + 1 >= pages} onClick={() => update({ page: state.page + 1 })}>
            {t('Next')}
          </Button>
        </div>
      )}
    </section>
  )
}

export function PickRow({ model, row }: RowProps) {
  return (
    <Checkbox
      label={row.name}
      checked={model.state.selectedIds.includes(row.id)}
      onChange={() => model.toggle(row.id)}
    />
  )
}

export function Editor(props: RowProps) {
  const { enabled, t, draft, start, cancel, onKeyDown, edit, save, invalid, editable } = useEditor(props)
  if (!enabled) return null
  if (!draft)
    return (
      <Button variant="secondary" onClick={start}>
        {t('Edit')}
      </Button>
    )
  return (
    <div className="ns-stack" onKeyDown={onKeyDown}>
      {editable.map((key) => (
        <Input
          key={key}
          label={t(key)}
          value={Number.isNaN(draft[key]) ? '' : draft[key]}
          type={key === 'name' ? 'text' : 'number'}
          onChange={edit(key)}
        />
      ))}
      <Button disabled={invalid} onClick={save}>
        {t('Save')}
      </Button>
      <Button variant="secondary" onClick={cancel}>
        {t('Cancel')}
      </Button>
    </div>
  )
}

export function Table({ model, rows = model.page, extra, cell }: TableProps) {
  const { state, t, display, props } = model
  const action = Boolean(extra || props.onEdit)
  return (
    <div className="ns-scroll" tabIndex={0} role="region" aria-label={t('Records')}>
      <table>
        <thead>
          <tr>
            <th scope="col">{t('Select')}</th>
            {state.columns.map((column) => {
              const current = state.sort[0]?.column === column ? state.sort[0].direction : undefined
              return (
                <th
                  scope="col"
                  key={column}
                  aria-sort={current === 'asc' ? 'ascending' : current ? 'descending' : undefined}
                >
                  <Button variant="ghost" onClick={() => model.sortBy(column)}>
                    {t(column)}
                    {current === 'asc' ? ' ↑' : current ? ' ↓' : ''}
                  </Button>
                </th>
              )
            })}
            {action && <th scope="col">{t('Actions')}</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">
                <PickRow model={model} row={row} />
              </th>
              {state.columns.map((column) => (
                <td key={column}>{cell?.(row, column) ?? display(row, column)}</td>
              ))}
              {action && (
                <td>
                  {extra?.(row)}
                  <Editor model={model} row={row} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function DataGrid(props: RecordsProps) {
  const model = useRecords(props)
  return (
    <Collection model={model} title="Data grid">
      <Table model={model} />
    </Collection>
  )
}
