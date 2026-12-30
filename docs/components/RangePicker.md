# RangePicker

Two native date inputs accept optional initial start and end dates in `YYYY-MM-DD` format. Both are empty by default. The status reports an incomplete or reversed range. `onChange(start, end)` runs when either field changes, including while the range is incomplete or reversed.

[Props and types](../../src/RangePicker.tsx)

## Usage

```tsx
import { RangePicker } from 'netaspid-ui-kit'

export const example = <RangePicker start="2026-12-01" onChange={(start, end) => console.log(start, end)} />
```
