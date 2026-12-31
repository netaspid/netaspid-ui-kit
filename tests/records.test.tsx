import { afterEach, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import * as Kit from '../src'
import { records } from './records'
import { csv } from '../src/records/model'

afterEach(cleanup)
const first = { id: 'one&<>', name: 'A "quote",\r\nЖ &<>', stage: 0, owner: 0, amount: 0, pct: 0, date: 1 }
const last = { ...first, id: 'two', name: 'Second', amount: 3, stage: 2 }
const rows = [first, last]
for (const [name, implementation] of records)
  test('records/' + name, () => {
    const View = Kit[name]
    expect(View.name).toBe(implementation)
    const onChange = vi.fn()
    const onExport = vi.fn()
    const view = (data: typeof rows) => <View rows={data} onChange={onChange} onExport={onExport} />
    const tree = render(view(rows))
    const selected = () => screen.getByRole('checkbox', { name: 'Second' }) as HTMLInputElement
    fireEvent.click(selected())
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange.mock.calls[0][0]).toMatchObject({ selectedIds: ['two'], activeId: 'two' })
    tree.rerender(view([...rows].reverse()))
    expect(selected().checked).toBe(true)
    fireEvent.click(screen.getByText('Export CSV'))
    expect(onExport.mock.calls[0][0].content).toContain('"A ""quote"",\r\nЖ &<>"')
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Sec' } })
    expect(screen.queryByText(/quote/)).toBeNull()
    tree.rerender(view([first]))
    expect(screen.getByText('No matches')).toBeTruthy()
    tree.rerender(view(rows))
    expect(selected().checked).toBe(false)
    tree.rerender(view([]))
    expect(screen.getByText('No matches')).toBeTruthy()
  })
test('CSV preserves IDs, Unicode and literal newlines', () => {
  expect(csv(rows, ['id', 'name']).content).toBe(
    '"id","name"\r\n"one&<>","A ""quote"",\r\nЖ &<>"\r\n"two","Second"',
  )
})
test('DataGrid rejects duplicates', () => {
  expect(() => render(<Kit.DataGrid rows={[first, first]} />)).toThrow('unique')
})
test('DataGrid sorts, paginates and edits with stable IDs', () => {
  const edit = vi.fn()
  const change = vi.fn()
  render(<Kit.DataGrid rows={rows} pageSize={1} onEdit={edit} onChange={change} />)
  fireEvent.click(screen.getByRole('checkbox'))
  fireEvent.click(screen.getByText('Next'))
  fireEvent.click(screen.getByText('amount'))
  expect((screen.getByRole('checkbox') as HTMLInputElement).checked).toBe(true)
  fireEvent.click(screen.getByText('amount ↑'))
  fireEvent.click(screen.getByText('Edit'))
  fireEvent.change(screen.getByLabelText('name'), { target: { value: 'Other' } })
  fireEvent.click(screen.getByText('Save'))
  expect(edit).toHaveBeenCalledWith({ before: last, after: { ...last, name: 'Other' } })
  expect(change.mock.calls.at(-1)?.[0].selectedIds).toEqual([first.id])
})
