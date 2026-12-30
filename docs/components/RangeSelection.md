# RangeSelection

**Line range** renders inside a shadow root in the browser and returns an empty container during server rendering. Actions update local state. The application handles external operations.

## Usage

```tsx
import { RangeSelection } from 'netaspid-ui-kit'

const rows = [
  { id: 'p-1', name: 'Website', stage: 1, owner: 0, amount: 150000, pct: 50, date: 14 },
  { id: 'p-2', name: 'Warehouse', stage: 2, owner: 1, amount: 220000, pct: 80, date: 18 },
  { id: 'p-3', name: 'Office', stage: 0, owner: 2, amount: 90000, pct: 10, date: 21 },
  { id: 'p-4', name: 'Portal', stage: 3, owner: 3, amount: 350000, pct: 100, date: 25 },
]

export const example = (
  <RangeSelection
    rows={rows}
    onAction={command => console.log(command)}
    onChange={state => console.log(state.activeId, state.selectedIds)}
  />
)
```

## Props

Props and event handlers are optional unless marked as required.

`rows?: readonly GridRecord[]` supplies the records. An empty array displays the empty state. Each record has a unique string `id` and a display `name`. The `stage` and `owner` indices range from 0 to 3. Use rubles for `amount`, a percentage from 0 to 100 for `pct`, and a day in December for `date`. The optional `ic: IconName` defaults to `folder`.

`initialState?: Record<string, unknown>` overrides the built-in initial state. Changing an input reference recreates the instance. Use stable references to preserve selection.

Set the zero-based range boundaries with `initialState.first` and `initialState.last`. Their defaults are 1 and 3, clamped to the length of the array.

## Output and events

`onChange?(state: Record<string, unknown>)` receives a snapshot after a click, input, selection or form submission. Successive events can report the same values.

When you supply `rows`, the snapshot includes `activeId` and `selectedIds` with their original keys. Internal fields `id` and `sel` use indices. The snapshot also includes the sort column `sort`, direction `sign`, filter `query` and zero-based page `page`.

The snapshot contains both boundaries and the `selectedIds` of all rows in the inclusive range.

`onAction?(command: string)` receives the command identifier on activation. Examples include `all`, `sort:0`, `mark:1`.
